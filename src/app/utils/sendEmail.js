import nodemailer from 'nodemailer';
import config from '../config/index.js';

export const sendEmail = async (to, subject, html, text) => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com.',
    port: 587,
    secure: config.NODE_ENV === 'production',
    auth: {
      // TODO: replace `user` and `pass` values from <https://forwardemail.net>
      user: 'nnsnajmussakib@gmail.com',
      pass: 'fjgf dfbv mhlo hfad',
    },
  });

  await transporter.sendMail({
    from: 'nnsnajmussakib@gmail.com', // sender address
    to, // list of receivers
    subject, // Subject line
    text: text || '', // plain text body
    html: html || '',// html body
  });
};





// const forgetPassword = async (phone) => {
// // checking if the user is exist
// const user = await User.isUserExistsByPhone(phone)

// if (!user) {
// throw new AppError(httpStatus.NOT_FOUND, 'This user is not found !')
// }


// const jwtPayload = {
// _id: user._id,
// name: user.name,
// phone: user.phone,
// role: user.role,
// }

// const resetToken = createToken(
// jwtPayload,
// config.jwt_access_secret,
// '10m',
// )
// const resetUILink = `${config.NODE_ENV === 'development' ? config.reset_pass_ui_link_dev : config.reset_pass_ui_link}?token=${resetToken}`
// const htmlBody = `
// <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;">
// <div style="width: 100%; padding: 20px; background-color: #fff; max-width: 600px; margin: 0 auto; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
// <div style="text-align: center; padding: 20px 0;">
// <h2 style="margin: 0;">Reset Your Password</h2>
// </div>
// <div style="padding: 20px; text-align: center;">
// <p>Hello,</p>
// <p>You requested a password reset. Please click the button below to reset your password:</p>
// <a href="${resetUILink}" style="display: inline-block; padding: 10px 20px; margin-top: 20px; font-size: 16px; color: #fff; background-color: #007BFF; text-decoration: none; border-radius: 5px;">Reset Password</a>
// <p>If you did not request a password reset, please ignore this email.</p>
// </div>
// <div style="margin-top: 30px; text-align: center; font-size: 12px; color: #777;">
// <p style="margin: 0;">&copy; ${new Date().getFullYear()} example.com. All rights reserved.</p>
// </div>
// </div>
// </body>
// `
// if (user.email) {
// sendEmail(user.email, htmlBody)
// return user?.email
// } else {
// throw new AppError(httpStatus.BAD_REQUEST, 'This user has no email.')
// }
// }
