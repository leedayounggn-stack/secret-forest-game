import React from 'react';

const Choice = ({ choice, onClick, disabled = false }) => {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick(choice.id);
    }
  };

  return (
    <button
      className="choice-button"
      onClick={handleClick}
      disabled={disabled}
      aria-label={choice.text}
    >
      {choice.text}
    </button>
  );
};

export default Choice;
