import React, { useContext, useEffect, useState } from "react";
import { admincontextprovider } from "../context/AdminContext";
import axios from "axios";
import "./Teacher.css";

const Teacher = () => {
  const { teacher, setTeacher, BACKEND_URL, aToken } =
    useContext(admincontextprovider);

  const [password, setPassword] = useState("");

  const [active, setActive] = useState(null);

  function ActiveChange(data) {
    setActive(data._id);
  }

  async function techerPasswordChange(id,password) {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/admin/api/changetecherpassword/${id}`,
        {password:password},
        { headers: { token: aToken } }
      );
      console.log(response);
      setPassword("");
      setActive(null);
    } catch (error) {
      console.log(error)
    }
  }

  async function TeacherApiCall() {
    try {
      const response = await axios.get(`${BACKEND_URL}/admin/api/allteacher`, {
        headers: { token: aToken },
      });
      setTeacher(response.data.teacherData);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteTeacher(id) {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/admin/api/deleteteacher/${id}`,
        {},
        { headers: { token: aToken } }
      );

      TeacherApiCall();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    TeacherApiCall();
  }, []);

  return (
    <div className="teacher-container">
      <h1 className="teacher-header">All Teachers</h1>
      <div className="teacher-grid">
        {[...teacher].reverse().map((data) => (
          <div key={data._id} className="teacher-card">
            <img src={data.image} alt={data.name} className="teacher-image" />
            <div className="teacher-info">
              <h3 className="teacher-name">{data.name}</h3>
              <p className="teachermail">{data.email}</p>
              {active === data._id ? (
                <div>
                  <input
                    className="input-passwaord"
                    type="text"
                    value={password}
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    className="Change-btn"
                    onClick={() => {
                      techerPasswordChange(data._id,password);
                    }}
                  >
                    Save
                  </button>
                </div>
              ) : (
                <button
                  className="Change-btn"
                  onClick={() => {
                    ActiveChange(data);
                  }}
                >
                  Change Password
                </button>
              )}
              <button
                className="delete-btn"
                onClick={() => {
                  deleteTeacher(data._id);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teacher;
