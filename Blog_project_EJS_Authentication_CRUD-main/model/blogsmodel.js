// model/blogs.model.js
import mongoose from "mongoose";
import multer from "multer";
import path from "path";

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Multer filter
const fileFilter = (req, file, cb) => {
  const valid = ["image/jpg", "image/jpeg", "image/png"];
  valid.includes(file.mimetype) ? cb(null, true) : cb(new Error("Invalid file"), false);
};

// Multer upload instance
const uploadBlogImg = multer({ storage, fileFilter }).single("blogImage");

// Blog Schema
const blogSchema = new mongoose.Schema({
  blogTitle: String,
  blogCategory: String,
  blogImage: String,
  cloudinaryId: { type: String, default: null },
  blogContent: String,
  authorId: String,
  authorName: String,
  shortName: String,
  createdAt: { type: Date, default: Date.now },
});

// Attach multer upload method to schema
blogSchema.statics.uploadBlogImg = uploadBlogImg;

// Export model
const blogsModel = mongoose.model("all_blogs_store", blogSchema);
export default blogsModel;
