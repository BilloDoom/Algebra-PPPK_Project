import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Patients from "./pages/Patients";
import SideBar from "./components/SideBar";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Diseases from "./pages/Diseases";

function App() {
  return (
    <div className="app-container">
      <SideBar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/diseases" element={<Diseases />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
