import { Schema, model, models } from "mongoose"

const NGOSchema = new Schema({
  ngoName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  registrationNumber: { type: String, required: true },
  registrationDate: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  mission: { type: String },
  logo: { type: String },
  photos: [{ type: String }],
  legalStatus: { type: String },
  documents: [{ type: String }],
  contactPerson: {
    fullName: { type: String, required: true },
    position: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
  },
  isApproved: { type: Boolean, default: false },
  website: { type: String },
  followersCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

export const NGO = models.NGO || model("NGO", NGOSchema)
