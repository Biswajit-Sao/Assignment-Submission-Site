import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import './Nave.css'  
import { usercontextProvider } from '../context/UserContext'

const Nave = () => {
  const {setToken}=useContext(usercontextProvider)
  return (
    <div className="navbar">
      <ul className="navbar-container">
        <div className="navbar-logo">
          <li>LOGO</li>
        </div>
        <div className="navbar-links">
          <li><NavLink to={"/"}>Home</NavLink></li>
          <li><NavLink to={"/techer"}>Techer</NavLink></li>
          <li><NavLink to={"/task"}>Task</NavLink></li>
          <li><button className="logout-button" onClick={()=>{setToken("")}}>Log Out</button></li>
        </div>
      </ul>
    </div>
  )
}

export default Nave
