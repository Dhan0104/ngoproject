import { Schema, model, models } from "mongoose"

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "ngo", "admin"], default: "user" },
  avatar: { type: String },
  bio: { type: String },
  phone: { type: String },
  location: { type: String },
  website: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

export const User = models.User || model("User", UserSchema)
