import React from 'react';
import Button from '../components/Button';

const ScreenExpert: React.FC = () => {
    return (
        <div className="screen-expert">
            <h1>Expert Level: Explore the Universe</h1>
            <p>Welcome to the Expert level! Here, you will dive deeper into the mysteries of space.</p>
            <div className="expert-buttons">
                <Button label="Learn About Black Holes" onClick={() => alert('Black Holes Info')} />
                <Button label="Explore Exoplanets" onClick={() => alert('Exoplanets Info')} />
                <Button label="Understand Dark Matter" onClick={() => alert('Dark Matter Info')} />
            </div>
        </div>
    );
};

export default ScreenExpert;