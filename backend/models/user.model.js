import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    createdAt: { type: Date, default: Date.now },
    mobile: { type: Number, required: true },
    role: { type: String, enum: ['user', 'owner', 'deliveryBoy'], required: true },
    resetotp:{
        type: String
    },
    isOtpVerified:{
        type: Boolean,
        default: false
    },
    otpExpires:{
        type: Date,
        
    } 
});

const User = mongoose.model("User", userSchema);

export default User;