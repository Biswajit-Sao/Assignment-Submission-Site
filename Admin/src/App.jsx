import React, { useContext } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Student from "./pages/Student";
import Techer from "./pages/Techer";
import NaveBar from "./components/NaveBar";
import Login from "./pages/Login";
import { admincontextprovider } from "./context/AdminContext";

const App = () => {
  const{aToken,tToken}=useContext(admincontextprovider);
  return aToken||tToken ? (
    <div> 
      <NaveBar/>
      <Routes>
        <Route index element={<Home />} />
        <Route path="create" element={<Create />} />
        <Route path="student" element={<Student />} />
        <Route path="techer" element={<Techer />} />
      </Routes>
    </div>
  ) : (
    <Login/>
  );
};

export default App;
