

import { Link } from "react-router-dom";
import { useState } from "react";
import { Home, Users, UserCheck, DollarSign, Briefcase } from "lucide-react";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <Home size={20} /> },
    { name: "Reception", path: "/reception", icon: <UserCheck size={20} /> },
    { name: "Accounts", path: "/accounts", icon: <DollarSign size={20} /> },
    { name: "Finance", path: "/finance", icon: <Briefcase size={20} /> },
  ];

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-16"
      } bg-linear-to-b from-blue-800 to-blue-900 text-white min-h-screen p-5 transition-all duration-300 relative`}
    >
  
      <button
        className="absolute -right-5 top-5 bg-yellow-400 text-blue-900 rounded-full p-2 shadow-lg hover:scale-110 transition"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "<" : ">"}
      </button>

      
      <div className={`flex items-center gap-2 mb-8 ${!isOpen && "justify-center"}`}>
        <div className="bg-white text-blue-900 rounded-full w-8 h-8 flex items-center justify-center font-bold">
          24
        </div>
        {isOpen && <h2 className="text-2xl font-bold">24HR7</h2>}
      </div>

      
      <ul className="space-y-4">
        {menuItems.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-linear-to-r hover:from-yellow-400 hover:to-orange-400 hover:text-blue-900 transition-colors duration-300"
            >
              {item.icon}
              {isOpen && <span className="font-medium">{item.name}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;

