import React from 'react';
import Button from './Button';

const ScreenGrandMaster: React.FC = () => {
    return (
        <div className="grand-master-screen">
            <h1>Grand Master Level</h1>
            <p>Welcome to the Grand Master level of space exploration! Here, you will find the most advanced information and features.</p>
            <div className="button-container">
                <Button label="Explore the Universe" onClick={() => alert('Exploring the Universe!')} />
                <Button label="Advanced Space Theories" onClick={() => alert('Diving into Advanced Theories!')} />
                <Button label="Join the Grand Master Community" onClick={() => alert('Joining the Community!')} />
            </div>
            <div className="info-section">
                <h2>Did You Know?</h2>
                <p>The universe is approximately 13.8 billion years old and is constantly expanding!</p>
            </div>
        </div>
    );
};

export default ScreenGrandMaster;