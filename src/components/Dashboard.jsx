import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from "recharts";

// Demo data generators
const generateCustomers = () => {
  const names = [
    "Ravi","Neha","Amit","Priya","Rahul","Ananya","Karan","Pooja","Aakash","Ritu",
    "Saurabh","Divya","Vikram","Shreya","Manish","Alok","Nisha","Deepak","Reena","Ayesha",
    "Rohan","Simran","Aditya","Tanya","Kavita","Siddharth","Pallavi","Vishal","Meena",
    "Arjun","Sneha","Mohit","Isha","Ankit","Rashmi","Varun","Nikita","Jay","Riya",
    "Kunal","Neelam","Anish","Seema","Pratik","Rupal","Sahil","Tanvi","Arnav","Rekha","Harsh"
  ];

  return names.map((name, idx) => ({
    id: idx + 1,
    name,
    email: `${name.toLowerCase()}@example.com`,
    loanAmount: Math.floor(Math.random() * 100000) + 10000,
    status: ["Active", "Default", "New"][Math.floor(Math.random() * 3)],
    addedMonth: ["Aug", "Jul", "Jun", "May"][Math.floor(Math.random() * 4)],
    collectedThisMonth: Math.floor(Math.random() * 50000),
    addedDateTime: new Date(
      2025, 7, Math.floor(Math.random() * 28) + 1,
      Math.floor(Math.random() * 24),
      Math.floor(Math.random() * 60)
    ).toLocaleString(),
    repaymentDateTime: new Date(
      2025, 7, Math.floor(Math.random() * 28) + 1,
      Math.floor(Math.random() * 24),
      Math.floor(Math.random() * 60)
    ).toLocaleString(),
  }));
};

const Dashboard = () => {
  const [activeFeature, setActiveFeature] = useState("Total Active Customers");
  const customers = generateCustomers();

  const getActiveCustomers = () => customers.filter(c => c.status === "Active");
  const getTop5Borrowers = () => [...customers].sort((a,b) => b.loanAmount - a.loanAmount).slice(0,5);
  const getNewCustomers = () => customers.filter(c => c.status === "New");
  const getDefaultCustomers = () => customers.filter(c => c.status === "Default");
  const loanDistributedThisMonth = () => customers.filter(c => c.addedMonth === "Aug");
  const collectionThisMonth = () => customers.filter(c => c.collectedThisMonth > 0);

  const features = [
    "Total Active Customers",
    "Active Loan Amount",
    "Top 5 Borrowers",
    "New Customers Added This Month",
    "Default Customer List",
    "Loan Distributed This Month",
    "Collection of This Month",
    "Actionable Alerts"
  ];

  // Chart data
  const loanDistributionData = [
    { month: "May", loans: 300000 },
    { month: "Jun", loans: 450000 },
    { month: "Jul", loans: 500000 },
    { month: "Aug", loans: 600000 },
  ];

  const collectionTrendData = [
    { month: "May", collected: 200000 },
    { month: "Jun", collected: 300000 },
    { month: "Jul", collected: 350000 },
    { month: "Aug", collected: 400000 },
  ];

  const statusData = [
    { name: "Active", value: getActiveCustomers().length },
    { name: "Default", value: getDefaultCustomers().length },
    { name: "New", value: getNewCustomers().length },
  ];

  const COLORS = ["#003631", "#ff6b6b", "#ffd97d"];

  return (
    <div className="min-h-screen p-6 bg-[#fdfaf3] text-[#003631]">
      <h1 className="text-3xl font-bold mb-4">Lending Dashboard</h1>

      {/* Charts */}
      <div className="flex flex-wrap gap-6 mb-6">
        {/* Loan Distribution */}
        <div className="bg-white p-4 rounded-xl shadow w-full md:w-1/3">
          <h3 className="font-semibold mb-2">Loan Distribution (Monthly)</h3>
          <BarChart width={250} height={200} data={loanDistributionData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="loans" fill="#003631" />
          </BarChart>
        </div>

        {/* Collection Trend */}
        <div className="bg-white p-4 rounded-xl shadow w-full md:w-1/3">
          <h3 className="font-semibold mb-2">Collection Trend</h3>
          <BarChart width={250} height={200} data={collectionTrendData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="collected" fill="#ffeda8" />
          </BarChart>
        </div>

        {/* Customer Status Pie */}
        <div className="bg-white p-4 rounded-xl shadow w-full md:w-1/3">
          <h3 className="font-semibold mb-2">Customer Status</h3>
          <PieChart width={250} height={200}>
            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={70}
              fill="#8884d8"
              label
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </div>
      </div>

      {/* Feature Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        {features.map(f => (
          <button
            key={f}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              activeFeature === f
                ? "bg-[#003631] text-[#ffeda8]"
                : "bg-[#ffeda8] text-[#003631] hover:bg-[#ffeeb3]"
            }`}
            onClick={() => setActiveFeature(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Display Section */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">{activeFeature}</h2>

        {/* You can reuse the tables from previous dashboard code here */}
        {/* Total Active Customers */}
        {activeFeature === "Total Active Customers" && (
          <p className="text-lg">{getActiveCustomers().length} Active Customers</p>
        )}

        {/* Active Loan Amount */}
        {activeFeature === "Active Loan Amount" && (
          <p className="text-lg font-bold">
            ₹{getActiveCustomers().reduce((sum,c)=>sum+c.loanAmount,0).toLocaleString()}
          </p>
        )}

        {/* Top 5 Borrowers */}
        {activeFeature === "Top 5 Borrowers" && (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#ffeda8]">
                <th className="p-2">Name</th>
                <th className="p-2">Loan Amount</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {getTop5Borrowers().map(c => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{c.name}</td>
                  <td className="p-2">₹{c.loanAmount.toLocaleString()}</td>
                  <td className={`p-2 ${c.status === "Active"?"text-green-600":c.status==="Default"?"text-red-600":"text-blue-600"}`}>{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Other sections (New Customers, Default, Loan Distributed, Collection, Alerts) */}
        {/* Use the same tables as previous full dashboard code */}
         {activeFeature === "New Customers Added This Month" && (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#ffeda8]">
                <th className="p-2">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Loan Amount</th>
                <th className="p-2">Date & Time Added</th>
              </tr>
            </thead>
            <tbody>
              {getNewCustomers().map(c => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{c.name}</td>
                  <td className="p-2">{c.email}</td>
                  <td className="p-2">₹{c.loanAmount.toLocaleString()}</td>
                  <td className="p-2">{c.addedDateTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Default Customer List */}
        {activeFeature === "Default Customer List" && (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#ffeda8]">
                <th className="p-2">Name</th>
                <th className="p-2">Loan Amount</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {getDefaultCustomers().map(c => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{c.name}</td>
                  <td className="p-2">₹{c.loanAmount.toLocaleString()}</td>
                  <td className="p-2 text-red-600">{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Loan Distributed This Month */}
        {activeFeature === "Loan Distributed This Month" && (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#ffeda8]">
                <th className="p-2">Name</th>
                <th className="p-2">Loan Amount</th>
                <th className="p-2">Month Added</th>
                <th className="p-2">Date & Time Added</th>
              </tr>
            </thead>
            <tbody>
              {loanDistributedThisMonth().map(c => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{c.name}</td>
                  <td className="p-2">₹{c.loanAmount.toLocaleString()}</td>
                  <td className="p-2">{c.addedMonth}</td>
                  <td className="p-2">{c.addedDateTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Collection of This Month */}
        {activeFeature === "Collection of This Month" && (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#ffeda8]">
                <th className="p-2">Name</th>
                <th className="p-2">Collected Amount</th>
                <th className="p-2">Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {collectionThisMonth().map((c, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="p-2">{c.name}</td>
                  <td className="p-2">₹{c.collectedThisMonth.toLocaleString()}</td>
                  <td className="p-2">{c.repaymentDateTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Actionable Alerts */}
        {activeFeature === "Actionable Alerts" && (
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>🔴 3 customers defaulted today</li>
            <li>🟡 5 loans pending approval</li>
            <li>🟢 20 repayments collected this week</li>
            <li>⚠️ 2 loans approaching due date</li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
