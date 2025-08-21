import React, { useState } from 'react';
import { Button, Box } from '@mui/material';
import { uploadImage } from '../lib/storage';

const ImageUploader = ({ userId, onUploadComplete }) => {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (event) => {
    try {
      console.log('Upload started', event.target.files[0]);
      setUploading(true);
      const file = event.target.files[0];
      const imageUrl = await uploadImage(file, userId);
      console.log('Upload completed:', imageUrl);
      onUploadComplete?.(imageUrl);
    } catch (error) {
      console.log('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <input
        type="file"
        accept="image/*,.svg"
        onChange={handleUpload}
        style={{ display: 'none' }}
        id="image-upload"
      />
      <label htmlFor="image-upload">
        <Button
          variant="contained"
          component="span"
          disabled={uploading}
        >
          {uploading ? 'Uploading...' : 'Upload Image'}
        </Button>
      </label>
    </Box>
  );
};

export default ImageUploader;