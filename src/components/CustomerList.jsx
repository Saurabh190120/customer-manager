import React, { useState, useEffect } from "react";

// Random customer generator
const generateRandomCustomers = () => {
  const names = [
    "Ravi","Neha","Amit","Priya","Rahul","Ananya","Karan","Pooja","Aakash","Ritu",
    "Saurabh","Divya","Vikram","Shreya","Manish","Alok","Nisha","Deepak","Reena","Ayesha",
    "Rohan","Simran","Aditya","Tanya","Kavita","Siddharth","Pallavi","Vishal","Meena",
    "Arjun","Sneha","Mohit","Isha","Ankit","Rashmi","Varun","Nikita","Jay","Riya",
    "Kunal","Neelam","Anish","Seema","Pratik","Rupal","Sahil","Tanvi","Arnav","Rekha","Harsh"
  ];

  const statuses = ["Active", "Default", "New"];
  const addedByUsers = ["Ravi Sharma","Neha Verma","Amit Singh","Priya Patel","Rahul Gupta"];

  const customers = [];
  for (let i = 1; i <= 50; i++) {
    const name = names[Math.floor(Math.random() * names.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const addedBy = addedByUsers[Math.floor(Math.random() * addedByUsers.length)];
    const loanAmount = Math.floor(Math.random() * 100000) + 10000;
    const collectedThisMonth = Math.floor(Math.random() * 50000);
    const addedDateTimeObj = new Date(
      2025, Math.floor(Math.random() * 8), Math.floor(Math.random() * 28) + 1,
      Math.floor(Math.random() * 24), Math.floor(Math.random() * 60)
    );

    const repaymentDateTimeObj = collectedThisMonth > 0 ? new Date(
      2025, Math.floor(Math.random() * 8), Math.floor(Math.random() * 28) + 1,
      Math.floor(Math.random() * 24), Math.floor(Math.random() * 60)
    ) : null;

    customers.push({
      id: i,
      name,
      mobile: "9" + Math.floor(100000000 + Math.random() * 900000000),
      loanAmount,
      status,
      addedBy,
      addedDateTimeObj,
      addedDateTime: addedDateTimeObj.toLocaleString(),
      repaymentDateTime: repaymentDateTimeObj ? repaymentDateTimeObj.toLocaleString() : ""
    });
  }
  return customers;
};

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });

  useEffect(() => {
    const simulatedCustomers = generateRandomCustomers();
    setCustomers(simulatedCustomers);
  }, []);

  // Filter by name or mobile
  let filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.mobile.includes(search)
  );

  // Sorting function
  if (sortConfig.key) {
    filteredCustomers.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (sortConfig.key === "addedDateTimeObj") {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Action handlers
  const handleEdit = (customer) => {
    console.log("Edit customer:", customer);
  };
  const handleDelete = (customer) => {
    window.confirm("Delete customer:", customer)
    console.log("Delete customer:", customer);
    setCustomers(prev => prev.filter(c => c.id !== customer.id));
  };
  const handleSendMessage = (customer) => {
    console.log(`Send message to ${customer.mobile}`);
    alert(`Message sent to ${customer.mobile}`);
  };

  return (
    <div className="p-6 bg-[#fdfaf3] min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Customer List (Simulated)</h2>

      {/* Single Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name or mobile..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full md:w-1/2 border p-2 rounded"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-xl shadow">
          <thead>
            <tr className="bg-[#ffeda8] cursor-pointer">
              <th className="p-2 border" onClick={() => requestSort("id")}>
                ID {sortConfig.key === "id" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
              </th>
              <th className="p-2 border" onClick={() => requestSort("name")}>
                Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
              </th>
              <th className="p-2 border" onClick={() => requestSort("mobile")}>
                Mobile {sortConfig.key === "mobile" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
              </th>
              <th className="p-2 border" onClick={() => requestSort("loanAmount")}>
                Loan Amount {sortConfig.key === "loanAmount" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
              </th>
              <th className="p-2 border" onClick={() => requestSort("status")}>
                Status {sortConfig.key === "status" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
              </th>
              <th className="p-2 border">Added By</th>
              <th className="p-2 border" onClick={() => requestSort("addedDateTimeObj")}>
                Added Date & Time {sortConfig.key === "addedDateTimeObj" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
              </th>
              <th className="p-2 border">Repayment Date & Time</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50 border-b">
                <td className="p-2 border">{c.id}</td>
                <td className="p-2 border">{c.name}</td>
                <td className="p-2 border">{c.mobile}</td>
                <td className="p-2 border">₹{c.loanAmount.toLocaleString()}</td>
                <td className={`p-2 border ${
                  c.status === "Active" ? "text-green-600" :
                  c.status === "Default" ? "text-red-600" :
                  "text-blue-600"
                }`}>{c.status}</td>
                <td className="p-2 border">{c.addedBy}</td>
                <td className="p-2 border">{c.addedDateTime}</td>
                <td className="p-2 border">{c.repaymentDateTime || "-"}</td>
                <td className="p-2 border flex gap-2">
                  <button
                    className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    onClick={() => handleEdit(c)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    onClick={() => handleDelete(c)}
                  >
                    Delete
                  </button>
                  <button
                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                    onClick={() => handleSendMessage(c)}
                  >
                    Message
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerList;
