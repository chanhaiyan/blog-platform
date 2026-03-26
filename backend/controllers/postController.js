const Post = require("../models/Post");

const createPost = async (req, res) => {
  try {

    const { title, content, category, featuredImage } = req.body;

    const post = new Post({
      title,
      content,
      category,
      featuredImage,
      author: req.user.userId
    });

    await post.save();

    res.status(201).json({
      message: "Tao bai viet thanh cong",
      post: post
    });

  } catch (error) {

    res.status(500).json({
      message: "Loi server",
      error: error.message
    });

  }
};

const getAllPosts = async (req, res) => {
  try {
    const { search, category, page = 1, limit = 5 } = req.query;

    let filter = {};

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    const posts = await Post.find(filter)
      .populate("author", "username email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const totalPosts = await Post.countDocuments(filter);

    res.status(200).json({
      message: "Lay danh sach bai viet thanh cong",
      currentPage: Number(page),
      totalPages: Math.ceil(totalPosts / limit),
      totalPosts: totalPosts,
      posts: posts
    });
  } catch (error) {
    res.status(500).json({
      message: "Loi server",
      error: error.message
    });
  }
};

const Comment = require("../models/Comment");

const getPostById = async (req, res) => {
  try {

    const post = await Post.findById(req.params.id)
      .populate("author", "username email");

    if (!post) {
      return res.status(404).json({
        message: "Khong tim thay bai viet"
      });
    }

    const comments = await Comment.find({ post: req.params.id })
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Lay chi tiet bai viet thanh cong",
      post: post,
      comments: comments
    });

  } catch (error) {

    res.status(500).json({
      message: "Loi server",
      error: error.message
    });

  }
};

const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Khong tim thay bai viet"
      });
    }

    if (post.author.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "Ban khong co quyen xoa bai viet nay"
      });
    }

    await post.deleteOne();

    res.status(200).json({
      message: "Xoa bai viet thanh cong"
    });
  } catch (error) {
    res.status(500).json({
      message: "Loi server",
      error: error.message
    });
  }
};

const updatePost = async (req, res) => {
  try {
    const { title, content } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Khong tim thay bai viet"
      });
    }

    if (post.author.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "Ban khong co quyen sua bai viet nay"
      });
    }

    post.title = title || post.title;
    post.content = content || post.content;

    await post.save();

    res.status(200).json({
      message: "Cap nhat bai viet thanh cong",
      post: post
    });
  } catch (error) {
    res.status(500).json({
      message: "Loi server",
      error: error.message
    });
  }
};

const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.user.userId })
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Lay bai viet cua toi thanh cong",
      posts: posts
    });
  } catch (error) {
    res.status(500).json({
      message: "Loi server",
      error: error.message
    });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  deletePost,
  updatePost,
  getMyPosts
};