import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditPost() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");

  const fetchPost = async () => {

    try {

      const res = await api.get("/posts/" + id);

      const post = res.data.post;

      setTitle(post.title);
      setContent(post.content);
      setCategory(post.category);
      setFeaturedImage(post.featuredImage || "");

    } catch (error) {

      console.log(error);
      alert("Khong lay duoc bai viet");

    }

  };

  useEffect(() => {
    fetchPost();
  }, []);

  const handleUpdatePost = async () => {

    try {

      await api.put("/posts/" + id, {
        title,
        content,
        category,
        featuredImage
      });

      alert("Cap nhat bai viet thanh cong");

      navigate("/profile");

    } catch (error) {

      console.log(error);
      alert("Cap nhat bai viet that bai");

    }

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>Sua bai viet</h1>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
        rows="5"
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Category"
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="text"
        value={featuredImage}
        onChange={(e) => setFeaturedImage(e.target.value)}
        placeholder="Image URL"
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button onClick={handleUpdatePost}>
        Cap nhat bai viet
      </button>

    </div>

  );

}

export default EditPost;