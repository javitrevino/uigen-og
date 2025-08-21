import React from 'react';
import { Box } from '@mui/material';

const UIContainer = ({
  children,
  height,
  width,
  display = 'flex',
  flexDirection = 'column',
  backgroundColor = '#f1f1f1',
  position = 'relative',
  style = {},
  ...props
}) => {
  return (
    <Box
      sx={{
        height,
        width,
        display,
        flexDirection,
        bgcolor: backgroundColor,
        position,
        ...style,
        ...props.sx
      }}
    >
      {children}
    </Box>
  );
};

export default UIContainer;
