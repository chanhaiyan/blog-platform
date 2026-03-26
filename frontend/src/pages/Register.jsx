import { useState } from "react";
import api from "../services/api";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", {
        username: username,
        email: email,
        password: password
      });

      alert("Dang ky thanh cong");
      window.location.href = "/login";
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Dang ky that bai");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dang ky</h1>

      <input
        type="text"
        placeholder="Nhap username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Nhap email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Nhap password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleRegister}>Dang ky</button>
    </div>
  );
}

export default Register;