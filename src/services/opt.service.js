const ms = require('ms');
const Otp = require('../models/otp.model')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')

exports.generateOtp = async(email, userId) => {
    const otp = crypto.randomInt(100000, 999999).toString();
    console.log(otp)

    const saltRounds = 10;
	const hashedOtp = await bcrypt.hash(otp, saltRounds);

    // Set expiration time to 5 minutes
    const expirationTime = new Date(Date.now() + ms('5m'));

    await Otp.deleteOne({ email });
    await Otp.create({ otp:hashedOtp, userId, email, expirationTime });

    return otp;
};

exports.verifyOtp = async({ otp, email }) => {
    const otpRecord = await Otp.findOne({ email });
    if (!otpRecord) throw new Error("OTP not found for this email");
    const isOtpExpired = otpRecord.expirationTime < new Date();
    if (isOtpExpired) {
        await Otp.deleteOne({ email });
        throw new Error("OTP has expired");
    }
    // Validate OTP value
    const isOtpValid = await bcrypt.compare(otp, otpRecord.otp); // Compare hashed OTP
    if (!isOtpValid) throw new Error("Invalid OTP");
    await Otp.deleteOne({ email });

    return true;
};