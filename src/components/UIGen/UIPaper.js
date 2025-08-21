import React from 'react';
import { Paper } from '@mui/material';

const UIPaper = ({
  children,
  elevation = 3,
  backgroundColor = '#ffffff',
  position = 'relative',
  width,
  height,
  style = {},
  ...props
}) => {
  return (
    <Paper
      elevation={elevation}
      sx={{
        position,
        width,
        height,
        bgcolor: backgroundColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
        ...props.sx
      }}
    >
      {children}
    </Paper>
  );
};

export default UIPaper;
