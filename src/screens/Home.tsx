import React from 'react';
import { Link } from 'react-router-dom';
import './styles/main.css';

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <h1>Welcome to the Space Exploration Website</h1>
            <p>Discover the wonders of the universe through our various levels of exploration.</p>
            <div className="button-container">
                <Link to="/legendary">
                    <button className="explore-button">Explore Legendary</button>
                </Link>
                <Link to="/mythic">
                    <button className="explore-button">Explore Mythic</button>
                </Link>
                <Link to="/expert">
                    <button className="explore-button">Explore Expert</button>
                </Link>
                <Link to="/grandmaster">
                    <button className="explore-button">Explore Grand Master</button>
                </Link>
            </div>
        </div>
    );
};

export default Home;