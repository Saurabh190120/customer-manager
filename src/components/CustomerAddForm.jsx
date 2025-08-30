import React, { useState, useEffect } from "react";
import axios from "axios";

// Simulate logged-in users
const loggedInUsers = ["Ravi Sharma", "Neha Verma", "Amit Singh", "Priya Patel", "Rahul Gupta"];
const getRandomUser = () => loggedInUsers[Math.floor(Math.random() * loggedInUsers.length)];

const CustomerAddForm = ({ onAdded }) => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [amount, setAmount] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [addedBy, setAddedBy] = useState("");

  useEffect(() => {
    // Simulate logged-in user
    setAddedBy(getRandomUser());
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !mobile || !amount || !dateTime) {
      alert("Please fill all fields");
      return;
    }

    const newCustomer = {
      name,
      mobile,
      loanAmount: parseInt(amount),
      addedDateTime: dateTime,
      addedBy, // Automatically filled
      status: "New",
      collectedThisMonth: 0,
      repaymentDateTime: ""
    };

    try {
      await axios.post("http://localhost:5000/customers", newCustomer);
      alert(`Customer added successfully by ${addedBy}!`);
      setName("");
      setMobile("");
      setAmount("");
      setDateTime("");
      if (onAdded) onAdded(); // callback to refresh dashboard
    } catch (err) {
      console.error(err);
      alert("Failed to add customer");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-4">Add New Customer</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Mobile Number</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            value={mobile}
            onChange={e => setMobile(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Loan Amount</label>
          <input
            type="number"
            className="w-full border p-2 rounded"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Date & Time</label>
          <input
            type="datetime-local"
            className="w-full border p-2 rounded"
            value={dateTime}
            onChange={e => setDateTime(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Added By</label>
          <input
            type="text"
            className="w-full border p-2 rounded bg-gray-100"
            value={addedBy}
            readOnly
          />
        </div>

        <button
          type="submit"
          className="bg-[#003631] text-[#ffeda8] px-4 py-2 rounded font-semibold hover:bg-[#00504a]"
        >
          Add Customer
        </button>
      </form>
    </div>
  );
};

export default CustomerAddForm;
