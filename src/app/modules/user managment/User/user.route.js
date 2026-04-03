/* eslint-disable @typescript-eslint/no-explicit-any */
import express from 'express';
import { UserControllers } from './user.controller.js';
import { upload } from '../../../utils/sendImageToCloudinary.js';
import auth from '../../../middlewares/auth.js';

const router = express.Router();

router.post(
  '/create-user',
  auth("admin"),
  upload.single('file'),
  (req, res, next) => {
    req.body = JSON.parse(req.body.data);
    next();
  },
  UserControllers.createUser,
);

router.patch(
  '/:id',
  auth("admin"),
  UserControllers.updateUser,
);

router.get(
  '/me',
  auth("admin", "user"),
  UserControllers.getMe,
);

router.patch(
  '/me/update-profileImg',
  auth("admin", "user"),
  upload.single('file'),
  UserControllers.updateProfileImg,
);

router.put(
  '/me/update-profile',
  auth("admin", "user"),
  UserControllers.updateProfile,
);

router.get(
  '/',
  auth("admin"),
  UserControllers.getAllUsers,
);

router.get(
  '/:id',
  auth("admin", "user"),
  UserControllers.getSngleUser,
);

router.delete(
  '/:id',
  auth("admin"),
  UserControllers.deleteUser,
);

router.post(
  '/send-email',
  auth("admin", "user"),
  UserControllers.sendEmail,
);

export const UserRoutes = router;
