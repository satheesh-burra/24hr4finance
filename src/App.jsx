import { BrowserRouter, Routes, Route } from "react-router-dom";
 import Dashboard from "./Dashboard";
 import Reception from "./Reception";
 import Accounts from "./Accounts";
 import Finance from "./Finance";
import Sidebar from "./Sidebar"

function App() {
  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 p-6 bg-gray-100 min-h-screen">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/reception" element={<Reception />} />
            <Route path="/accounts" element={<Accounts />} />
    <Route path="/finance" element={<Finance />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
