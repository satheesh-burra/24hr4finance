
import { Users, UserCheck, DollarSign, Briefcase, Clock } from "lucide-react";
import { useState } from "react";

function Dashboard() {
  const [data] = useState({
    totalEmployees: 25,
    employeesPresent: 18,
    visitorsInside: 3,
    salaryRequests: 3,
    departments: 3,
  });

  const cards = [
    { id: 1, title: "Total Employees", value: data.totalEmployees, icon: <Users size={36} />, color: "from-blue-500 to-blue-700" },
    { id: 2, title: "Employees Present", value: data.employeesPresent, icon: <UserCheck size={36} />, color: "from-green-500 to-green-700" },
    { id: 3, title: "Visitors Inside", value: data.visitorsInside, icon: <Clock size={36} />, color: "from-purple-500 to-purple-700" },
    { id: 4, title: "Salary Requests", value: data.salaryRequests, icon: <DollarSign size={36} />, color: "from-orange-500 to-orange-700" },
    { id: 5, title: "Departments", value: data.departments, icon: <Briefcase size={36} />, color: "from-pink-500 to-pink-700" },
  ];

  return (
    <div
      className="h-screen w-full bg-cover bg-center relative overflow-hidden rounded-xl"
      style={{
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/thumbnails/004/299/703/small/abstract-and-complex-blue-skyscraper-structure-downtown-in-montreal-photo.jpg')",
      }}
    >
      
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative h-full p-6 flex flex-col"> 
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white z-10">Dashboard</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 z-10">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`bg-linear-to-r ${card.color} text-white p-6 rounded-2xl shadow-lg flex items-center justify-between transform hover:scale-105 transition duration-300`}
            >
              <div>
                <h2 className="text-lg font-semibold">{card.title}</h2>
                <p className="text-3xl font-bold mt-2">{card.value}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-full">{card.icon}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex gap-6 flex-wrap z-10">
          <div className="flex-1 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl min-w-70">
            <h2 className="text-xl font-semibold text-blue-600 mb-2">Reception</h2>
            <p className="text-gray-700">Employees & visitors check-ins</p>
          </div>

          <div className="flex-1 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl min-w-70">
            <h2 className="text-xl font-semibold text-green-600 mb-2">Accounts</h2>
            <p className="text-gray-700">Salary credits & transactions</p>
          </div>

          <div className="flex-1 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl min-w-70">
            <h2 className="text-xl font-semibold text-orange-600 mb-2">Finance</h2>
            <p className="text-gray-700">Salary requests & approvals</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
