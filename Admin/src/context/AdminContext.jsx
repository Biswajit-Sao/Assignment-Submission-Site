import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

const admincontextprovider = createContext();

const AdminContext = ({ children }) => {
  const BACKEND_URL = "http://localhost:3000";

  const [studentData, setStudentData] = useState([]);
  const[teacher, setTeacher]=useState([]);

  const [aToken, setAtoken] = useState(
    localStorage.getItem("aToken") ? localStorage.getItem("aToken") : ""
  );
  const [tToken, setTtoken] = useState(
    localStorage.getItem("tToken") ? localStorage.getItem("tToken") : ""
  );

  useEffect(() => {
    localStorage.setItem("aToken", aToken);
  }, [aToken]);

  useEffect(() => {
    localStorage.setItem("tToken", tToken);
  }, [tToken]);
  async function AllStudent() {
    try {
      const allStudent = await axios.get(
        `${BACKEND_URL}/admin/api/allstudent`,
        { headers: { token: aToken } }
      );
      setStudentData(allStudent.data.allData);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    AllStudent();
  }, [aToken]);

  const value = {
    aToken,
    setAtoken,
    tToken,
    setTtoken,
    BACKEND_URL,
    AllStudent,
    studentData,
    teacher, setTeacher
  };

  return (
    <div>
      <admincontextprovider.Provider value={value}>
        {children}
      </admincontextprovider.Provider>
    </div>
  );
};

export default AdminContext;
export { admincontextprovider };
