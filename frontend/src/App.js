import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ItemList from "./pages/ItemList";
import AddItem from "./pages/AddItem";
import EditItem from "./pages/EditItem";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1 className="navbar-brand">📦 Item Manager</h1>
          <div className="nav-links">
            <Link to="/">All Items</Link>
            <Link to="/add">Add Item</Link>
          </div>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<ItemList />} />
            <Route path="/add" element={<AddItem />} />
            <Route path="/edit/:id" element={<EditItem />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
