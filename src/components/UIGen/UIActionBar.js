import React from 'react';
import { Paper } from '@mui/material';

const UIActionBar = ({
  children,
  backgroundColor = '#1a1a1a',
  padding = 2,
  position = 'fixed',
  bottom = 0,
  style = {},
  ...props
}) => {
  return (
    <Paper
      elevation={4}
      sx={{
        p: padding,
        bgcolor: backgroundColor,
        position,
        bottom,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
        ...style,
        ...props.sx
      }}
    >
      {children}
    </Paper>
  );
};

export default UIActionBar;
