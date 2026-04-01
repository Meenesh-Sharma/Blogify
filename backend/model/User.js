import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    profession: {
      type: String,
    },
    phone: {
      type: String,
    },
   age: {
      type: Number, // Changed from String to Number
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
