import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { admincontextprovider } from "../context/AdminContext";
import "./Student.css";

const Student = () => {
  const { studentData, AllStudent, BACKEND_URL, aToken } =
    useContext(admincontextprovider);
  const [searchTerm, setSearchTerm] = useState("");
  
  useEffect(()=>{
    AllStudent();
  },[])

  const DeleteStudentData=async(id)=>{
    try {
       const response=await axios.post(`${BACKEND_URL}/admin/api/studentdelete/${id}`,{},{ headers: { token: aToken } })
       console.log(response)
       AllStudent();
    } catch (error) {
      console.log(error);
    }
  }

  const [password,setPassword]=useState("");
  const [active,setActive]=useState(null);

  function ActiveChange(data){
    setActive(data._id)
  }

  const studentPasswordChange=async(id,password)=>{
    try {
       const response=await axios.post(`${BACKEND_URL}/admin/api/changepassword/${id}`,{password:password},{ headers: { token: aToken } })
        console.log(response);
        setPassword("");
        setActive(null);
    } catch (error) {
      console.log(error);
      
    }
  }

  const activeData = async (id, input) => {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/admin/api/student/${id}`,
        { chackData: input },
        { headers: { token: aToken } }
      );
      AllStudent();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredStudents = [...studentData]
    .reverse()
    .filter(student => {
      const searchLower = searchTerm.toLowerCase();
      return (
        student.name.toLowerCase().includes(searchLower) ||
        student.email.toLowerCase().includes(searchLower) ||
        student.deperment.toLowerCase().includes(searchLower)
      );
    });

  return (
    <div className="student-container">
      <h1 className="student-title">Student Management</h1>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name, email or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>
      
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>LOGIN STATUS</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>DEPARTMENT</th>
              <th>CREATE DATE</th>
              <th>ACTION</th>
              <th>DELETE</th>
              <th>UPDATE PASSWORD</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((data) => (
              <tr key={data._id} className={data.chack ? "active-row" : "inactive-row"}>
                <td>
                  <span className={`status-badge ${data.chack ? "active" : "inactive"}`}>
                    {data.chack ? "LOGIN" : "NOT LOGIN"}
                  </span>
                </td>
                <td>{data.name}</td>
                <td>{data.email}</td>
                <td>{data.deperment}</td>
                <td>
                  {new Date(data.createdaue).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td>
                  <button
                    className={`action-btn ${data.chack ? "reject" : "approve"}`}
                    onClick={() => {
                      activeData(data._id, !data.chack);
                    }}
                  >
                    {data.chack ? "Reject" : "Approve"}
                  </button>
                </td>
                <td>
                  <button onClick={()=>{DeleteStudentData(data._id)}} >Delete</button>
                </td>
                <td>
                  {
                    active ===data._id ? (<div>
                      <input type="text" className="input-passwaord" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password"/>
                      <button onClick={()=>studentPasswordChange(data._id,password)}>Svae</button>
                      <button onClick={()=>setActive(null)}>Cancel</button>
                    </div>):(
                      <button onClick={()=>ActiveChange(data)}>Password</button>
                    )
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredStudents.length === 0 && (
          <div className="no-results">No students found matching your search.</div>
        )}
      </div>
    </div>
  );
};

export default Student;