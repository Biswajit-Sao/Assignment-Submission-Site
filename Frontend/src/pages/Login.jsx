import React, { useContext, useState } from "react";
import "./Login.css";
import { usercontextProvider } from "../context/UserContext";
import axios from "axios";
const Login = () => {
  const { setToken, BACKEND_URL } = useContext(usercontextProvider);

  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
    deperment: "",
  });
  const regester = async (input) => {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/user/api/register`,
        input
      );
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const [chack, setChack] = useState(false);
  function handelChamge(e) {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  }
  const loginData = async (input) => {
    const data = {
      email: input.email,
      password: input.password,
    };
    try {
      const response = await axios.post(`${BACKEND_URL}/user/api/login`, data);
      setToken(response.data.token)
    } catch (error) {
      console.log(error);
    }
  };
  async function handelSubmit(e) {
    e.preventDefault();
    if (!chack) {
      await regester(input);
    } else {
      await loginData(input);
    }
    setInput({ name: "", email: "", password: "", deperment: "" });
  }
  return (
    <div className="login-container">
      {chack ? (
        <form className="form-box" onSubmit={handelSubmit}>
          <h2>Login</h2>
          <label>Email</label>
          <input
            type="text"
            name="email"
            value={input.email}
            onChange={handelChamge}
            placeholder="Email"
          />

          <label>Password</label>
          <input
            type="text"
            name="password"
            value={input.password}
            onChange={handelChamge}
            placeholder="Password"
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <form className="form-box" onSubmit={handelSubmit}>
          <h2>Register</h2>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={input.name}
            onChange={handelChamge}
            placeholder="Name"
          />

          <label>Email</label>
          <input
            type="text"
            name="email"
            value={input.email}
            onChange={handelChamge}
            placeholder="Email"
          />

          <label>Password</label>
          <input
            type="text"
            name="password"
            value={input.password}
            onChange={handelChamge}
            placeholder="Password"
          />

          <label>Choose Department</label>
          <select
            name="deperment"
            value={input.deperment}
            onChange={handelChamge}
          >
            <option value="CSE">Department</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="EE">EE</option>
            <option value="ME">ME</option>
            <option value="CE">CE</option>
          </select>

          <button type="submit">Submit</button>
        </form>
      )}

      <p className="toggle-text">
        {!chack ? "Move to Login Page " : "Move to Register Page"}
        <button className="toggle-button" onClick={() => setChack(!chack)}>
          Change
        </button>
      </p>
    </div>
  );
};

export default Login;
