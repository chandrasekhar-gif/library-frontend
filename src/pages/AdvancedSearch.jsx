import { useState } from "react";
import { toast } from "react-toastify";
import "./AdvancedSearch.css";

function AdvancedSearch() {
  const [searchParams, setSearchParams] = useState({
    title: "",
    borrower: "",
    status: "",
    category: "",
    startDate: "",
    endDate: "",
    overdue: false
  });
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      // Build query string
      const params = new URLSearchParams();
      if (searchParams.title) params.append("title", searchParams.title);
      if (searchParams.borrower) params.append("borrower", searchParams.borrower);
      if (searchParams.status) params.append("status", searchParams.status);
      if (searchParams.category) params.append("category", searchParams.category);
      if (searchParams.overdue) params.append("overdue", "true");
      
      const response = await fetch(`https://libaray-backend.onrender.com/advanced-search?${params.toString()}`);
      const data = await response.json();
      
      setResults(data);
      setSearched(true);
      setLoading(false);
      
      if (data.length === 0) {
        toast.info("No books found matching your criteria");
      } else {
        toast.success(`Found ${data.length} book(s)`);
      }
    } catch (err) {
      toast.error("Search failed. Make sure server is running.");
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSearchParams({
      title: "",
      borrower: "",
      status: "",
      category: "",
      startDate: "",
      endDate: "",
      overdue: false
    });
    setResults([]);
    setSearched(false);
  };

  const toggleReturn = async (book) => {
    try {
      await fetch("https://libaray-backend.onrender.com/update/return", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          id: book._id,
          isReturned: !book.isReturned 
        })
      });
      toast.success("Book status updated!");
      handleSearch({ preventDefault: () => {} });
    } catch (err) {
      toast.error("Failed to update book");
    }
  };

  return (
    <div className="advanced-search-container">
      <h1>🔍 Advanced Search</h1>
      
      {/* Search Form */}
      <div className="search-form-card">
        <form onSubmit={handleSearch}>
          <div className="form-grid">
            <div className="form-group">
              <label>Book Title</label>
              <input
                type="text"
                name="title"
                value={searchParams.title}
                onChange={handleChange}
                className="form-control"
                placeholder="Search by title..."
              />
            </div>

            <div className="form-group">
              <label>Borrower Name</label>
              <input
                type="text"
                name="borrower"
                value={searchParams.borrower}
                onChange={handleChange}
                className="form-control"
                placeholder="Search by borrower..."
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={searchParams.status}
                onChange={handleChange}
                className="form-control"
              >
                <option value="">All Status</option>
                <option value="returned">Returned</option>
                <option value="not-returned">Not Returned</option>
              </select>
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={searchParams.category}
                onChange={handleChange}
                className="form-control"
              >
                <option value="">All Categories</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science">Science</option>
                <option value="Technology">Technology</option>
                <option value="History">History</option>
                <option value="Biography">Biography</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  name="overdue"
                  checked={searchParams.overdue}
                  onChange={handleChange}
                  style={{ marginRight: "8px" }}
                />
                Show only overdue books
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "🔍 Searching..." : "🔍 Search"}
            </button>
            <button type="button" onClick={handleReset} className="btn btn-danger">
              🔄 Reset
            </button>
          </div>
        </form>
      </div>

      {/* Search Results */}
      {searched && (
        <div className="search-results">
          <div className="results-header">
            <h2>Search Results</h2>
            <span className="results-count">
              Found: <strong>{results.length}</strong> book(s)
            </span>
          </div>

          {results.length === 0 ? (
            <div className="no-results">
              <p>📭 No books found matching your criteria</p>
              <p className="suggestion">Try adjusting your search filters</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Book Title</th>
                    <th>Borrower</th>
                    <th>Category</th>
                    <th>Borrow Date</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((book) => (
                    <tr key={book._id} className={book.isReturned ? "" : "not-returned"}>
                      <td><strong>{book.bookTitle}</strong></td>
                      <td>{book.borrowerName}</td>
                      <td>{book.category || "Other"}</td>
                      <td>{new Date(book.borrowDate).toLocaleDateString()}</td>
                      <td>{new Date(book.dueDate).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge ${book.isReturned ? "badge-success" : "badge-danger"}`}>
                          {book.isReturned ? "✅ Returned" : "❌ Not Returned"}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => toggleReturn(book)}
                          className="btn btn-info"
                          style={{ padding: "5px 10px", fontSize: "12px" }}
                        >
                          Toggle Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AdvancedSearch;