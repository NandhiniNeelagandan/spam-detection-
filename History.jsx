import React, { useState } from "react";

function History({ history, clearHistory }) {
  const [filterResult, setFilterResult] = useState("all"); // all, spam, notspam
  const [filterMonth, setFilterMonth] = useState("all"); // all, Jan, Feb, etc.

  // Month options for filter
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Filtered & sorted history
  const filteredHistory = [...history]
    .filter((item) => {
      // Filter by result
      if (filterResult === "all") return true;
      return item.result === filterResult;
    })
    .filter((item) => {
      // Filter by month
      if (filterMonth === "all") return true;
      const itemMonth = new Date(item.date).toLocaleString("en-US", {
        month: "short",
      });
      return itemMonth === filterMonth;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB - dateA; // latest first
    });

  return (
    <div className="history-container">
      {/* Clear button */}
      <button className="clear-history-btn" onClick={clearHistory}>
        Clear
      </button>

      {/* Filters */}
      <div
        style={{
          marginBottom: "15px",
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        {/* Result Filter */}
        <select
          value={filterResult}
          onChange={(e) => setFilterResult(e.target.value)}
        >
          <option value="all">All Emails</option>
          <option value="spam">Spam</option>
          <option value="notspam">Not Spam</option>
        </select>

        {/* Month Filter */}
        <select
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value)}
        >
          <option value="all">All Months</option>
          {months.map((month) => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </select>
      </div>

      {/* History Table */}
      <table className="history-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Result</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredHistory.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: "center", padding: "15px" }}>
                No emails found.
              </td>
            </tr>
          ) : (
            filteredHistory.map((item, index) => (
              <tr key={index}>
                <td>{item.email}</td>
                <td className={item.result}>{item.result}</td>
                <td>{item.date}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default History;
