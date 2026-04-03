import bcrypt from "bcrypt";
import httpStatus from "http-status";
import jwt from "jsonwebtoken";
import config from "../../../config/index.js";
import AppError from "../../../errors/AppError.js";
import { sendEmail } from "../../../utils/sendEmail.js";
import { User } from "../User/user.model.js";
import { createToken, verifyToken } from "./auth.utils.js";
import { resetLinkHTML } from "../../../utils/emailHTML.js";

const loginApp = async (payload) => {
  let user = null;
  if (payload && payload.email) {
    user = await User.findOne({ email: payload.email });
  } else if (payload && payload.id) {
    user = await User.findOne({ id: payload.id });
  }

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "The user not found !");
  }

  const isDeleted = user?.isDeleted;

  if (isDeleted) {
    throw new AppError(httpStatus.FORBIDDEN, "The user is deleted !");
  }

  // checking if the user is blocked

  const userStatus = user?.status;

  if (userStatus === "pending") {
    throw new AppError(httpStatus.FORBIDDEN, "The user is in pending state !");
  }

  if (userStatus === "blocked") {
    throw new AppError(httpStatus.FORBIDDEN, "The user is blocked ! !");
  }
  //checking if the password is correct
  if (!(await User.isPasswordMatched(payload?.password, user?.password))) {
    throw new AppError(httpStatus.FORBIDDEN, "Password do not matched");
  }

  const jwtPayload = {
    id: user.id,
    _id: user._id,
    profileImg: user.profileImg,
    role: user.role.name,
    name: user.name,
    email: user.email,
  };

  const accessToken = createToken(
    jwtPayload,
    config.jwt_access_secret,
    config.jwt_access_expires_in
  );

  const refreshToken = createToken(
    jwtPayload,
    config.jwt_refresh_secret,
    config.jwt_refresh_expires_in
  );

  const permToken = createToken(
    { permissions: user.permissions },
    config.jwt_perm_secret,
    config.jwt_perm_expires_in
  );

  return {
    accessToken,
    refreshToken,
    needsPasswordChange: user?.needsPasswordChange,
    permToken,
  };
};

const register = async (file, payload, host, protocol) => {
  try {
    payload.needsPasswordChange = false;

    if (file) {
      const filename = `${protocol}://${host}/uploads/${file.filename}`;
      payload.profileImg = filename;
    }

    const newUser = await User.create(payload);
    if (!newUser) {
      throw new AppError(httpStatus.BAD_REQUEST, "Failed to create user");
    }

    return newUser;
  } catch (err) {
    throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, err.message);
  }
};

const changePassword = async (_id, payload) => {
  const user = await User.findOne({ _id });

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "This user is not found !");
  }

  const isDeleted = user?.isDeleted;

  if (isDeleted) {
    throw new AppError(httpStatus.FORBIDDEN, "This user is deleted !");
  }

  const userStatus = user?.status;

  if (userStatus === "blocked") {
    throw new AppError(httpStatus.FORBIDDEN, "This user is blocked ! !");
  }
  if (userStatus === "pending") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "This user is in the peding state !"
    );
  }

  if (!(await User.isPasswordMatched(payload.oldPassword, user?.password)))
    throw new AppError(httpStatus.FORBIDDEN, "Password do not matched");

  //hash new password
  const newHashedPassword = await bcrypt.hash(
    payload.newPassword,
    Number(config.bcrypt_salt_rounds)
  );

  await User.findOneAndUpdate(
    { _id },
    {
      password: newHashedPassword,
      needsPasswordChange: false,
      passwordChangedAt: new Date(),
    }
  );

  return null;
};
const changePassFromAdmin = async (payload) => {
  const user = await User.findOne({ _id: payload._id });

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "This user is not found !");
  }

  //hash new password
  const newHashedPassword = await bcrypt.hash(
    payload.newPassword,
    Number(config.bcrypt_salt_rounds)
  );

  await User.findOneAndUpdate(
    { _id: payload._id },
    {
      password: newHashedPassword,
      passwordChangedAt: new Date(),
    }
  );

  return null;
};

