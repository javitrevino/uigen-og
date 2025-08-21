import React from 'react';
import { Card, CardContent, CardActions, Typography } from '@mui/material';

const UXCard = ({
  title,
  content,
  action,
  elevation = 2,
  titleVariant = 'h5',
  contentVariant = 'body2',
  sx = {},
  headerSx = {},
  contentSx = {},
  actionsSx = {},
  children,
  ...props
}) => {
  return (
    <Card 
      elevation={elevation}
      sx={{
        minWidth: 275,
        ...sx
      }}
      {...props}
    >
      <CardContent>
        {title && (
          <Typography 
            variant={titleVariant} 
            gutterBottom 
            sx={headerSx}
          >
            {title}
          </Typography>
        )}
        {content && (
          <Typography 
            variant={contentVariant}
            sx={contentSx}
          >
            {content}
          </Typography>
        )}
        {children}
      </CardContent>
      {action && (
        <CardActions sx={actionsSx}>
          {action}
        </CardActions>
      )}
    </Card>
  );
};

export default UXCard;
