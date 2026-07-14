import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddBook() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bookTitle: "",
    borrowerName: "",
    category: "Other"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.bookTitle.trim() || !formData.borrowerName.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const response = await fetch("https://libaray-backend.onrender.com/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast.success("Book added successfully!");
        navigate("/books");
      } else {
        const data = await response.json();
        toast.error(data.error || "Failed to add book");
      }
    } catch (err) {
      toast.error("Network error. Is the server running?");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <div className="card">
        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>➕ Add New Book</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Book Title *</label>
            <input
              type="text"
              className="form-control"
              value={formData.bookTitle}
              onChange={(e) => setFormData({...formData, bookTitle: e.target.value})}
              placeholder="Enter book title"
              required
            />
          </div>

          <div className="form-group">
            <label>Borrower Name *</label>
            <input
              type="text"
              className="form-control"
              value={formData.borrowerName}
              onChange={(e) => setFormData({...formData, borrowerName: e.target.value})}
              placeholder="Enter borrower name"
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              className="form-control"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Science">Science</option>
              <option value="Technology">Technology</option>
              <option value="History">History</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              Add Book
            </button>
            <button 
              type="button" 
              className="btn btn-danger" 
              style={{ flex: 1 }}
              onClick={() => navigate("/books")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBook;