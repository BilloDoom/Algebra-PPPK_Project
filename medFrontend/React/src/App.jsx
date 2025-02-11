import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Patients from "./pages/Patients";
import SideBar from "./components/SideBar";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Diseases from "./pages/Diseases";
import Examinations from "./pages/Examinations";
import Prescriptions from "./pages/Prescriptions";
import PatientDetails from "./components/patient/PatientDetails";
import AddPatient from "./components/patient/AddPatient ";
import EditPatient from "./components/patient/EditPatient";
import MedicalHistory from "./pages/MedicalHistory";

function App() {
  return (
    <div className="app-container">
      <SideBar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/patients" element={<Patients />} />
          <Route path="/patients/:id" element={<PatientDetails />} />
          <Route path="/patients/add" element={<AddPatient />} />
          <Route path="/patients/edit/:id" element={<EditPatient />} />

          <Route path="/examinations" element={<Examinations />} />
          <Route path="/medical-history" element={<MedicalHistory />} />

          <Route path="/diseases" element={<Diseases />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
