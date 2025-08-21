'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '../../context/UserContext';
import { getProjects, getTemplateProjects, createProject, cloneProject, deleteProject } from '../../lib/projects';
import ProjectCard from '../../components/ProjectCard';
import OwnButton from '../../components/OwnButton/OwnButton';
import { Tabs, Tab, Box, Button, Menu, MenuItem } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';



export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const router = useRouter();
  const { user } = useUser();
  const { signOut } = useUser();
  const [activeTab, setActiveTab] = useState('myProjects');
  const [templates, setTemplates] = useState([]);
const [isRenaming, setIsRenaming] = useState(null); // Stores the project id being renamed
const [newTitle, setNewTitle] = useState('');

// Added these state variables with your existing ones for material dropdown
const [anchorEl, setAnchorEl] = useState(null);
const open = Boolean(anchorEl);

  // Added these handlers for mmaterial dropdown
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

// Add useEffect with loadData for initial load of both projects and templates
useEffect(() => {
  if (user) {
    const loadData = async () => {
      const projectsList = await getProjects(user.id);
      const templatesList = await getTemplateProjects();
      setProjects(projectsList);
      setTemplates(templatesList);
    };
    loadData();
  }
}, [user]);

  // Keep your existing loadProjects function
const loadProjects = async () => {
  const projectsList = await getProjects(user.id);
  setProjects(projectsList);
};

  const handleLogout = async () => {
    await signOut();
    router.push('/login');
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };


  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectTitle.trim()) return;

    const project = await createProject(user.id, newProjectTitle);
    setNewProjectTitle('');
    setIsCreating(false);
    loadProjects();
  };

  

  const handleProjectClick = (projectId) => {
    router.push(`/projects/${projectId}`);
  };

  // Add these handlers to your projects page component
const handleDeleteProject = async (projectId) => {
  if (window.confirm('Are you sure you want to delete this project?')) {
    await deleteProject(projectId);
    loadProjects(); // Refresh the projects list
  }
};

const handleCloneProject = async (projectId) => {
  const newProject = await cloneProject(projectId, user.id);
  loadProjects(); // Refresh the projects list
};

const handleTemplateDelete = async (templateId) => {
  if (window.confirm('Are you sure you want to delete this template?')) {
    await deleteProject(templateId);
    const templatesList = await getTemplateProjects();
    setTemplates(templatesList);
  }
};



  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
<Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Button
          id="user-menu-button"
          aria-controls={open ? 'user-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClick}
          endIcon={<KeyboardArrowDownIcon />}
          sx={{ 
            color: 'text.primary',
            textTransform: 'none',
            fontSize: '14px',
            color: 'white'
          }}
        >
          {user?.email}
        </Button>
        <Menu
  id="user-menu"
  anchorEl={anchorEl}
  open={open}
  onClose={handleClose}
  anchorOrigin={{
    vertical: 'bottom',
    horizontal: 'center',
  }}
  transformOrigin={{
    vertical: 'top',
    horizontal: 'left',
  }}
  MenuListProps={{
    'aria-labelledby': 'user-menu-button',
  }}
>
  <MenuItem 
    onClick={() => {
      handleClose();
      handleLogout();
    }}
  >
    Sign out
  </MenuItem>
</Menu>

      </Box>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', marginLeft: '10px' }}>

              <div style={{ userSelect: 'none' }}>
                <h1>My Component Libraroes</h1>
              </div>

        <div>
      
        <Button
          variant="contained"
          startIcon={<AddCircleOutlineIcon />}
          onClick={() => setIsCreating(true)}
          color="primary"
          sx={{
            fontWeight: 700,
            
           
            textTransform: 'none'
          }}
        >
          New Library
        </Button>
        </div>
      </div>

       <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={activeTab}
          onChange={handleTabChange}
          textColor="primary.main"
          indicatorColor="primary"
          aria-label="project tabs"
        >
          <Tab 
            label="Component Libraires" 
            value="myProjects"
            sx={{ 
              color: 'white',
              '&.Mui-selected': {
                color: 'primary.main',
              },
            textTransform: 'none',
            fontSize: '18px'
                    }}
          />
          <Tab 
            label="Public Component Libraries" 
            value="templates"
            sx={{ 
              color: 'white',
              '&.Mui-selected': {
                color: 'primary.main',
              },
            textTransform: 'none',
            fontSize: '18px'
            }}
          />
        </Tabs>
      </Box>

      {isCreating && (
        <form onSubmit={handleCreateProject} style={{ marginBottom: '20px' }}>
          <input
            type="text"
            value={newProjectTitle}
            onChange={(e) => setNewProjectTitle(e.target.value)}
            placeholder="Project Title"
            style={{ padding: '8px', marginRight: '10px' }}
          />
          <button type="submit" style={{ padding: '8px 16px' }}>Create</button>
          <button type="button" onClick={() => setIsCreating(false)} style={{ padding: '8px 16px', marginLeft: '10px' }}>
            Cancel
          </button>
        </form>
      )}

      {activeTab === 'myProjects' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              onClone={() => handleCloneProject(project.id)}
              onDelete={() => handleDeleteProject(project.id)}
              onClick={() => handleProjectClick(project.id)}
            />
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {templates.map((template) => (
            <ProjectCard
              key={template.id}
              title={template.title}
              onClone={() => handleCloneProject(template.id)}
              onClick={() => handleProjectClick(template.id)}
              onDelete={template.user_id === user.id ? () => handleTemplateDelete(template.id) : null}
              showDelete={template.user_id === user.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
