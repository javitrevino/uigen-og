import React from 'react';
import { Grid } from '@mui/material';

const UIGrid = ({
  children,
  spacing = 3,
  marginTop = 4,
  itemXs = 12,
  itemMd = 4,
  ...props
}) => {
  return (
    <Grid container spacing={spacing} sx={{ mt: marginTop, ...props.sx }}>
      {React.Children.map(children, (child) => (
        <Grid item xs={itemXs} md={itemMd}>
          {child}
        </Grid>
      ))}
    </Grid>
  );
};

export default UIGrid;
