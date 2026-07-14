import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://libaray-backend.onrender.com/all/books");
      const data = await response.json();
      setBooks(data);
      setLoading(false);
    } catch (err) {
      toast.error("Failed to load books");
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!search.trim()) {
      loadBooks();
      return;
    }
    try {
      setLoading(true);
      const response = await fetch(`https://libaray-backend.onrender.com/search?q=${search}`);
      const data = await response.json();
      setBooks(data);
      setLoading(false);
    } catch (err) {
      toast.error("Search failed");
      setLoading(false);
    }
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
      toast.success(`Book ${!book.isReturned ? 'returned' : 'marked as not returned'}`);
      loadBooks();
    } catch (err) {
      toast.error("Failed to update book");
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    
    try {
      await fetch(`https://libaray-backend.onrender.com/delete/${id}`, {
        method: "DELETE"
      });
      toast.success("Book deleted successfully");
      loadBooks();
    } catch (err) {
      toast.error("Failed to delete book");
    }
  };

  // Filter books
  const filteredBooks = books.filter(book => {
    if (filter === "returned" && !book.isReturned) return false;
    if (filter === "not-returned" && book.isReturned) return false;
    return true;
  });

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>📚 Books</h2>
        <Link to="/add-book" className="btn btn-primary">+ Add New Book</Link>
      </div>

      {/* Search and Filter */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="form-control"
            style={{ flex: 1 }}
          />
          <button onClick={handleSearch} className="btn btn-primary">🔍 Search</button>
          <button onClick={loadBooks} className="btn btn-info">🔄 Refresh</button>
        </div>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          className="form-control"
          style={{ width: "200px" }}
        >
          <option value="all">All Books</option>
          <option value="returned">Returned</option>
          <option value="not-returned">Not Returned</option>
        </select>
      </div>

      {/* Books Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Book Title</th>
              <th>Borrower</th>
              <th>Category</th>
              <th>Borrow Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "30px", color: "#999" }}>
                  No books found
                </td>
              </tr>
            ) : (
              filteredBooks.map((book) => (
                <tr key={book._id}>
                  <td><strong>{book.bookTitle}</strong></td>
                  <td>{book.borrowerName}</td>
                  <td>{book.category || "Other"}</td>
                  <td>{new Date(book.borrowDate).toLocaleDateString()}</td>
                  <td>
                    <button
                      onClick={() => toggleReturn(book)}
                      style={{
                        padding: "5px 15px",
                        borderRadius: "15px",
                        border: "none",
                        cursor: "pointer",
                        background: book.isReturned ? "#e8f5e9" : "#fce4ec",
                        color: book.isReturned ? "#4CAF50" : "#f44336",
                        fontWeight: "bold"
                      }}
                    >
                      {book.isReturned ? "✅ Returned" : "❌ Not Returned"}
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => deleteBook(book._id)}
                      className="btn btn-danger"
                      style={{ padding: "5px 15px", fontSize: "12px" }}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Books;