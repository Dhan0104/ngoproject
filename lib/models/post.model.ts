import { Schema, model, models } from "mongoose"

const PostSchema = new Schema({
  authorId: { type: Schema.Types.ObjectId, required: true },
  authorType: { type: String, enum: ["user", "ngo"], required: true },
  authorName: { type: String, required: true },
  authorAvatar: { type: String },
  content: { type: String, required: true },
  images: [{ type: String }],
  likes: [{ type: Schema.Types.ObjectId }],
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

export const Post = models.Post || model("Post", PostSchema)
