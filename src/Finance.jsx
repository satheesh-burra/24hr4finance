function Finance() {
  const requests = [
    {
      id: 1,
      name: "Ravi",
      amount: 20000,
      date: "12 Feb 2026",
    },
    {
      id: 2,
      name: "Kiran",
      amount: 25000,
      date: "12 Feb 2026",
    },
    {
      id: 3,
      name: "Priya",
      amount: 30000,
      date: "12 Feb 2026",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6"> Finance </h1>

      <div className="bg-linear-to-br from-blue-100 to-pink-300 p-6  shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-2">
          Salary Payment Requests
        </h2>

        <p className="text-gray-600 mb-6">
          Below are the employees who have submitted their salary payment requests
          for this month. Please review and process accordingly.
        </p>

        {requests.map((req) => (
          <div
            key={req.id}
            className="border p-4 rounded mb-4 bg-gray-50 bg-linear-to-br from-blue-200 to-orange-50"
          >
            <p className="text-lg">
              📩 <span className="font-bold">{req.name}</span> has requested salary payment.
            </p>

            <p className="text-gray-700 mt-1">
              Requested Amount: <span className="font-semibold">₹{req.amount}</span>
            </p>

            <p className="text-gray-500 text-sm mt-1">
              Request Date: {req.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Finance;


