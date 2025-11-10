import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";           // ✅ Added this import
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Reports from "./Reports";     // ✅ Reports import

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />             {/* ✅ Home route */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />   {/* ✅ Reports route */}
      </Routes>
    </Router>
  );
}

export default App;   // ✅ Default export required
