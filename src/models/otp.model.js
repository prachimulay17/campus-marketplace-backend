import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  otp: { type: String, required: true },
  expiresAt: { type: Date, required: true },
}, { timestamps: true });

// TTL — auto-delete OTP records 10 minutes after creation
// (OTPs expire logically at 5 min; this cleans up the DB record shortly after)
otpSchema.index({ createdAt: 1 }, { expireAfterSeconds: 10 * 60 });

export default mongoose.model("Otp", otpSchema);
