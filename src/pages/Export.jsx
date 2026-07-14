import { useState } from "react";
import { toast } from "react-toastify";
import "./Export.css";

function Export() {
  const [exporting, setExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState("json");

  const handleExport = async () => {
    try {
      setExporting(true);
      
      const response = await fetch("https://libaray-backend.onrender.com/export");
      const data = await response.json();
      
      if (exportFormat === "json") {
        // Export as JSON
        const jsonString = JSON.stringify(data.data, null, 2);
        const blob = new Blob([jsonString], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `library-books-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
      } else if (exportFormat === "csv") {
        // Export as CSV
        const csvContent = convertToCSV(data.data);
        const blob = new Blob([csvContent], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `library-books-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(url);
      }
      
      toast.success(`Data exported successfully as ${exportFormat.toUpperCase()}!`);
      setExporting(false);
    } catch (err) {
      toast.error("Failed to export data. Make sure server is running.");
      setExporting(false);
    }
  };

  const convertToCSV = (data) => {
    if (data.length === 0) return "";
    
    const headers = Object.keys(data[0]).join(",");
    const rows = data.map(book => {
      return Object.values(book).map(value => {
        // Handle strings with commas
        if (typeof value === "string" && value.includes(",")) {
          return `"${value}"`;
        }
        return value;
      }).join(",");
    });
    
    return [headers, ...rows].join("\n");
  };

  const handlePrint = async () => {
    try {
      const response = await fetch("https://libaray-backend.onrender.com/all/books");
      const books = await response.json();
      
      const printWindow = window.open("", "_blank");
      printWindow.document.write(`
        <html>
          <head>
            <title>Library Books Report</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1 { color: #667eea; text-align: center; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
              th { background: #667eea; color: white; }
              .header { text-align: center; margin-bottom: 30px; }
              .date { color: #666; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>📚 Library Books Report</h1>
              <p class="date">Generated on: ${new Date().toLocaleString()}</p>
              <p>Total Books: ${books.length}</p>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Borrower Name</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Borrow Date</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                ${books.map(book => `
                  <tr>
                    <td>${book.bookTitle}</td>
                    <td>${book.borrowerName}</td>
                    <td>${book.category || "N/A"}</td>
                    <td>${book.isReturned ? "Returned" : "Not Returned"}</td>
                    <td>${new Date(book.borrowDate).toLocaleDateString()}</td>
                    <td>${new Date(book.dueDate).toLocaleDateString()}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
      
      toast.success("Print view opened!");
    } catch (err) {
      toast.error("Failed to load data for printing");
    }
  };

  return (
    <div className="export-container">
      <h1>📥 Export Library Data</h1>
      
      <div className="export-grid">
        <div className="export-card">
          <div className="export-icon">📄</div>
          <h3>Export as JSON</h3>
          <p>Download complete library data in JSON format. Perfect for data backup and analysis.</p>
          <button 
            onClick={() => {
              setExportFormat("json");
              handleExport();
            }}
            className="btn btn-primary"
            disabled={exporting}
          >
            {exporting && exportFormat === "json" ? "Exporting..." : "📥 Export JSON"}
          </button>
        </div>

        <div className="export-card">
          <div className="export-icon">📊</div>
          <h3>Export as CSV</h3>
          <p>Download data in CSV format. Compatible with Excel, Google Sheets, and other spreadsheet software.</p>
          <button 
            onClick={() => {
              setExportFormat("csv");
              handleExport();
            }}
            className="btn btn-success"
            disabled={exporting}
          >
            {exporting && exportFormat === "csv" ? "Exporting..." : "📥 Export CSV"}
          </button>
        </div>

        <div className="export-card">
          <div className="export-icon">🖨️</div>
          <h3>Print Report</h3>
          <p>Generate a printable report of all books in the library. Clean and professional format.</p>
          <button 
            onClick={handlePrint}
            className="btn btn-info"
          >
            🖨️ Print Report
          </button>
        </div>
      </div>

      <div className="export-info">
        <h3>ℹ️ Export Information</h3>
        <ul>
          <li><strong>JSON Format:</strong> Best for data backup and API integration</li>
          <li><strong>CSV Format:</strong> Best for spreadsheet analysis and reporting</li>
          <li><strong>Print Report:</strong> Best for physical documentation and meetings</li>
          <li>All exports include: Book Title, Borrower Name, Category, Status, and Dates</li>
        </ul>
      </div>
    </div>
  );
}

export default Export;