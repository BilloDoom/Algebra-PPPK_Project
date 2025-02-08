import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../constants/index";
import "../styles/sidebar.css";

function SideBar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2 className="logo">MedSys</h2>
      <nav>
        <ul>
          {navLinks.map((item, index) =>
            item.separator ? (
              <hr key={`separator-${index}`} className="nav-separator" />
            ) : (
              <li key={index}>
                <Link to={item.href} className={location.pathname === item.href ? "selected" : ""}>
                  {item.icon && <item.icon size={20} />}
                  <span>{item.text}</span>
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>
    </div>
  );
}

export default SideBar;
