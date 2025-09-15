import mongoose from "mongoose";

const postSchema = mongoose.Schema({
  userId: {
    type: String,
  },
  date: {
    type: Date,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
});

const Post = mongoose.model("Post", postSchema);

export default Post;
