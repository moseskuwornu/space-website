import React from 'react';
import Button from '../components/Button';

const ScreenMythic: React.FC = () => {
    return (
        <div className="mythic-screen">
            <h1>Mythic Level: Explore the Depths of Space</h1>
            <p>
                Welcome to the Mythic level! Here, you will uncover the mysteries of the universe,
                from black holes to the birth of stars. Prepare for an adventure that transcends
                the ordinary.
            </p>
            <div className="mythic-buttons">
                <Button label="Discover Black Holes" onClick={() => alert('Exploring Black Holes!')} />
                <Button label="Learn About Supernovae" onClick={() => alert('Learning About Supernovae!')} />
                <Button label="Explore Galaxies" onClick={() => alert('Exploring Galaxies!')} />
            </div>
        </div>
    );
};

export default ScreenMythic;