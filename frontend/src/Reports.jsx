import { useEffect, useState } from "react";
import API from "./api";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Fetch transactions
  useEffect(() => {
    API.get("/transactions")
      .then((res) => {
        console.log("Fetched transactions:", res.data);
        setTransactions(res.data);
        setFiltered(res.data);
      })
      .catch((err) => console.error("Error fetching reports:", err));
  }, []);

  // Filter data by date
  const handleFilter = () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end dates.");
      return;
    }

    const filteredData = transactions.filter((t) => {
      const date = new Date(t.date);
      return date >= new Date(startDate) && date <= new Date(endDate);
    });
    setFiltered(filteredData);
  };

  // Calculate totals
  const income = filtered
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const expense = filtered
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = income - expense;

  // Group expenses by category
  const grouped = filtered
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

  const chartData = {
    labels: Object.keys(grouped),
    datasets: [
      {
        data: Object.values(grouped),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#66BB6A",
          "#EC407A",
        ],
      },
    ],
  };

  const chartOptions = {
    plugins: {
      title: {
        display: true,
        text: "Expense Breakdown by Category",
        font: { size: 18 },
      },
      legend: { position: "bottom" },
    },
  };

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow-sm border-0 rounded-4 bg-light">
        <h3 className="text-center mb-4 text-primary fw-bold">
          Financial Summary
        </h3>

        {/* ===== Date Filter Section ===== */}
        <div className="d-flex justify-content-center mb-4 gap-3 flex-wrap">
          <input
            type="date"
            className="form-control"
            style={{ maxWidth: "200px" }}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <input
            type="date"
            className="form-control"
            style={{ maxWidth: "200px" }}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleFilter}>
            Filter
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setFiltered(transactions);
              setStartDate("");
              setEndDate("");
            }}
          >
            Reset
          </button>
        </div>

        {/* ===== Summary Cards ===== */}
        <div className="row text-center mb-4">
          <div className="col-md-4">
            <div className="p-3 bg-success text-white rounded-4 shadow-sm">
              <h5>Total Income</h5>
              <h4>₹{income.toLocaleString()}</h4>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-3 bg-danger text-white rounded-4 shadow-sm">
              <h5>Total Expense</h5>
              <h4>₹{expense.toLocaleString()}</h4>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-3 bg-primary text-white rounded-4 shadow-sm">
              <h5>Balance</h5>
              <h4>₹{balance.toLocaleString()}</h4>
            </div>
          </div>
        </div>

        {/* ===== Chart or Message ===== */}
        {Object.keys(grouped).length > 0 ? (
          <div className="d-flex justify-content-center flex-column align-items-center">
            <div style={{ maxWidth: "400px", width: "100%" }}>
              <Pie data={chartData} options={chartOptions} />
            </div>
            {startDate && endDate && (
              <p className="text-muted mt-3">
                Showing data from <b>{startDate}</b> to <b>{endDate}</b>
              </p>
            )}
          </div>
        ) : (
          <p className="text-muted text-center mt-4">
            No expense data available for the selected range.
          </p>
        )}
      </div>
    </div>
  );
}
