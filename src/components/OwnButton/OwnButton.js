import React from 'react';

const OwnButton = ({ 
  backgroundColor = '#1976d2',
  color = '#ffffff',
  text, 
  padding = '8px 16px',
  borderRadius = '4px',
  width = 'auto',
  height = '36px',
  onClick,
  disabled = false,
  fontSize = '14px',
  
  border = 'none',
  cursor = 'pointer',
  type = 'button',
  marginRight = '0',
  fontWeight = 700,
}) => {
  const buttonStyle = {
    fontWeight,
    marginRight,
    backgroundColor,
    color,
    padding,
    borderRadius,
    width,
    height,
    border,
    cursor: disabled ? 'not-allowed' : cursor,
    fontSize,
    
    opacity: disabled ? 0.7 : 1,
    transition: 'all 0.2s ease-in-out',
  };

  return (
    <button
      type={type}
      style={buttonStyle}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default OwnButton;
