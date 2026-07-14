import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./Stats.css";

function Stats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://libaray-backend.onrender.com/stats");
      const data = await response.json();
      setStats(data);
      setLoading(false);
    } catch (err) {
      toast.error("Failed to load statistics");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading statistics...</p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="error-container">
        <h2>❌ Error Loading Statistics</h2>
        <p>Make sure the backend server is running on port 8000</p>
        <button onClick={fetchStats} className="btn btn-primary">
          🔄 Retry
        </button>
      </div>
    );
  }

  const getReturnRateColor = (rate) => {
    if (rate >= 80) return "#4CAF50";
    if (rate >= 50) return "#ff9800";
    return "#f44336";
  };

  return (
    <div className="stats-container">
      <div className="stats-header">
        <h1>📊 Library Statistics</h1>
        <button onClick={fetchStats} className="btn btn-info">
          🔄 Refresh Data
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button 
          className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          📈 Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === "categories" ? "active" : ""}`}
          onClick={() => setActiveTab("categories")}
        >
          📂 Categories
        </button>
        <button 
          className={`tab-btn ${activeTab === "monthly" ? "active" : ""}`}
          onClick={() => setActiveTab("monthly")}
        >
          📅 Monthly
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="tab-content">
          {/* Main Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card total">
              <div className="stat-icon">📚</div>
              <div className="stat-details">
                <h3>Total Books</h3>
                <p className="stat-value">{stats.overview.totalBooks}</p>
                <span className="stat-label">All time</span>
              </div>
            </div>

            <div className="stat-card returned">
              <div className="stat-icon">✅</div>
              <div className="stat-details">
                <h3>Returned</h3>
                <p className="stat-value">{stats.overview.returnedBooks}</p>
                <span className="stat-label">Successfully returned</span>
              </div>
            </div>

            <div className="stat-card not-returned">
              <div className="stat-icon">❌</div>
              <div className="stat-details">
                <h3>Not Returned</h3>
                <p className="stat-value">{stats.overview.notReturnedBooks}</p>
                <span className="stat-label">Still borrowed</span>
              </div>
            </div>

            <div className="stat-card overdue">
              <div className="stat-icon">⚠️</div>
              <div className="stat-details">
                <h3>Overdue</h3>
                <p className="stat-value">{stats.overview.overdueBooks}</p>
                <span className="stat-label">Past due date</span>
              </div>
            </div>
          </div>

          {/* Return Rate Progress */}
          <div className="return-rate-section">
            <h2>Return Rate</h2>
            <div className="progress-container">
              <div className="progress-info">
                <span className="progress-label">Overall Return Rate</span>
                <span 
                  className="progress-value"
                  style={{ color: getReturnRateColor(stats.overview.returnRate) }}
                >
                  {stats.overview.returnRate}%
                </span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${stats.overview.returnRate}%`,
                    background: getReturnRateColor(stats.overview.returnRate)
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="summary-grid">
            <div className="summary-card">
              <h4>📖 Books Distribution</h4>
              <div className="summary-stats">
                <div className="summary-item">
                  <span>Returned</span>
                  <span className="count" style={{ color: "#4CAF50" }}>
                    {stats.overview.returnedBooks}
                  </span>
                </div>
                <div className="summary-item">
                  <span>Not Returned</span>
                  <span className="count" style={{ color: "#f44336" }}>
                    {stats.overview.notReturnedBooks}
                  </span>
                </div>
                <div className="summary-item">
                  <span>Overdue</span>
                  <span className="count" style={{ color: "#ff9800" }}>
                    {stats.overview.overdueBooks}
                  </span>
                </div>
              </div>
            </div>

            <div className="summary-card">
              <h4>📊 Quick Insights</h4>
              <div className="insights-list">
                <div className="insight-item">
                  <span>📚</span>
                  <p>Total collection: <strong>{stats.overview.totalBooks} books</strong></p>
                </div>
                <div className="insight-item">
                  <span>📈</span>
                  <p>Return rate: <strong>{stats.overview.returnRate}%</strong></p>
                </div>
                <div className="insight-item">
                  <span>⚠️</span>
                  <p>Overdue books: <strong>{stats.overview.overdueBooks}</strong></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === "categories" && (
        <div className="tab-content">
          <h2>Books by Category</h2>
          {stats.categoryStats && stats.categoryStats.length > 0 ? (
            <div className="category-grid">
              {stats.categoryStats.map((cat, index) => (
                <div key={index} className="category-card">
                  <div className="category-header">
                    <h3>{cat._id}</h3>
                    <span className="category-count">{cat.count}</span>
                  </div>
                  <div className="category-bar">
                    <div 
                      className="category-fill"
                      style={{ 
                        width: `${(cat.count / stats.overview.totalBooks) * 100}%`
                      }}
                    ></div>
                  </div>
                  <span className="category-percentage">
                    {Math.round((cat.count / stats.overview.totalBooks) * 100)}% of total
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">No category data available</p>
          )}
        </div>
      )}

      {/* Monthly Tab */}
      {activeTab === "monthly" && (
        <div className="tab-content">
          <h2>Monthly Statistics</h2>
          {stats.monthlyStats && stats.monthlyStats.length > 0 ? (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Year</th>
                    <th>Books Added</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.monthlyStats.map((month, index) => (
                    <tr key={index}>
                      <td>{getMonthName(month._id.month)}</td>
                      <td>{month._id.year}</td>
                      <td>
                        <span className="badge">{month.count}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="no-data">No monthly data available yet</p>
          )}
        </div>
      )}
    </div>
  );
}

// Helper function to get month name
function getMonthName(monthNumber) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  return months[monthNumber - 1];
}

export default Stats;