import { z } from 'zod';

const RegisterValidationSchema = z.object({

  address: z.string().min(1, "address is required"),
  country: z.string().min(1, "city is required"),
  company: z.string().min(1, "company is required"),
  email: z.string().email("invalid email address"),
  phone: z.string().min(1, "phone is required"),
  name: z.string().min(1, "name is required"),
  password: z.string().min(1, "password is required"),
})

const appLoginValidationSchema = z.object({
  body: z.object({
    email: z.string({ required_error: "Email is required." }).email("Invalid email format.").optional(),
    id: z.string({ required_error: 'id is required' }).optional(),
    password: z.string({ required_error: 'Password is required' }),
  }),
});

const changePasswordValidationSchema = z.object({
  body: z.object({
    oldPassword: z.string({
      required_error: 'Old password is required',
    }),
    newPassword: z.string({ required_error: 'Password is required' }),
  }),
});

const refreshTokenValidationSchema = z.object({
  cookies: z.object({
    refreshToken: z.string({
      required_error: 'Refresh token is required!',
    }),
  }),
});

const forgetPasswordValidationSchema = z.object({
    id: z.string().optional(),
    email: z.string().optional(),
});

const resetPasswordValidationSchema = z.object({
  body: z.object({
    id: z.string({
      required_error: 'User id is required!',
    }),
    newPassword: z.string({
      required_error: 'User password is required!',
    }),
  }),
});

export const AuthValidation = {
  RegisterValidationSchema,
  appLoginValidationSchema,
  changePasswordValidationSchema,
  refreshTokenValidationSchema,
  forgetPasswordValidationSchema,
  resetPasswordValidationSchema,
};
