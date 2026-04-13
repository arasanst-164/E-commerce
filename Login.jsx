import { useState } from "react";

function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = () => {
    if (user === "admin" && pass === "1234") {
      alert("Login Success ✅");
      localStorage.setItem("user", user);
    } else {
      alert("Invalid ❌");
    }
  };

  return (
    <div className="p-5 max-w-sm mx-auto">
      <h1 className="text-xl mb-3">Login</h1>

      <input
        placeholder="Username"
        className="border p-2 w-full mb-2"
        onChange={(e) => setUser(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-2"
        onChange={(e) => setPass(e.target.value)}
      />

      <button
        onClick={handleLogin}
        className="bg-black text-white w-full p-2"
      >
        Login
      </button>
    </div>
  );
}

export default Login;