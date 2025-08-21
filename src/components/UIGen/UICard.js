import React from 'react';
import { Card, CardContent } from '@mui/material';
import { UIHeading } from './index';

const UICard = ({
  title,
  description,
  minHeight = 275,
  action,
  children,
  ...props
}) => {
  return (
    <Card sx={{ minHeight, ...props.sx }}>
      <CardContent>
        <UIHeading size="small">{title}</UIHeading>
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {description}
          </Typography>
        )}
        {action}
        {children}
      </CardContent>
    </Card>
  );
};

export default UICard;
