import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState("");

  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  const fetchPostDetail = async () => {
    try {
      const res = await api.get("/posts/" + id);
      setPost(res.data.post);
      setComments(res.data.comments);
    } catch (error) {
      console.log(error);
      alert("Khong lay duoc chi tiet bai viet");
    }
  };

  useEffect(() => {
    fetchPostDetail();
  }, [id]);

  const handleAddComment = async () => {
    try {
      if (!localStorage.getItem("token")) {
        alert("Ban chua dang nhap");
        return;
      }

      if (!commentContent.trim()) {
        alert("Noi dung binh luan khong duoc rong");
        return;
      }

      await api.post(`/posts/${id}/comments`, {
        content: commentContent
      });

      setCommentContent("");
      fetchPostDetail();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Them binh luan that bai");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete("/comments/" + commentId);
      alert("Xoa binh luan thanh cong");
      fetchPostDetail();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Xoa binh luan that bai");
    }
  };

  if (!post) {
    return <div style={{ padding: "20px" }}>Dang tai...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Chi tiet bai viet</h1>

      {post.featuredImage && (
        <img
          src={post.featuredImage}
          alt={post.title}
          width="300"
          style={{ display: "block", marginBottom: "10px" }}
        />
      )}

      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <p>Category: {post.category}</p>
      <p>Tac gia: {post.author?.username}</p>
      <p>Ngay dang: {new Date(post.createdAt).toLocaleString()}</p>

      <hr />

      <h3>Binh luan</h3>

      {comments.length === 0 ? (
        <p>Chua co binh luan nao</p>
      ) : (
        comments.map((comment) => (
          <div
            key={comment._id}
            style={{
              borderBottom: "1px solid #ccc",
              padding: "10px 0"
            }}
          >
            <p>{comment.content}</p>
            <p>Nguoi viet: {comment.author?.username}</p>
            <p>Thoi gian: {new Date(comment.createdAt).toLocaleString()}</p>

            {user && (
              <button onClick={() => handleDeleteComment(comment._id)}>
                Xoa binh luan
              </button>
            )}
          </div>
        ))
      )}

      <div style={{ marginTop: "20px" }}>
        <h3>Them binh luan</h3>

        <input
          type="text"
          placeholder="Nhap binh luan..."
          value={commentContent}
          onChange={(e) => setCommentContent(e.target.value)}
          style={{ width: "70%", padding: "10px", marginRight: "10px" }}
        />

        <button onClick={handleAddComment}>Gui binh luan</button>
      </div>
    </div>
  );
}

export default PostDetail;