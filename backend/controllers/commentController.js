const Comment = require("../models/Comment");
const Post = require("../models/Post");

const createComment = async (req, res) => {
  try {
    const { content } = req.body;
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        message: "Khong tim thay bai viet"
      });
    }

    const comment = new Comment({
      content: content,
      post: postId,
      author: req.user.userId
    });

    await comment.save();

    res.status(201).json({
      message: "Them binh luan thanh cong",
      comment: comment
    });
  } catch (error) {
    res.status(500).json({
      message: "Loi server",
      error: error.message
    });
  }
};

const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Khong tim thay binh luan"
      });
    }

    const post = await Post.findById(comment.post);

    const isCommentAuthor = comment.author.toString() === req.user.userId;
    const isPostAuthor = post.author.toString() === req.user.userId;

    if (!isCommentAuthor && !isPostAuthor) {
      return res.status(403).json({
        message: "Ban khong co quyen xoa binh luan nay"
      });
    }

    await comment.deleteOne();

    res.status(200).json({
      message: "Xoa binh luan thanh cong"
    });
  } catch (error) {
    res.status(500).json({
      message: "Loi server",
      error: error.message
    });
  }
};

module.exports = {
  createComment,
  deleteComment
};