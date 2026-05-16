import { Schema, model, models } from "mongoose"

const DonationSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
  userName: { type: String, required: true },
  ngoId: { type: Schema.Types.ObjectId, required: true, ref: "NGO" },
  ngoName: { type: String, required: true },
  amount: { type: Number, required: true },
  message: { type: String },
  status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
})

export const Donation = models.Donation || model("Donation", DonationSchema)
