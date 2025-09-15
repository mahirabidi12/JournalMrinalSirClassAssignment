import Post from "../models/postModel.js";

export async function postEntry(req, res) {
  try {
    const { date, content } = req.body;
    const userId = req.user._id;

    const newPost = await Post.create({ userId, date, content });
    // console.log(newPost);

    return res.status(201).json({ message: "Post Created", newPost });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "error in writing the post", error });
  }
}

export async function getAllPost(req, res) {
  try {
    const allPosts = await Post.find({ userId: req.user._id });
    // console.log(allPosts)
    return res.status(200).json(allPosts);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error in getting all posrs", error });
  }
}

export async function deletePost(req, res) {
  try {
    const postId = req.params.id;
    const deletedPost = await Post.findByIdAndDelete({ _id: postId });
    // console.log(deletedPost)

    return res.status(200).json(deletedPost);
  } catch (error) {
    return res.status(500).json(error);
  }
}

export async function patchPost(req, res) {
  try {
    const postId = req.params.id;
    const contentToUpdate = req.body.content;

    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      { content: contentToUpdate },
      { new: true }
    );
    console.log(updatedPost)

    return res.status(200).json(updatedPost);
  } catch (error) {
    return res.status(500).json(error);
  }
}
