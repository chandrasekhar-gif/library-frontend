import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://libaray-backend.onrender.com/stats")
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        setError("Cannot connect to server. Make sure backend is running on port 8000");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading"><div className="spinner"></div><p>Loading...</p></div>;
  }

  if (error) {
    return (
      <div className="card" style={{ textAlign: "center", padding: "40px" }}>
        <h2 style={{ color: "#f44336" }}>❌ Connection Error</h2>
        <p style={{ marginTop: "10px" }}>{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="btn btn-primary"
          style={{ marginTop: "20px" }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "white",
        padding: "40px",
        borderRadius: "15px",
        textAlign: "center",
        marginBottom: "30px"
      }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>📚 Library Management System</h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "20px" }}>Efficiently track and manage your library books</p>
        <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
          <Link to="/add-book" className="btn btn-success">Add New Book</Link>
          <Link to="/books" className="btn btn-info">View All Books</Link>
        </div>
      </div>

      {stats && (
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "20px",
          marginBottom: "30px"
        }}>
          <div className="card" style={{ textAlign: "center" }}>
            <h3 style={{ color: "#666" }}>Total Books</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#667eea" }}>
              {stats.overview.totalBooks}
            </p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <h3 style={{ color: "#666" }}>Returned</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#4CAF50" }}>
              {stats.overview.returnedBooks}
            </p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <h3 style={{ color: "#666" }}>Not Returned</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#f44336" }}>
              {stats.overview.notReturnedBooks}
            </p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <h3 style={{ color: "#666" }}>Return Rate</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#ff9800" }}>
              {stats.overview.returnRate}%
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;