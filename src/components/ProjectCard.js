import React from 'react';
import { Button, Card, CardContent, CardActions, Typography } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DeleteIcon from '@mui/icons-material/Delete';

const ProjectCard = ({
  title,
  onClone,
  onDelete,
  onClick,
  showDelete = true,
  backgroundColor = '#3d3d3f'
}) => {
  return (
    <Card 
      onClick={onClick}
      sx={{
        backgroundColor,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        '&:hover': {
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        },
      }}
    >
      <CardContent>
        <Typography 
          variant="h6" 
          component="h3"
          sx={{ 
            userSelect: 'none',
            color: 'white'
          }}
        >
          {title}
        </Typography>
      </CardContent>
      <CardActions sx={{ padding: 2, gap: 1 }}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<ContentCopyIcon />}
          onClick={(e) => {
            e.stopPropagation();
            onClone();
          }}
          size="small"
        >
          Clone
        </Button>
        {showDelete && (
          <Button
            variant="contained"
            color="secondary"
            startIcon={<DeleteIcon />}
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            size="small"
          >
            Delete
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default ProjectCard;