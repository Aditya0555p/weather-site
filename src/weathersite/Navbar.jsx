import React from 'react'
import { Link } from 'react-router-dom'
import './navbar.css'
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Weather App</h2>
      </div>
       <Link to="/home"><button>Home</button></Link>
        <Link to="/about"><button>About</button></Link> 
        <Link to="/weather"><button>Weather</button></Link>
    </nav>
  );
}

export default Navbar;