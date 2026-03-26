import { useState } from "react";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        email: email,
        password: password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Dang nhap thanh cong");
      window.location.href = "/";
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Dang nhap that bai");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dang nhap</h1>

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

      <button onClick={handleLogin}>Dang nhap</button>
    </div>
  );
}

export default Login;