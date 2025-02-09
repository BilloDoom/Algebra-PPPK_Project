import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../constants/index";
import { useState } from "react";
import "../styles/sidebar.css";

function SideBar() {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className={`sidebar ${isExpanded ? "expanded" : ""}`} 
      onMouseEnter={() => setIsExpanded(true)} 
      onMouseLeave={() => setIsExpanded(false)}
    >
      <h2 className="logo">{isExpanded ? "MedSys" : "M"}</h2>
      <nav>
        <ul>
          {navLinks.map((item, index) =>
            item.separator ? (
              <hr key={`separator-${index}`} className="nav-separator" />
            ) : (
              <li key={index}>
                <Link to={item.href} className={location.pathname === item.href ? "selected" : ""}>
                  {item.icon && <item.icon size={20} />}
                  {isExpanded && <span>{item.text}</span>}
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
