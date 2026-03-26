import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Profile() {

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const fetchProfile = async () => {
    try {

      const res = await api.get("/users/profile");

      setUser(res.data.user);

    } catch (error) {

      console.log(error);
      alert("Khong lay duoc thong tin user");

    }
  };

  const fetchMyPosts = async () => {
    try {

      const res = await api.get("/posts/my-posts");

      setPosts(res.data.posts);

    } catch (error) {

      console.log(error);
      alert("Khong lay duoc bai viet cua toi");

    }
  };

  const handleDeletePost = async (postId) => {

    try {

      await api.delete("/posts/" + postId);

      alert("Xoa bai viet thanh cong");

      fetchMyPosts();

    } catch (error) {

      console.log(error);
      alert("Xoa bai viet that bai");

    }

  };

  useEffect(() => {

    fetchProfile();
    fetchMyPosts();

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>Trang Profile</h1>

      {user && (

        <div style={{ marginBottom: "20px" }}>

          <p>Username: {user.username}</p>

          <p>Email: {user.email}</p>

        </div>

      )}

      <h2>Bai viet cua toi</h2>

      {posts.length === 0 ? (

        <p>Ban chua co bai viet nao</p>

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

            <h3>{post.title}</h3>

            <p>{post.content}</p>

            <p>Category: {post.category}</p>

            <p>Ngay dang: {new Date(post.createdAt).toLocaleString()}</p>
            
            <button
              onClick={() => navigate("/edit-post/" + post._id)}
                 style={{ marginRight: "10px" }}
            >
             Sua bai viet
            </button>

            <button
              onClick={() => handleDeletePost(post._id)}
              style={{ marginRight: "10px" }}
            >
              Xoa bai viet
            </button>

          </div>

        ))

      )}

    </div>

  );

}

export default Profile;