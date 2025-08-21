
import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, Button, Grid, IconButton, Tooltip } from '@mui/material';
import { getUserImages } from '../lib/storage';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { deleteImage } from '../lib/storage';

const MediaLibrary = ({ userId, refreshTrigger, setRefreshTrigger }) => {
  const [images, setImages] = useState([]);
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    loadImages();
  }, [userId, refreshTrigger]);

  const loadImages = async () => {
    console.log('Loading images after deletion');
    const userImages = await getUserImages(userId);
    console.log('New image list:', userImages);
    setImages(userImages);
  };

  const copyToClipboard = (url, type) => {
    const textToCopy = type === 'url' ? url : `<img src="${url}" alt="Image" />`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleDelete = async (image) => {
    try {
      // Extract just the filename from the URL
      const fileName = image.name;
      console.log('Deleting file:', fileName);
      await deleteImage(fileName);
      setImages(currentImages => 
        currentImages.filter(img => img.name !== image.name)
      );
      setRefreshTrigger(prev => prev + 1);
    } catch (error) {
      console.error('Error deleting image:', error);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Media Library</Typography>
      <Grid container spacing={3}>
        {images.map((image) => (
          <Grid item key={image.url} xs={6} sm={4} sx={{ mb: 2 }}>
            <Box
              sx={{
                position: 'relative',
                width: '100px',
                height: '100px',
                bgcolor: '#f5f5f5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1.5
              }}
            >
              <Tooltip title="Delete">
                <IconButton 
                  size="small"
                  onClick={() => handleDelete(image)}
                  sx={{ 
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    bgcolor: 'rgba(255,255,255,0.8)',
                    boxShadow: 1,
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.9)',
                      boxShadow: 2
                    }
                  }}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Box
                component="img"
                src={image.url}
                alt={image.name}
                sx={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain'
                }}
              />
            </Box>
            <Button
              variant="text"              size="small"
              onClick={() => copyToClipboard(image.url, 'url')}
              sx={{ 
                color: 'black',
                p: 0,
                minWidth: 'auto',
                '&:hover': {
                  background: 'transparent'
                }
              }}
            >
              {copied === image.url ? 'Copied!' : 'Copy URL'}
            </Button>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MediaLibrary;