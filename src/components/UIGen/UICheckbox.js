import React from 'react';

const UICheckbox = ({
  checked = false,
  onChange,
  color = 'primary',
  size = 'medium',
  disabled = false,
  label,
  style = {},
}) => {
  const getColorValue = () => {
    const colors = {
      primary: '#1976d2',
      secondary: '#666666',
      success: '#2e7d32',
      error: '#d32f2f',
      black: '#000000',
    };
    return colors[color] || color;
  };

  const getSizeValue = () => {
    const sizes = {
      small: '16px',
      medium: '20px',
      large: '24px',
    };
    return sizes[size] || size;
  };

  const checkboxStyles = {
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    width: getSizeValue(),
    height: getSizeValue(),
    accentColor: getColorValue(),
    ...style,
  };

  const containerStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
  };

  return (
    <div style={containerStyles}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        style={checkboxStyles}
      />
      {label && <span>{label}</span>}
    </div>
  );
};

export default UICheckbox;
