import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Patients from "./pages/Patients";
import SideBar from "./components/SideBar";

function App() {
  return (
    <div className="app-container">
      <SideBar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/patients" element={<Patients />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
