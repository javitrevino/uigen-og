import React from 'react';
import { Box } from '@mui/material';

const Wireframe = ({
  children,
  padding = 4,
  backgroundColor = '#f5f5f5',
  borderRadius = 2,
  height = '80vh',
  width = '90vw',
  ...props
}) => {
  return (
    <Box
      sx={{
        p: padding,
        bgcolor: backgroundColor,
        borderRadius,
        height,
        width,
        ...props.sx
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default Wireframe;
