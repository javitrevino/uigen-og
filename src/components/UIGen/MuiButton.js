import React from 'react';

const MuiButton = ({
  variant = 'contained',
  color = '#000000',
  backgroundColor = '#ffffff',
  text = 'Button',
  size = 'medium',
  disabled = false,
  onClick,
  fullWidth = false,
  startIcon,
  endIcon,
  style = {},
}) => {
  const baseStyles = {
    fontFamily: 'inherit',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.7 : 1,
    transition: 'all 0.2s ease-in-out',
    border: variant === 'outlined' ? `1px solid ${color}` : 'none',
    backgroundColor: variant === 'contained' ? backgroundColor : 'transparent',
    color: variant === 'contained' ? color : backgroundColor,
    padding: size === 'small' ? '6px 16px' : size === 'large' ? '12px 24px' : '8px 20px',
    fontSize: size === 'small' ? '0.875rem' : size === 'large' ? '1.125rem' : '1rem',
    borderRadius: '4px',
    width: fullWidth ? '100%' : 'auto',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    ...style
  };

  return (
    <button
      style={baseStyles}
      onClick={onClick}
      disabled={disabled}
    >
      {startIcon && <span>{startIcon}</span>}
      {text}
      {endIcon && <span>{endIcon}</span>}
    </button>
  );
};

export default MuiButton;
