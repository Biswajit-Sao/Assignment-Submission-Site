import React, { useContext } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Techer from "./pages/Techer";
import Task from "./pages/Task";
import { usercontextProvider } from "./context/UserContext";
import Login from "./pages/Login";
import Nave from "./components/Nave";

const App = () => {
  const { token } = useContext(usercontextProvider);
  return (
    <>
      {!token ? (
        <Login />
      ) : (
        <div>
          <Nave/>
          <Routes>
            <Route index element={<Home />} />
            <Route path="techer" element={<Techer />} />
            <Route path="task" element={<Task />} />
          </Routes>
        </div>
      )}
    </>
  );
};

export default App;
