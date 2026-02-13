
import { useState } from "react";

function Reception() {
  const [type, setType] = useState("");
  const [name, setName] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [records, setRecords] = useState([]);

  const handleCheckIn = () => {
    if (!type || !name) {
      alert("Please fill all details");
      return;
    }

    const newEntry = {
      id: Date.now(),
      type,
      name,
      employeeName: type === "Visitor" ? employeeName : "-",
      checkIn: new Date().toLocaleTimeString(),
      checkOut: null,
    };

    setRecords([...records, newEntry]);
    setName("");
    setEmployeeName("");
  };

  const handleCheckOut = (id) => {
    const updated = records.map((rec) =>
      rec.id === id
        ? { ...rec, checkOut: new Date().toLocaleTimeString() }
        : rec
    );
    setRecords(updated);
  };

  const insideCount = records.filter((r) => !r.checkOut).length;

  return (
    <div className="h-screen flex flex-col bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 p-6 overflow-hidden rounded-xl">

      
      <div className="flex justify-between items-center mb-4 ">
        <h1 className="text-3xl font-bold text-purple-700">
           Reception 
        </h1>

        <div className="bg-linear-to-br from-blue-100 to-pink-300 px-4 py-2 rounded-xl shadow">
          <span className="font-semibold text-gray-600">Inside:</span>
          <span className="ml-2 text-green-600 font-bold text-lg">
            {insideCount}
          </span>
        </div>
      </div>

      
      <div className="flex gap-6 flex-1 overflow-hidden">

        
        <div className="w-1/3 bg-linear-to-br from-blue-100 to-pink-300 backdrop-blur-lg p-6 rounded-2xl shadow-xl overflow-auto">

          <h2 className="text-xl font-semibold mb-4 text-blue-600">
            Person Entry
          </h2>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border-2 border-blue-300 p-3 rounded-xl w-full mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-linear-to-br from-blue-100 to-pink-300"
          >
            
            <option value="">Select Type</option>
            <option value="Employee">Employee</option>
            <option value="Visitor">Visitor</option>
            
          </select>

          {type && (
            <>
              <input
                type="text"
                placeholder={`Enter ${type} Name`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-2 border-purple-300 p-3 rounded-xl w-full mb-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              {type === "Visitor" && (
                <input
                  type="text"
                  placeholder="Meeting With (Employee Name)"
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  className="border-2 border-pink-300 p-3 rounded-xl w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              )}

              <button
                onClick={handleCheckIn}
                className="bg-linear-to-r from-green-500 to-emerald-600 text-white px-4 py-3 rounded-xl w-full hover:scale-105 transition-transform duration-300 shadow-lg"
              >
                 Check In
              </button>
            </>
          )}
        </div>

        
        <div className="w-2/3 bg-liner-to-br from-blue-100 to-pink-300 backdrop-blur-lg p-6 rounded-2xl shadow-xl flex flex-col">

          <h2 className="text-xl font-semibold mb-4 text-purple-600">
            Check-In Records
          </h2>

          <div className="flex-1 overflow-y-auto rounded-xl border border-gray-200">

            <table className="w-full text-center">
              <thead>
                <tr className="bg-linear-to-r from-blue-500 to-purple-600 text-white">
                  <th className="p-3">Type</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Meeting With</th>
                  <th className="p-3">Check In</th>
                  <th className="p-3">Check Out</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {records.map((rec) => (
                  <tr
                    key={rec.id}
                    className="hover:bg-purple-100 transition duration-300"
                  >
                    <td className="p-3">
                      {rec.type === "Employee" ? (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                          Employee
                        </span>
                      ) : (
                        <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm">
                          Visitor
                        </span>
                      )}
                    </td>

                    <td className="p-3 font-medium">{rec.name}</td>
                    <td className="p-3">{rec.employeeName}</td>
                    <td className="p-3 text-green-600 font-semibold">
                      {rec.checkIn}
                    </td>

                    <td className="p-3">
                      {rec.checkOut ? (
                        <span className="text-red-600 font-semibold">
                          {rec.checkOut}
                        </span>
                      ) : (
                        <span className="text-orange-500 font-semibold">
                          Inside
                        </span>
                      )}
                    </td>

                    <td className="p-3">
                      {!rec.checkOut && (
                        <button
                          onClick={() => handleCheckOut(rec.id)}
                          className="bg-linear-to-r from-red-500 to-rose-600 text-white px-3 py-1 rounded-lg hover:scale-105 transition duration-300"
                        >
                          Check Out
                        </button>
                      )}
                    </td>
                  </tr>
                ))}

                {records.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-6 text-gray-500">
                      No Records Yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Reception;
