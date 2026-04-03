import httpStatus from 'http-status';
import sendResponse from '../../../utils/sendResponse.js';
import { UserServices } from './user.service.js';
import catchAsync from '../../../utils/catchAsync.js';


const createUser = catchAsync(async (req, res) => {
  const host = req.headers.host;
  const protocol = req.protocol;
  const result = await UserServices.createUserIntoDB(req.file, req.body, host, protocol);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'user is created successfully',
    data: result,
  });
});

const getMe = catchAsync(async (req, res) => {
  const { _id } = req.user;
  const result = await UserServices.getMe(_id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User is retrieved successfully',
    data: result,
  });
});

const updateProfileImg = catchAsync(async (req, res) => {
  const result = await UserServices.updateProfileImgInDB(req.file, req.user);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Profile image is updated successfully',
    data: result,
  });
});

const updateProfile = catchAsync(async (req, res) => {
  const result = await UserServices.updateProfileInDB(req.body, req.user);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User is updated successfully',
    data: result,
  });
});


const getAllUsers = catchAsync(async (req, res) => {
  const result = await UserServices.getAllUsersFromDB(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'users are retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

const getSngleUser = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await UserServices.getSingleUserFromDB(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User is retrieved successfully',
    data: result,
  });
});

const updateUser = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await UserServices.updateUser(id, req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Status is updated successfully',
    data: result,
  });
});


const sendEmail = catchAsync(async (req, res) => {
  const result = await UserServices.sendEmailToUser(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Email sended successfully',
    data: result,
  });
});

const deleteUser = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await UserServices.deleteUser(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User is deleted successfully',
    data: result,
  });
});

export const UserControllers = {
  createUser,
  getAllUsers,
  getMe,
  updateProfileImg,
  updateProfile,
  updateUser,
  getSngleUser,
  sendEmail,
  deleteUser,
};
