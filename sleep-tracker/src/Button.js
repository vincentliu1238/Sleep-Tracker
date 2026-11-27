import React from 'react';
import './Button.css';

const Button = () => {
    const handleClick = () => {
        const sleepHours = prompt('Enter the number of hours you slept:');
        console.log(`You slept ${sleepHours} hours.`);
    };

    return (
        <><button className="Button" onClick={handleClick}>Log Sleep</button></>
    );
};

export default Button;
