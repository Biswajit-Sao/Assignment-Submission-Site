import React, { useContext, useState } from "react";
import axios from "axios";
import { admincontextprovider } from "../context/AdminContext";
import "./Login.css";

const Login = () => {
  const { setAtoken, setTtoken, BACKEND_URL } = useContext(admincontextprovider);
  const [input, setInput] = useState({ email: "", password: "" });
  const [login, setLogin] = useState(true);

  function hendelChange(e) {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  }

  async function handelSubmit(e) {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${BACKEND_URL}/admin/api/login`,
        input
      );
      login ? setAtoken(response.data.token) : setTtoken(response.data.token);
      setInput({ email: "", password: "" });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{login ? "Admin Login" : "Teacher Login"}</h2>
        <form onSubmit={handelSubmit}>
          <input
            type="email"
            name="email"
            onChange={hendelChange}
            placeholder="Email"
            value={input.email}
          />
          <input
            type="password"
            name="password"
            onChange={hendelChange}
            placeholder="Password"
            value={input.password}
          />
          <button type="submit">Submit</button>
          <div className="toggle-section">
            {login ? "Teacher Login" : "Admin Login"} Click here
            <button type="button" onClick={() => setLogin(!login)}>Switch</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
