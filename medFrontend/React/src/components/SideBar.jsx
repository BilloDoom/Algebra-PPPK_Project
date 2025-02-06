import { Link } from "react-router-dom";
import { Home, User, ClipboardList } from "lucide-react"; // Import icons
import "../styles/sidebar.css"; // Sidebar styles

function SideBar() {
  return (
    <div className="sidebar">
      <h2 className="logo">MedSys</h2>
      <nav>
        <ul>
          <li>
            <Link to="/">
              <Home size={20} />
              Home
            </Link>
          </li>
          <li>
            <Link to="/patients">
              <User size={20} />
              Patients
            </Link>
          </li>
          <li>
            <Link to="/examinations">
              <ClipboardList size={20} />
              Examinations
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default SideBar;
