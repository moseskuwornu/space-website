import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Assuming you have a CSS file for styling the Navbar

const Navbar: React.FC = () => {
    return (
        <nav className="navbar">
            <ul className="navbar-list">
                <li className="navbar-item">
                    <Link to="/" className="navbar-link">Home</Link>
                </li>
                <li className="navbar-item">
                    <Link to="/legendary" className="navbar-link">Legendary</Link>
                </li>
                <li className="navbar-item">
                    <Link to="/mythic" className="navbar-link">Mythic</Link>
                </li>
                <li className="navbar-item">
                    <Link to="/expert" className="navbar-link">Expert</Link>
                </li>
                <li className="navbar-item">
                    <Link to="/grandmaster" className="navbar-link">Grand Master</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;