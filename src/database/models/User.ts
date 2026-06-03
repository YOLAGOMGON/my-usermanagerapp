import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
  {
    nombre: { type: String, required: true },
    cc: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);

export const User = models.User || mongoose.model("User", UserSchema);
