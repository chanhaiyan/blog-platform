import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [posts, setPosts] = useState([]);

  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  const fetchPosts = async (customPage = page) => {
    try {
      let url = `/posts?page=${customPage}&limit=${limit}`;

      if (search) {
        url += `&search=${encodeURIComponent(search)}`;
      }

      if (categoryFilter) {
        url += `&category=${encodeURIComponent(categoryFilter)}`;
      }

      const res = await api.get(url);

      setPosts(res.data.posts);
      setPage(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.log(error);
      alert("Khong lay duoc danh sach bai viet");
    }
  };

  useEffect(() => {
    fetchPosts(1);
  }, []);

  const handleCreatePost = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Ban chua dang nhap");
        return;
      }

      await api.post("/posts", {
        title,
        content,
        category,
        featuredImage
      });

      alert("Tao bai viet thanh cong");

      setTitle("");
      setContent("");
      setCategory("");
      setFeaturedImage("");

      fetchPosts(1);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Tao bai viet that bai");
    }
  };

  const handleSearch = () => {
    fetchPosts(1);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Trang chu Blog</h1>

      <h2>Tao bai viet</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="4"
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="text"
        placeholder="Featured Image URL"
        value={featuredImage}
        onChange={(e) => setFeaturedImage(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button onClick={handleCreatePost}>Tao bai viet</button>

      <hr />

      <h2>Tim kiem va loc</h2>

      <input
        type="text"
        placeholder="Tim theo title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "45%", padding: "10px", marginRight: "10px" }}
      />

      <input
        type="text"
        placeholder="Loc theo category"
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
        style={{ width: "45%", padding: "10px" }}
      />

      <br /><br />

      <button onClick={handleSearch}>Tim kiem</button>

      <hr />

      <h2>Danh sach bai viet</h2>

      {posts.length === 0 ? (
        <p>Khong co bai viet nao</p>
      ) : (
        posts.map((post) => (
          <div
            key={post._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "15px"
            }}
          >
            {post.featuredImage && (
              <img
                src={post.featuredImage}
                alt={post.title}
                width="250"
                style={{ display: "block", marginBottom: "10px" }}
              />
            )}

            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <p>Category: {post.category}</p>
            <p>Tac gia: {post.author?.username}</p>
            <p>Ngay dang: {new Date(post.createdAt).toLocaleString()}</p>

            <button onClick={() => navigate(`/posts/${post._id}`)}>
              Xem chi tiet
            </button>
          </div>
        ))
      )}

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => fetchPosts(page - 1)}
          disabled={page <= 1}
          style={{ marginRight: "10px" }}
        >
          Trang truoc
        </button>

        <span>
          Trang {page} / {totalPages}
        </span>

        <button
          onClick={() => fetchPosts(page + 1)}
          disabled={page >= totalPages}
          style={{ marginLeft: "10px" }}
        >
          Trang sau
        </button>
      </div>
    </div>
  );
}

export default Home;