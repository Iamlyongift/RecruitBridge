exports.emailVerification = (otp) => `
  <!DOCTYPE html>
  <html lang="en">
  <body>
    <p>Dear User,</p>
    <p>Your verification code is <strong>${otp}</strong>.</p>
    <p>Do not share this code with anyone.</p>
    <p>Thanks,<br />The RecruitBridge Team</p>
  </body>
  </html>
`;

exports.passwordResetEmail = (resetUrl) => `
  <!DOCTYPE html>
  <html lang="en">
  <body>
    <p>Dear User,</p>
    <p>You requested to reset your password. Please click the link below to reset your password:</p>
    <p><a href="${resetUrl}" target="_blank" style="color: blue; text-decoration: underline;">Reset Your Password</a></p>
    <p>If the link above does not work, copy and paste the following URL into your browser:</p>
    <p>${resetUrl}</p>
    <p>This link is valid for 10 minutes. If you did not request a password reset, please ignore this email.</p>
    <p>Thanks,<br />The RecruitBridge Team</p>
  </body>
  </html>
`;

