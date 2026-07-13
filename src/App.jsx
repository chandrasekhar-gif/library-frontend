import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";
import Stats from "./pages/Stats";
import AdvancedSearch from "./pages/AdvancedSearch";
import Export from "./pages/Export";

// Styles
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            {/* Home Page */}
            <Route path="/" element={<Home />} />
            
            {/* Books Management */}
            <Route path="/books" element={<Books />} />
            
            {/* Add New Book */}
            <Route path="/add-book" element={<AddBook />} />
            
            {/* Edit Book (with dynamic ID) */}
            <Route path="/edit-book/:id" element={<EditBook />} />
            
            {/* Statistics Dashboard */}
            <Route path="/stats" element={<Stats />} />
            
            {/* Advanced Search */}
            <Route path="/advanced-search" element={<AdvancedSearch />} />
            
            {/* Export Data */}
            <Route path="/export" element={<Export />} />
            
            {/* 404 Page - Catch all unknown routes */}
            <Route path="*" element={
              <div className="not-found">
                <h1>404</h1>
                <h2>Page Not Found</h2>
                <p>The page you're looking for doesn't exist.</p>
                <a href="/" className="btn btn-primary">Go to Home</a>
              </div>
            } />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Toast Notifications Container */}
        <ToastContainer 
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick={true}
          rtl={false}
          pauseOnFocusLoss={false}
          draggable={true}
          pauseOnHover={true}
          theme="colored"
          limit={3}
        />
      </div>
    </Router>
  );
}

export default App;