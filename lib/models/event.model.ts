import { Schema, model, models } from "mongoose"

const EventSchema = new Schema({
  ngoId: { type: Schema.Types.ObjectId, required: true, ref: "NGO" },
  ngoName: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  location: { type: String, required: true },
  category: { type: String, required: true },
  eventType: { type: String, enum: ["online", "offline"], required: true },
  image: { type: String },
  maxVolunteers: { type: Number },
  registeredVolunteers: [{ type: Schema.Types.ObjectId, ref: "User" }],
  requirements: { type: String },
  createdAt: { type: Date, default: Date.now },
})

export const Event = models.Event || model("Event", EventSchema)
