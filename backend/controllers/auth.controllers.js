import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import genToken from '../utils/token.js';
import { sendOtpMail } from '../utils/mail.js';

export const signUp = async (req, res) => {
    try {
        const { fullname, email, password, mobile, role } = req.body;
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }
        if (mobile.length < 10) {
            return res.status(400).json({ message: "Mobile number must be at least 10 digits." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user = await User.create({
            fullName: fullname,
            email,
            password: hashedPassword,
            mobile,
            role
        })

        const token = await genToken(user._id);
        res.cookie('token', token, {
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true
        })

        return res.status(201).json(user)

    } catch (error) {
        return res.status(500).json({ "SignUp error": error.message });
    }
}

export const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect password" });
        }

        const token = await genToken(user._id);
        res.cookie('token', token, {
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true
        })

        return res.status(201).json(user)

    } catch (error) {
        return res.status(500).json({ "SignIn error": error.message });
    }
}

export const signOut = async (req, res) => {
    try {
        res.clearCookie('token');
        return res.status(200).json({ message: "LogOut successful" });
    } catch (error) {
        return res.status(500).json({ "LogOut error": error.message });
    }
}

export const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetotp = otp;
        user.otpExpires = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
        user.isOtpVerified = false;
        await user.save();
        await sendOtpMail(email, otp);

        return res.status(200).json({ message: "OTP sent to email" });
    } catch (error) {
        return res.status(500).json({ "Send OTP error": error.message });
    }
}

export const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }
        if (user.resetotp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" })
        }
        if (user.otpExpires < Date.now()) {
            return res.status(400).json({ message: "OTP expired" })
        }
        user.isOtpVerified = true;
        await user.save();
        return res.status(200).json({ message: "OTP verified successfully" })
    } catch (error) {
        res.status(500).json({ "Verify OTP error": error.message });
    }
}

export const resetPassword = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })

        if (!user || !user.isOtpVerified) {
            return res.status(400).json({ message: "OTP verification required" })
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
        user.isOtpVerified = false;
        await user.save();
        return res.status(200).json({ message: "Password reset successfully" })
    } catch (error) {
        return res.status(500).json({ "Reset Password error": error.message });
    }
}

export const googleAuth = async (req, res) => {
    try {
        const { fullName, email, role, mobile } = req.body
        let user = await User.findOne({ email })
        if (!user) {                
            user = await User.create({ fullName, email, role, mobile })
        }

        const token = await genToken(user._id);
        res.cookie('token', token, {
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true
        })

        return res.status(201).json(user)

    } catch (error) {
        return res.status(500).json({ "Google Auth error": error.message });
    }
}