//TODO--------------------------->
const refreshToken = async (token) => {
  // checking if the given token is valid
  const decoded = verifyToken(token, config.jwt_refresh_secret);

  const { userId, iat } = decoded;

  // checking if the user is exist
  const user = await User.isUserExistsByCustomId(userId);

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "This user is not found !");
  }
  // checking if the user is already deleted
  const isDeleted = user?.isDeleted;

  if (isDeleted) {
    throw new AppError(httpStatus.FORBIDDEN, "This user is deleted !");
  }

  // checking if the user is blocked
  const userStatus = user?.status;

  if (userStatus === "blocked") {
    throw new AppError(httpStatus.FORBIDDEN, "This user is blocked ! !");
  }

  if (
    user.passwordChangedAt &&
    User.isJWTIssuedBeforePasswordChanged(user.passwordChangedAt, iat)
  ) {
    throw new AppError(httpStatus.UNAUTHORIZED, "You are not authorized !");
  }

  const jwtPayload = {
    userId: user.id,
    role: user.role,
  };

  const accessToken = createToken(
    jwtPayload,
    config.jwt_access_secret,
    config.jwt_access_expires_in
  );

  return {
    accessToken,
  };
};

const forgetPassword = async (payload) => {
  // checking if the user is exist
  let user;
  if (payload?.email) {
    user = await User.findOne({ email: payload.email });
  } else if (payload?.id) {
    user = await User.isUserExistsByCustomId(payload.id);
  }
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "This user is not found !");
  }
  // checking if the user is already deleted
  const isDeleted = user?.isDeleted;

  if (isDeleted) {
    throw new AppError(httpStatus.FORBIDDEN, "This user is deleted !");
  }

  // checking if the user is blocked
  const userStatus = user?.status;

  if (userStatus === "blocked") {
    throw new AppError(httpStatus.FORBIDDEN, "This user is blocked ! !");
  }
  if (userStatus === "pending") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "This user is in the peding state !"
    );
  }

  const jwtPayload = {
    userId: user.id,
    role: user.role,
  };

  const resetToken = createToken(jwtPayload, config.jwt_access_secret, "10m");

  const resetUILink = `${config.domain_link}/reset-password?id=${user.id}&token=${resetToken}`;

  const subject = `Reset your password within ten mins!`;
  const html = resetLinkHTML(resetUILink, user.name);

  if (user.email) {
    sendEmail(user.email, subject, html);
    return user?.email;
  } else {
    throw new AppError(httpStatus.BAD_REQUEST, "This user has no email.");
  }
};

const resetPassword = async (payload, token) => {
  // checking if the user is exist
  const user = await User.isUserExistsByCustomId(payload?.id);

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "This user is not found !");
  }
  // checking if the user is already deleted
  const isDeleted = user?.isDeleted;

  if (isDeleted) {
    throw new AppError(httpStatus.FORBIDDEN, "This user is deleted !");
  }

  // checking if the user is blocked
  const userStatus = user?.status;

  if (userStatus === "blocked") {
    throw new AppError(httpStatus.FORBIDDEN, "This user is blocked ! !");
  }

  const decoded = jwt.verify(token, config.jwt_access_secret);

  //localhost:3000?id=A-0001&token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJBLTAwMDEiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3MDI4NTA2MTcsImV4cCI6MTcwMjg1MTIxN30.-T90nRaz8-KouKki1DkCSMAbsHyb9yDi0djZU3D6QO4

  if (payload.id !== decoded.userId) {
    throw new AppError(httpStatus.FORBIDDEN, "You are forbidden!");
  }

  //hash new password
  const newHashedPassword = await bcrypt.hash(
    payload.newPassword,
    Number(config.bcrypt_salt_rounds)
  );

  await User.findOneAndUpdate(
    {
      id: decoded.userId,
      role: decoded.role,
    },
    {
      password: newHashedPassword,
      needsPasswordChange: false,
      passwordChangedAt: new Date(),
    }
  );
};

export const AuthServices = {
  loginApp,
  register,
  changePassword,
  changePassFromAdmin,
  refreshToken,
  forgetPassword,
  resetPassword,
};
