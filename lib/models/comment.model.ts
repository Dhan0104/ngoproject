import { Schema, model, models } from "mongoose"

const CommentSchema = new Schema({
  postId: { type: Schema.Types.ObjectId, required: true, ref: "Post" },
  authorId: { type: Schema.Types.ObjectId, required: true },
  authorType: { type: String, enum: ["user", "ngo"], required: true },
  authorName: { type: String, required: true },
  authorAvatar: { type: String },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
})

export const Comment = models.Comment || model("Comment", CommentSchema)
