
import React from 'react';
import { Typography } from '@mui/material';

const Heading = ({ 
  children, 
  size = 'medium',
  color = '#000000',
  marginBottom = 6,
  fontWeight = 600,
  ...props 
}) => {
  const variantMap = {
    large: 'h2',
    medium: 'h3',
    small: 'h5'
  };

  return (
    <Typography
      variant={variantMap[size]}
      sx={{
        color,
        fontWeight,
        mb: marginBottom,
        ...props.sx
      }}
      {...props}
    >
      {children}
    </Typography>
  );
};

export default Heading;
