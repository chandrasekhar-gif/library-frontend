import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "./EditBook.css";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    bookTitle: "",
    borrowerName: "",
    category: "Other",
    notes: "",
    dueDate: ""
  });

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const response = await fetch(`https://libaray-backend.onrender.com/book/${id}`);
      const book = await response.json();
      
      setFormData({
        bookTitle: book.bookTitle,
        borrowerName: book.borrowerName,
        category: book.category || "Other",
        notes: book.notes || "",
        dueDate: book.dueDate ? new Date(book.dueDate).toISOString().split('T')[0] : ""
      });
      setLoading(false);
    } catch (err) {
      toast.error("Failed to load book details");
      navigate("/books");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.bookTitle.trim() || !formData.borrowerName.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const response = await fetch("https://libaray-backend.onrender.com/update/book", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: id,
          ...formData
        })
      });

      if (response.ok) {
        toast.success("Book updated successfully!");
        navigate("/books");
      } else {
        const data = await response.json();
        toast.error(data.error || "Failed to update book");
      }
    } catch (err) {
      toast.error("Network error");
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading book details...</p>
      </div>
    );
  }

  return (
    <div className="edit-book-container">
      <div className="form-card">
        <h2>✏️ Edit Book</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Book Title *</label>
            <input
              type="text"
              name="bookTitle"
              value={formData.bookTitle}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Borrower Name *</label>
            <input
              type="text"
              name="borrowerName"
              value={formData.borrowerName}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-control"
              >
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
              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="form-control"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="form-control"
              rows="3"
              placeholder="Any additional notes..."
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              💾 Save Changes
            </button>
            <button 
              type="button" 
              onClick={() => navigate("/books")} 
              className="btn btn-danger"
            >
              ❌ Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditBook;