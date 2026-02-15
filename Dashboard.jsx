import React from "react";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

function Dashboard({ history }) {
  const spamCount = history.filter((item) => item.result === "spam").length;
  const notSpamCount = history.filter(
    (item) => item.result === "notspam",
  ).length;

  const data = [
    { name: "Spam", value: spamCount },
    { name: "Not Spam", value: notSpamCount },
  ];

  const COLORS = ["#FF4C4C", "#4CAF50"];

  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>

      {/* Stats Boxes */}
      <div className="stats">
        <div className="stat-box">Spam Emails: {spamCount}</div>
        <div className="stat-box">Not Spam Emails: {notSpamCount}</div>
        <div className="stat-box">Total Emails: {history.length}</div>
      </div>

      {/* Pie Chart */}
      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default Dashboard;
