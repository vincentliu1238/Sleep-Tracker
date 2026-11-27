import React from 'react';
import './Button.css';

const Button = ({ handleClick, text }) => {
    
    return (
        <button className="Button" onClick={handleClick}>
            {text}
        </button>
    );
};

export default Button;
