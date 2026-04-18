import mongoose, { Schema, model, models } from "mongoose";

const BlogSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    image: { type: String, required: true },
    status: { 
      type: String, 
      enum: ["published", "draft"], 
      default: "draft" 
    },
    tags: { type: [String], default: [] },
  },
  { 
    timestamps: true,
    // Это гарантирует, что Mongoose будет использовать коллекцию 'blogs'
    collection: 'blogs', 
    // Автоматически добавляет виртуальное поле 'id' (копия _id) для фронтенда
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

const Blog = models.Blog || model("Blog", BlogSchema);

export default Blog;