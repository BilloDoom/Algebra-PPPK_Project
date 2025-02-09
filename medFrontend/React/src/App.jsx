import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Patients from "./pages/Patients";
import SideBar from "./components/SideBar";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Diseases from "./pages/Diseases";
import Examinations from "./pages/Examinations";
import Prescriptions from "./pages/Prescriptions";
import PatientDetails from "./components/PatientDetails";

function App() {
  return (
    <div className="app-container">
      <SideBar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/patients/:id" element={<PatientDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/diseases" element={<Diseases />} />
          <Route path="/examinations" element={<Examinations />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
