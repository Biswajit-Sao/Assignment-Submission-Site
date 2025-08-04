import axios from "axios";
import React, { useContext, useState } from "react";
import { admincontextprovider } from "../context/AdminContext";
import "./Create.css"; // Import the CSS file

const Create = () => {
  const { BACKEND_URL, aToken } = useContext(admincontextprovider);
  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
    image: null,
  });
  const [fileName, setFileName] = useState("");

  function handelChange(e) {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  }
  
  function handelImageChange(e) {
    setInput({ ...input, image: e.target.files[0] });
    setFileName(e.target.files[0]?.name || "");
  }
  
  async function handelSubmit(e) {
    e.preventDefault();
    const newData = new FormData();
    newData.append("name", input.name);
    newData.append("email", input.email);
    newData.append("password", input.password);
    newData.append("image", input.image);

    try {
      const response = await axios.post(
        `${BACKEND_URL}/admin/api/addtecher`,
        newData,
        { headers: { token: aToken } }
      );
      console.log(response);
      setInput({
        name: "",
        email: "",
        password: "",
        image: null,
      });
      setFileName("");
    } catch (error) {
      console.log(error);
    }
  }
  
  return (
    <div className="create-container">
      <h2>Add New Teacher</h2>
      <form onSubmit={handelSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={input.name}
            onChange={handelChange}
            required
          />
        </div>
        
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            onChange={handelChange}
            value={input.email}
            required
          />
        </div>
        
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            onChange={handelChange}
            value={input.password}
            required
          />
        </div>
        
        <div>
          <label>Upload Image</label>
          <div className="file-input-container">
            <input
              type="file"
              id="image"
              name="image"
              onChange={handelImageChange}
              accept="image/*"
            />
            <label htmlFor="image" className="file-input-label">
              {fileName || "Choose a file..."}
            </label>
          </div>
          {fileName && <div className="file-name">{fileName}</div>}
        </div>
        
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Create;