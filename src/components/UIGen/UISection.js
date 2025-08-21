import React from 'react';
import { Box } from '@mui/material';

const Section = ({
  children,
  display = 'flex',
  justifyContent = 'flex-end',
  gap = 2,
  marginBottom = 4,
  ...props
}) => {
  return (
    <Box
      sx={{
        display,
        justifyContent,
        gap,
        mb: marginBottom,
        ...props.sx
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default Section;
