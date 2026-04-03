

export const resetLinkHTML = (resetUILink, name)=>{
    const htmlBody = `
<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding-top: 10px; padding-bottom: 10px;">
<div style="width: 100%; padding: 20px; background-color: #fff; max-width: 600px; margin: 0 auto; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
<img src="https://res.cloudinary.com/dozeewhei/image/upload/v1725702879/suchorita%2B8801864742013.jpg" alt="Logo" style="width: 100%; margin-bottom: 20px;">
<div style="text-align: center; padding: 20px 0;">
<h2 style="margin: 0;">Reset Your Password</h2>
</div>
<div style="padding: 20px; text-align: center;">
<p>Dear ${name},</p>
<p>You requested a password reset. Please click the button below to reset your password:</p>
<a href="${resetUILink}" style="display: inline-block; padding: 10px 20px; margin-top: 20px; font-size: 16px; color: #fff; background-color: #007BFF; text-decoration: none; border-radius: 5px;">Reset Password</a>
<p>If you did not request a password reset, please ignore this email.</p>
</div>
<div style="margin-top: 30px; text-align: center; font-size: 12px; color: #777;">
<p style="margin: 0;">&copy; ${new Date().getFullYear()} example.com. All rights reserved.</p>
</div>
</div>
</body>
`
return htmlBody;
}

export const newclientHTML = (name, redirectLink)=>{
const htmlBody = `
<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding-top: 10px; padding-bottom: 10px;">
  <div style="width: 100%; padding: 20px; background-color: #fff; max-width: 600px; margin: 0 auto; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
    <div style="text-align: center; padding: 20px 0;">
      <img src="https://res.cloudinary.com/dozeewhei/image/upload/v1725702879/suchorita%2B8801864742013.jpg" alt="Logo" style="width: 100%; margin-bottom: 20px;">
      <h1 style="color: #4CAF50; margin: 0;">Congratulations!</h1>
    </div>
    <div style="padding: 20px; text-align: center;">
      <p style="font-size: 16px; color: #555;">Dear ${name},</p>
      <p style="font-size: 16px; color: #555;">We are excited to inform you that your registration request has been approved by the admin.</p>
      <p style="font-size: 16px; color: #555;">You can now log in and start using your account.</p>
      <a href="${redirectLink}" style="display: inline-block; padding: 10px 25px; margin-top: 20px; font-size: 16px; color: #fff; background-color: #28a745; text-decoration: none; border-radius: 5px;">Log in to Your Account</a>
    </div>
    <div style="padding: 20px; background-color: #f9f9f9; border-radius: 8px; text-align: center; margin-top: 20px;">
      <p style="font-size: 14px; color: #777;">If you did not initiate this request or have any questions, please contact our support team.</p>
    </div>
    <div style="margin-top: 30px; text-align: center; font-size: 12px; color: #777;">
      <p style="margin: 0;">&copy; ${new Date().getFullYear()} example.com. All rights reserved.</p>
    </div>
  </div>
</body>
`
return htmlBody;
}

export const newUserHTML = (name, role, id, pass, redirectLink)=>{
    const htmlBody = `
    <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding-top: 10px; padding-bottom: 10px;">
      <div style="width: 100%; padding: 20px; background-color: #fff; max-width: 600px; margin: 0 auto; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
        <div style="text-align: center; padding: 20px 0;">
          <img src="https://res.cloudinary.com/dozeewhei/image/upload/v1725702879/suchorita%2B8801864742013.jpg" alt="Logo" style="width: 100%; margin-bottom: 20px;">
          <h1 style="color: #4CAF50; margin: 0;">Congratulations!</h1>
        </div>
        <div style="padding: 20px;">
          <p style="font-size: 16px; color: #555;">Dear ${name},</p>
          <p style="font-size: 16px; padding: 0; margin: 0; color: #555;">We are excited to inform you that you are now part of our team!</p>
          <p style="font-size: 16px; padding: 0; margin: 0; color: #555;">We are happy to have you as our <span style="font-size: 18px; font-weight: bold; color: #555;">${role}.</span></p>
          <p style="font-size: 16px; color: #555;">this is your id & password:</p>
          <p style="font-size: 16px; padding: 0; margin: 0; color: #555;">id: ${id}</p>
          <p style="font-size: 16px; padding: 0; margin: 0; color: #555;">password: ${pass}</p>
          <p style="font-size: 16px; color: #555;">You can now log in and start using your account.</p>
          <p style="font-size: 16px; padding: 0; margin: 0; color: #555;">please change your password after login!.</p>
          <a href="${redirectLink}" style="display: inline-block; padding: 10px 25px; margin-top: 20px; font-size: 16px; color: #fff; background-color: #28a745; text-decoration: none; border-radius: 5px;">Log in to Your Account</a>
        </div>
        <div style="padding: 20px; background-color: #f9f9f9; border-radius: 8px; text-align: center; margin-top: 20px;">
          <p style="font-size: 14px; color: #777;">If you did not initiate this request or have any questions, please contact our support team.</p>
        </div>
        <div style="margin-top: 30px; text-align: center; font-size: 12px; color: #777;">
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} orbitgraphics.com. All rights reserved.</p>
        </div>
      </div>
    </body>
    `
    return htmlBody;
    }