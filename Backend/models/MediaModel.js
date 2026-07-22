import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["video", "before-after"],
    required: true,
  },
  title: {
    type: String,
    required: [true, "Please enter a title"],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  videoUrl: {
    type: String,
  },
  beforeImage: {
    public_id: String,
    url: String,
  },
  afterImage: {
    public_id: String,
    url: String,
  },
  category: {
    type: String,
    enum: ["acne", "hair", "anti-aging", "pigmentation", "general"],
    default: "general",
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Media = mongoose.model("Media", mediaSchema);
