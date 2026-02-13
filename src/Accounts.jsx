import { useState } from "react";

function Accounts() {
  const employees = ["Satheesh", "Ravi", "Kiran", "Priya"];

  const [salaries, setSalaries] = useState({});
  const [creditedEmployee, setCreditedEmployee] = useState(null);

  const handleChange = (name, value) => {
    setSalaries({
      ...salaries,
      [name]: value,
    });
  };

  const handleCredit = (name) => {
    if (!salaries[name]) {
      alert("Enter amount first");
      return;
    }

    if (name !== "Satheesh") {
      alert("Salary can only be credited to Satheesh");
      return;
    }

    setCreditedEmployee(name);
  };

  return (
    <div >
      <h1 className="text-3xl font-bold mb-6">Accounts </h1>

      <div className=" bg-linear-to-br from-blue-100 to-pink-300 p-6  shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Salary Credit</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Employee</th>
              <th className="border p-2">Enter Amount</th>
              <th className="border p-2">Action</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp, index) => (
              <tr key={index} className="text-center">
                <td className="border p-2">{emp}</td>

                <td className="border p-2">
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={salaries[emp] || ""}
                    onChange={(e) =>
                      handleChange(emp, e.target.value)
                    }
                    className="border p-1 rounded"
                  />
                </td>

                <td className="border p-2">
                  <button
                    onClick={() => handleCredit(emp)}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                  >
                    Credit
                  </button>
                </td>

                <td
                  className={`border p-2 font-semibold ${
                    creditedEmployee === emp
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {creditedEmployee === emp
                    ? `Credited ₹${salaries[emp]}`
                    : "Not Credited"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Accounts;
