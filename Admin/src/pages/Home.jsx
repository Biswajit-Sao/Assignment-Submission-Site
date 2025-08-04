import React, { useContext, useEffect, useState } from "react";
import { admincontextprovider } from "../context/AdminContext";
import axios from "axios";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS, registerables } from "chart.js";
import "./Home.css"
ChartJS.register(...registerables);

const Home = () => {
  const { BACKEND_URL, aToken } = useContext(admincontextprovider);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function DesebordData() {
    try {
      const response = await axios.get(`${BACKEND_URL}/admin/api/admindesbord`, {
        headers: { token: aToken },
      });
      setDashboardData(response.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  useEffect(() => {
    DesebordData();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard data...</div>;
  }

  if (!dashboardData) {
    return <div className="error">Failed to load dashboard data</div>;
  }

  // Prepare chart data
  const departmentData = {
    labels: ["CSE","IT", "EE","ECE","CE","ME"], // You might want to calculate these dynamically
    datasets: [
      {
        label: "Students by Department",
        data: [
          dashboardData.stusentData.filter(s => s.deperment === "CSE").length,
          dashboardData.stusentData.filter(s => s.deperment === "IT").length,
          dashboardData.stusentData.filter(s => s.deperment === "EE").length,
          dashboardData.stusentData.filter(s => s.deperment === "ECE").length,
          dashboardData.stusentData.filter(s => s.deperment === "CE").length,
          dashboardData.stusentData.filter(s => s.deperment === "ME").length,

        ],
        backgroundColor: ["#4e73df", "#1cc88a","#e62fdcff","#acf054ff","#29cf00ff","#000d33ff"],
      },
    ],
  };

  const userDistributionData = {
    labels: ["Students", "Teachers"],
    datasets: [
      {
        data: [dashboardData.student, dashboardData.techer],
        backgroundColor: ["#36b9cc", "#f6c23e"],
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>
      
      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card">
          <h3>Total Students</h3>
          <p>{dashboardData.student}</p>
        </div>
        <div className="card">
          <h3>Total Teachers</h3>
          <p>{dashboardData.techer}</p>
        </div>
        <div className="card">
          <h3>Active Students</h3>
          <p>{dashboardData.aciveStudent}</p>
        </div>
        <div className="card">
          <h3>Pending Approvals</h3>
          <p>{dashboardData.studentAproveNot}</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-container">
          <h3>Student Department Distribution</h3>
          <Bar data={departmentData} />
        </div>
        <div className="chart-container">
          <h3>User Distribution</h3>
          <Pie data={userDistributionData} />
        </div>
      </div>

      {/* Recent Students */}
      <div className="recent-students">
        <h3>Recent Students</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {dashboardData.stusentData.slice(0, 5).map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.deperment}</td>
                <td>{student.chack ? "Active" : "Inactive"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent Teachers */}
      <div className="recent-teachers">
        <h3>Recent Teachers</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Image</th>
            </tr>
          </thead>
          <tbody>
            {dashboardData.teacherData.slice(0, 5).map((teacher) => (
              <tr key={teacher._id}>
                <td>{teacher.name}</td>
                <td>{teacher.email}</td>
                <td>
                  <img 
                    src={teacher.image} 
                    alt={teacher.name} 
                    className="teacher-image-a"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;