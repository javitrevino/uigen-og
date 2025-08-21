'use client';
// new component page!!!
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '../../../context/UserContext';
import ProjectCard from '../../../components/ProjectCard';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import {
  
  Button,
  Menu, MenuItem, List, ListItem, ListItemText, Divider, Tooltip, Box, Typography, TextField, Drawer, IconButton, Stack

} from '@mui/material';

import { getProjectPages, createPage, deleteProject, cloneProject, deletePage, clonePage, getProject , makeProjectTemplate, updateProject} from '../../../lib/projects';

export default function ProjectPages({ params }) {
  const [pages, setPages] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState('');
  const [project, setProject] = useState(null);
  const router = useRouter();
  const projectId = params.id;
  const [saveStatus, setSaveStatus] = useState(null);
  const { user } = useUser();
  const [isRenaming, setIsRenaming] = useState(false);
const [newTitle, setNewTitle] = useState('');
const [componentAnchorEl, setComponentAnchorEl] = useState(null);
const [selectedComponentType, setSelectedComponentType] = useState('default');





  const isAdmin = user?.email === "eduardotrev91@gmail.com"; // Replace with your email

  const handleComponentMenuClick = (event) => {
    setComponentAnchorEl(event.currentTarget);
  };

  const handleComponentSelect = async (componentType) => {
    setComponentAnchorEl(null);
    setIsCreating(true);
    setSelectedComponentType(componentType);
    setNewPageTitle(`New ${componentType}`);
  };


  useEffect(() => {

    const loadProjectData = async () => {
      const projectData = await getProject(projectId);
      setProject(projectData);
      loadPages();
    };
    
    loadProjectData();
  }, [projectId]);

  const loadPages = async () => {
    const pagesList = await getProjectPages(projectId);
    setPages(pagesList);
  };

  const handleRename = async () => {
    try {
      await updateProject(projectId, { title: newTitle });
      setIsRenaming(false);
      const projectData = await getProject(projectId);
      setProject(projectData);
    } catch (error) {
      console.error('Error renaming project:', error);
    }
  };

  const handleCreatePage = async (e) => {
    e.preventDefault();
    if (!newPageTitle.trim()) return;
  
    try {
      // Now we explicitly pass componentType as a field
      const page = await createPage(projectId, {
        title: newPageTitle,
        componentType: selectedComponentType, // New field to track component type
        code: '' 
      });
      
      await loadPages();
      
      setTimeout(() => {
        setNewPageTitle('');
        setIsCreating(false);
        if (page && page.slug) {
          router.push(`/editor/${projectId}/${page.slug}`);
        }
      }, 100);
      
    } catch (error) {
      console.error('Error creating page:', error);
    }
  };

  const [isNavigating, setIsNavigating] = useState(false);

  const handlePageClick = async (page) => {
    if (page && page.slug && !isNavigating) {
      setIsNavigating(true);
      try {
        await router.push(`/editor/${projectId}/${page.slug}`);
      } finally {
        setIsNavigating(false);
      }
    }
  };

  // Add these handlers inside the component
const handleDeletePage = async (pageId) => {
  if (window.confirm('Are you sure you want to delete this page?')) {
    await deletePage(pageId);
    loadPages();
  }
};

const handleClonePage = async (pageId, e) => {
  const newPage = await clonePage(pageId, projectId);
  loadPages();
};

const handleMakeTemplate = async () => {
  try {
    await makeProjectTemplate(projectId);
    setSaveStatus('Template created');
    setTimeout(() => setSaveStatus(null), 2000);
  } catch (error) {
    console.error('Error creating template:', error);
    setSaveStatus('error');
  }
};


  
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
    {saveStatus && (
      <div style={{
        padding: '10px',
        backgroundColor: saveStatus === 'error' ? '#ffebee' : '#e8f5e9',
        color: saveStatus === 'error' ? '#c62828' : '#2e7d32',
        borderRadius: '4px',
        marginBottom: '10px'
      }}>
        {saveStatus}
      </div>
    )}

  {isRenaming ? (
    <div>
      <input
        type="text"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <button onClick={handleRename} style={{ padding: '8px 16px' }}>Save</button>
      <button onClick={() => setIsRenaming(false)} style={{ padding: '8px 16px', marginLeft: '10px' }}>Cancel</button>
    </div>
  ) : (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <div style={{ userSelect: 'none' }}>
      <h1>
        {project ? (
          <>
            {project.title}
            {project.is_template && (
              <span style={{ 
                color: 'gray', 
                marginLeft: '10px', 
                fontSize: '0.8em' 
              }}>
                Template
              </span>
            )}
          </>
        ) : 'Loading...'}
      </h1>
    </div>
    <Button
      variant="outlined"
      startIcon={<EditIcon />}
      onClick={() => {
        setIsRenaming(true);
        setNewTitle(project.title);
      }}
      size="small"
      style={{
        fontWeight: 500,
      }}
    >
      Rename
    </Button>
  </div>
  )}
        <div>
  <Button
    variant="contained"
    color="secondary"
    startIcon={<ArrowBackIcon />}
    onClick={() => router.push('/projects')}
    sx={{ marginRight: '10px' }}
    style={{
      fontWeight: 700,
      textTransform: 'none',
    }}
  >
    Back to Start
  </Button>
  
  {isAdmin && (
    <button
      onClick={() => handleMakeTemplate(projectId)}
      style={{
        padding: '10px 20px',
        backgroundColor: 'black',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginRight: '10px',
      }}
    >
      Make Public
    </button>
  )}

<Button
  variant="contained"
  color="primary"
  startIcon={<NoteAddIcon />}
  onClick={handleComponentMenuClick}
  style={{
    fontWeight: 700,
    textTransform: 'none',
  }}
>
  New Component
</Button>
<Menu
  anchorEl={componentAnchorEl}
  open={Boolean(componentAnchorEl)}
  onClose={() => setComponentAnchorEl(null)}
>
  <MenuItem onClick={() => handleComponentSelect('button')}>
    <ListItemText 
      primary="Button Component" 
    />
  </MenuItem>
</Menu>
</div>
      </div>

      {isCreating && (
        <form onSubmit={handleCreatePage} style={{ marginBottom: '20px' }}>
          <input
            type="text"
            value={newPageTitle}
            onChange={(e) => setNewPageTitle(e.target.value)}
            placeholder="Page Title"
            style={{ padding: '8px', marginRight: '10px' }}
          />
          <button type="submit" style={{ padding: '8px 16px' }}>Create</button>
          <button 
            type="button" 
            onClick={() => setIsCreating(false)}
            style={{ padding: '8px 16px', marginLeft: '10px' }}
          >
            Cancel
          </button>
        </form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {pages.map((page) => (
          <ProjectCard
          key={page.id}
          title={page.title}
          onClone={() => handleClonePage(page.id)}  // Remove e parameter
          onDelete={() => handleDeletePage(page.id)}
          onClick={() => handlePageClick(page)}
            
          />
        ))}
      </div>
    </div>
  );
}