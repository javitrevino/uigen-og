'use client'

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UILink } from '../UIGen';
import { IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const PagesMenu = ({ currentProject, currentPage, pages }) => {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();

  // When menu is hidden, show just the menu icon
  if (!isVisible) {
    return (
      <IconButton 
        onClick={() => setIsVisible(true)}
        sx={{ 
          position: 'fixed',
          right: '10px',  // Changed from left to right
          top: '70px',
          color: 'white',
          backgroundColor: '#1e1e1e',
          '&:hover': {
            backgroundColor: '#333'
          }
        }}
      >
        <MenuIcon />
      </IconButton>
    );
  }

  return (
    <div style={{
      backgroundColor: '#1e1e1e',
      padding: '16px',
      width: '200px',
      position: 'fixed',
      right: '10px',
      top: '70px',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
      zIndex: 1000
    }}>
      <IconButton 
        onClick={() => setIsVisible(false)}
        sx={{ 
          position: 'absolute',
          right: '10px',
          top: '10px',
          color: 'white'
        }}
      >
        <CloseIcon />
      </IconButton>

      <h4 style={{ marginTop: '40px' }}>Pages</h4>
      {pages?.map(page => (
        <div
          key={page.id}
          onClick={() => router.push(`/editor/${currentProject.id}/${page.slug}`)}
          style={{
            padding: '8px',
            cursor: 'pointer',
            borderRadius: '4px',
            marginTop: '8px',
            backgroundColor: currentPage?.slug === page.slug ? '#333' : 'transparent'
          }}
        >
          {page.title}
        </div>
      ))}
    </div>
  );
};

export default PagesMenu;
