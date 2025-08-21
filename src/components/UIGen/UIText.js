import React from 'react';

const UIText = ({
  children,
  color = 'primary',
  size = 'medium',
  weight = 'normal',
  align = 'left',
  variant = 'body',
  style = {},
}) => {
  const getColorValue = () => {
    const colors = {
      primary: '#000000',
      secondary: '#666666',
      light: '#999999',
      white: '#ffffff',
    };
    return colors[color] || color;
  };

  const getSizeValue = () => {
    const sizes = {
      small: '0.875rem',
      medium: '1rem',
      large: '1.125rem',
    };
    return sizes[size] || size;
  };

  const getWeightValue = () => {
    const weights = {
      light: 300,
      normal: 400,
      medium: 500,
      bold: 700,
    };
    return weights[weight] || weight;
  };

  const getVariantStyles = () => {
    const variants = {
      body: {},
      caption: {
        fontSize: '0.75rem',
        letterSpacing: '0.03em',
      },
      label: {
        fontSize: '0.875rem',
        fontWeight: 500,
      },
    };
    return variants[variant] || {};
  };

  const textStyles = {
    color: getColorValue(),
    fontSize: getSizeValue(),
    fontWeight: getWeightValue(),
    textAlign: align,
    margin: 0,
    ...getVariantStyles(),
    ...style,
  };

  return (
    <p style={textStyles}>
      {children}
    </p>
  );
};

export default UIText;
