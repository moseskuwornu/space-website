import React from 'react';
import Button from '../components/Button';

const ScreenLegendary: React.FC = () => {
    return (
        <div className="screen-legendary">
            <h1>Legendary Level</h1>
            <p>Welcome to the Legendary level of space exploration! Here, you will discover the most fascinating aspects of the universe.</p>
            <Button label="Explore Galaxies" onClick={() => alert('Exploring Galaxies...')} />
            <Button label="Learn about Black Holes" onClick={() => alert('Learning about Black Holes...')} />
            <Button label="View Legendary Stars" onClick={() => alert('Viewing Legendary Stars...')} />
        </div>
    );
};

export default ScreenLegendary;