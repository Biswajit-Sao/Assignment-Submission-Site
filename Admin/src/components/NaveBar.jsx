import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import './NaveBar.css'; // Link to external CSS
import { admincontextprovider } from '../context/AdminContext';

const NaveBar = () => {

  const {setAtoken,setTtoken}=useContext(admincontextprovider)

  return (
    <div className="navbar">
      <ul>
        <div>
            <div className="logo">Logo</div>
        </div>
        <li><NavLink to={"/"}>Home</NavLink></li>
        <li><NavLink to={"/create"}>Create</NavLink></li>
        <li><NavLink to={"/student"}>Student</NavLink></li>
        <li><NavLink to={"/techer"}>Techer</NavLink></li>
        <li><button className="logout-btn" onClick={()=>{
          setTtoken("");
          setAtoken("");
        }}>LOG OUT</button></li>
      </ul>
    </div>
  );
};

export default NaveBar;
