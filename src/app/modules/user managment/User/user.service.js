/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import httpStatus from 'http-status';
import AppError from '../../../errors/AppError.js';
import { User } from './user.model.js';
import QueryBuilder from '../../../builder/QueryBuilder.js';
import { sendEmail } from '../../../utils/sendEmail.js';


const createUserIntoDB = async (file, payload, host, protocol) => {
  try {
    if (!payload.role) payload.role = 'user'

    if (file) {
      const filename = `${protocol}://${host}/uploads/${file.filename}`;
      payload.profileImg = filename;
    }

    const newUser = await User.create(payload);
    if (!newUser) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Failed to create user');
    }

    return newUser;
  } catch (err) {
    throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, err.message);
  }
};

const getMe = async (_id) => {
  if (!_id) throw new AppError(httpStatus.NOT_FOUND, 'id not found')
  let result = await User.findOne({ _id }).populate("role", "-permissions").populate("department");
  if (!result) throw new AppError(httpStatus.NOT_FOUND, 'user not found!')
  return result;
};

const updateProfileImgInDB = async (file, user) => {
  const { id } = user;
  let profileImg;

  if (file) {
    const imageName = `${user.id}_${file.originalname}`;
    const { path } = file;
    const { secure_url: secureUrl } = await sendImageToCloudinary(imageName, path);
    profileImg = secureUrl;
  }
  const result = await User.updateOne({ id: id }, { profileImg }, { new: true });
  return result;
};

const updateProfileInDB = async (data, user) => {
  if (!data) {
    throw new AppError(httpStatus.NOT_FOUND, 'body is empty!');
  }
  const { id } = user;

  try {
    const updateByUser = await User.findOneAndUpdate({ id }, { $set: data });
    if (!updateByUser) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Failed to update User');
    }
    return {}
  } catch (err) {
    throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, `Error Updating profile: ${err.message}`);
  }

}

const getAllUsersFromDB = async (query) => {
  const resultQuery = new QueryBuilder(User.find({ isDeleted: false }).populate('role', '-permissions -department').populate('department'), query)
    .search(["id", "phone", "name", "gender", "email", "Address", "status"])
    .filter()
    .sort({ createdAt: -1 })
    .fields()
    .paginate()
    .limit();
  const result = await resultQuery.modelQuery;
  const meta = await resultQuery.countTotal();
  return { data: result, meta };
};

const getSingleUserFromDB = async (_id) => {
  console.log("222", _id);
  try {
    if (!_id) {
      throw new AppError(httpStatus.BAD_REQUEST, "User ID is required!");
    }

    const user = await User.findById(_id)
      .populate("role", "-permissions -department")
      .populate("department");

    if (!user) {
      throw new AppError(httpStatus.NOT_FOUND, "User not found!");
    }

    return user;
  } catch (error) {
    console.error("Error fetching single user:", error);
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to retrieve user."
    );
  }
};

const updateUser = async (id, payload) => {
 if(!id || !payload) throw new AppError(httpStatus.NOT_FOUND, "id or payload not found!")
  const result = await User.findByIdAndUpdate(id, payload, {
    new: true,
  });
  if(!result) throw new AppError(httpStatus.NOT_FOUND, "Failed to update!")
  return result;
};

const sendEmailToUser = async (payload) => {
  const { email, subject, body, text } = payload
  try {
    if (!email || !subject || !body) {
      throw new AppError(httpStatus.NOT_FOUND, "email or subject or body not found!");
    }
    const result = sendEmail(email, subject, body, text)
    if (!result) throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "failed to send email!")
    const res = { res: "Sending Success!" }
    return res
  } catch (err) {
    throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, err.message);
  }
}

const deleteUser = async (_id) => {
  try {
    if (!_id) throw new AppError(httpStatus.NOT_FOUND, "user id not found!")
    const result = await User.deleteOne({ _id });
    if (!result) throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "failed to delete User!")
    return result;
  } catch (err) {
    throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, err.message)
  }
};

export const UserServices = {
  getMe,
  updateProfileImgInDB,
  updateProfileInDB,
  getAllUsersFromDB,
  updateUser,
  createUserIntoDB,
  getSingleUserFromDB,
  sendEmailToUser,
  deleteUser,
};
