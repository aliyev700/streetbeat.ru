import mongoose, { Schema, model, models } from "mongoose";

const BlogSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String }, // Убрал required для теста
    image: { type: String, required: true }, // Ссылка на фото
    status: { 
      type: String, 
      enum: ["published", "draft"], 
      default: "draft" 
    },
    tags: { type: [String], default: [] },
  },
  { 
    timestamps: true,
    collection: 'blogs', 
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

export default models.Blog || model("Blog", BlogSchema);