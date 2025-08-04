import React, { createContext, useEffect, useState } from 'react'


const usercontextProvider=createContext();

const UserContext = ({children}) => {
    const [token,setToken]=useState(localStorage.getItem("token")?localStorage.getItem("token"):"");
    const BACKEND_URL="http://localhost:3000"

    useEffect(()=>{
      localStorage.setItem("token",token)
    },[token])

    const value={
        token,setToken,BACKEND_URL
    }
  return (
    <div>
      <usercontextProvider.Provider value={value}>
        {children}
      </usercontextProvider.Provider>
    </div>
  )
}

export default UserContext
export {usercontextProvider};
