import express from 'express';
import { AuthControllers } from './auth.controller.js';
import { AuthValidation } from './auth.validation.js';
import validateRequest from '../../../middlewares/validateRequest.js';
import { upload } from '../../../utils/sendImageToCloudinary.js';
import auth from '../../../middlewares/auth.js';

const router = express.Router();

router.post(
  '/app-login',
  validateRequest(AuthValidation.appLoginValidationSchema),
  AuthControllers.appLogin,
);

router.post(
  '/register',
    upload.single('file'),
    (req, res, next) => {
      req.body = JSON.parse(req.body.data);
      next();
    },
  AuthControllers.register,
);

// ===========================================================================<

router.post(
  '/change-password',
  auth("admin", "user"),
  validateRequest(AuthValidation.changePasswordValidationSchema),
  AuthControllers.changePassword,
);

router.post(
  '/change-pass',
  auth("admin"),
  AuthControllers.changePassFromAdmin,
);

router.post(
  '/refresh-token',
  validateRequest(AuthValidation.refreshTokenValidationSchema),
  AuthControllers.refreshToken,
);

router.post(
  '/forget-password',
  validateRequest(AuthValidation.forgetPasswordValidationSchema),
  AuthControllers.forgetPassword,
);

router.post(
  '/reset-password',
  validateRequest(AuthValidation.forgetPasswordValidationSchema),
  AuthControllers.resetPassword,
);

export const AuthRoutes = router;
