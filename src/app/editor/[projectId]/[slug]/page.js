'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import * as Babel from '@babel/standalone'; // Babel for JSX transformation
import jsBeautify from 'js-beautify';


import { useUser } from '../../../../context/UserContext';
import { useRouter } from 'next/navigation';
import {
  getPageBySlug,
  updatePage,
  getProjectPages,
  getProjectDefinitions,
  updateProjectDefinitions,
  deleteImage
} from '../../../../lib/projects';
import CodeEditor from '../../../../components/editor-components/CodeEditor';
import PreviewArea from '../../../../components/editor-components/PreviewArea';
import PagesMenu from '../../../../components/editor-components/PagesMenu';
import styles from './EditorPage.module.css';
import ImageUploader from '../../../../components/ImageUploader';
import MediaLibrary from '../../../../components/MediaLibrary';
import { EditorErrorBoundary  } from '../../../../components/editor-components/EditorErrorBoundary';
import * as MUI from '@mui/material';
import * as MUI_ICONS from '@mui/icons-material';
import JsxParser from 'react-jsx-parser';





import {
  
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Tooltip,
  Box,
  Typography,
  TextField,
  Drawer,
  IconButton,
  List, ListItem, ListItemText, Divider, Menu, MenuItem,Stack

} from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';  // Note: it's /Image not /Icons
import FormatPaintIcon from '@mui/icons-material/FormatPaint';


import RestartAltIcon from '@mui/icons-material/RestartAlt';
import InfoIcon from '@mui/icons-material/Info';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import SaveIcon from '@mui/icons-material/Save';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import MenuIcon from '@mui/icons-material/Menu';
import {
  PanelGroup,
  Panel,
  PanelResizeHandle,
} from 'react-resizable-panels';


const UsagePanel = React.memo(({ 
  code, 
  onChange, 
  editorRef,
  onGenerateComponent,
  isGenerating 
}) => {
  const [prompt, setPrompt] = useState('');

  const handleGenerate = () => {
    onGenerateComponent(prompt);
    setPrompt('');
  };

  return (
    <div className={styles.codeEditor}>
      <Box sx={{ 
        p: 2, 
        display: 'flex', 
        gap: 1, 
        borderBottom: '1px solid #333',
        backgroundColor: '#1e1e1e'
      }}>
       <TextField
  fullWidth
  size="small"
  placeholder="Ask AI to modify your layout..."
  value={prompt}
  onChange={(e) => {
    e.stopPropagation();
    setPrompt(e.target.value);
  }}
  onKeyPress={(e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  }}
  onClick={(e) => e.stopPropagation()}
  sx={{
    pointerEvents: 'auto',
    '& .MuiOutlinedInput-root': {
      backgroundColor: '#2d2d2d',
      color: 'white',
      '&:hover': {
        backgroundColor: '#353535'
      }
    }
  }}
/>
        <IconButton 
          onClick={handleGenerate}
          disabled={isGenerating}
          sx={{ 
            backgroundColor: '#4a148c',
            color: 'white',
            '&:hover': { backgroundColor: '#6a1b9a' },
            '&.Mui-disabled': { backgroundColor: '#4a148c', opacity: 0.7 }
          }}
        >
          <AutoFixHighIcon />
        </IconButton>
      </Box>
      <CodeEditor
        code={code}
        onChange={onChange}
        mode="page"
        ref={editorRef}
      />
    </div>
  );
});



// Debounce helper
function debounce(func, wait) {
  let timeout;
  
  function debounced(...args) {
    // Clear any pending timeouts
    clearTimeout(timeout);

    // Schedule a new one
    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  }

  // Add a .cancel() method to the returned function
  debounced.cancel = function () {
    clearTimeout(timeout);
  };

  return debounced;
}

const DEFAULT_CODES = {
  button: `

  <Button variant="contained" color="primary">
    Primary Button
  </Button>


`,
  default: `
<Container maxWidth="md">
  <Box sx={{ 
    mt: 4,
    p: 4,
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 3,
    color: '#121212'
  }}>
    <Typography variant="h3" gutterBottom sx={{ color: '#121212' }}>
      Welcome to MUI
    </Typography>
    <Box sx={{ display: 'flex', gap: 2 }}>
      <Button variant="contained" color="primary">
        Primary Action
      </Button>
      <Button variant="outlined" color="secondary">
        Secondary Action
      </Button>
    </Box>
  </Box>
</Container>
`
};



export default function EditorPage({ params }) {
  const router = useRouter();
  const { user } = useUser();
  const isAdmin = user?.email === 'eduardotrev91@gmail.com';

  const [page, setPage] = useState(null);
  const [projectPages, setProjectPages] = useState([]);
  const [projectDefinitions, setProjectDefinitions] = useState('');
  const [pageUsage, setPageUsage] = useState('');

  // For the final rendered component
  const [Component, setComponent] = useState(null);
  const [error, setError] = useState(null);

  // Page renaming
  const [isRenaming, setIsRenaming] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  // Save states
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  // Reset dialog
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  // Loading state for initial fetch
  const [isLoading, setIsLoading] = useState(true);

  const [mediaDrawerOpen, setMediaDrawerOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // ai related states
const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
const [isGenerating, setIsGenerating] = useState(false);
const [conversation, setConversation] = useState([]);

const [pagesDrawerOpen, setPagesDrawerOpen] = useState(false);
const [isAIUpdating, setIsAIUpdating] = useState(false);




const [anchorEl, setAnchorEl] = useState(null);


// Add these to your existing state declarations
const transformState = {
  scale: 1.5,  // Increased zoom level
  positionX: 0,
  positionY: 0
};

  // Refs
  const editorRef = React.useRef(null);

  const codeEditorRef = useRef(null);
  const broadcastChannelRef = useRef(null);

  const { projectId, slug } = params;

  const handleDefinitionsChange = useCallback(
    debounce((newCode) => {
      setProjectDefinitions(newCode);
    }, 1000),
    []
  );
  
  const handleUsageChange = useCallback(
    debounce((newCode) => {
      setPageUsage(newCode);
    }, 1000),
    []
  );


  const generateComponent = async (promptText) => {
    const componentType = page.component_type;
    const apiEndpoint = `/api/generate-${componentType}`;
    
    setIsGenerating(true);
    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: promptText,
          currentCode: pageUsage,
          conversation,
        }),
      });
  
      if (!response.ok) {
        throw new Error(`API call failed: ${response.statusText}`);
      }
  
      const data = await response.json();
      setPageUsage(data.code);
      setConversation([...conversation, { prompt: promptText, result: data.code }]);

      
  
    } catch (error) {
      console.error('Generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  };
  
  
  

  useEffect(() => {
    if (!projectId || !page) return;
  
    const channel = new BroadcastChannel(`project_${projectId}`);
  
    const sendPreviewUpdate = () => {
      channel.postMessage({
        type: 'PREVIEW_CODE',
        projectDefinitions,
        pageUsage
      });
    };

    sendPreviewUpdate();

    return () => channel.close();
  }, [projectDefinitions, pageUsage, projectId, page]);  

  // --- 1. On mount (or on projectId/slug change), fetch everything once ---
  

  useEffect(() => {
    if (!projectId || !slug || !user) return;
    if (page) return;
  
    async function loadData() {
      setIsLoading(true);
      try {
        const pageData = await getPageBySlug(projectId, slug);
        setPage(pageData);
        setNewTitle(pageData.title);
    
        if (pageData.code && pageData.code.trim() !== '') {
          setPageUsage(pageData.code);
        } else {
          // Use component type from database to select correct template
          setPageUsage(DEFAULT_CODES[pageData.component_type] || DEFAULT_CODES.default);
        }
    
        const pages = await getProjectPages(projectId);
        setProjectPages(pages);
      } catch (error) {
        console.error('Error loading initial data:', error);
        setError('Failed to load page');
      } finally {
        setIsLoading(false);
      }
    }
    
    loadData();
  }, [projectId, slug, user]);


  const debouncedSave = useCallback(
    debounce(async () => {
      if (!page?.id) return;
      try {
        await updatePage(page.id, { code: pageUsage });
        localStorage.setItem(`pageUsage_${page.id}`, pageUsage);
      } catch (error) {
        console.error('Error auto-saving:', error);
      }
    }, 2000),
    [page?.id, pageUsage]
  );
  

  // Fire debounced auto-save whenever these states change≈
  useEffect(() => {
    if (page) {
      debouncedSave();
    }
    return () => {
      debouncedSave.cancel();
    };
  }, [page, projectDefinitions, pageUsage, debouncedSave]);

  // --- 3. Manual Save (user clicks "Save Changes") ---
  const handleSave = async () => {
    try {
      if (codeEditorRef.current) {
        codeEditorRef.current.formatCode();
      }

      // Save just the page usage code
      await updatePage(page.id, { code: pageUsage });
      
      // Store in localStorage
      localStorage.setItem(`pageUsage_${page.id}`, pageUsage);

      // Update save status
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 2000);

    } catch (error) {
      console.error('Error saving page:', error);
      setError('Failed to save page');
    }
  };


  
  useEffect(() => {
    if (!page || pageUsage == null) return;
  
    try {
      if (editorRef.current) {
        codeEditorRef.current.formatCode();
      }
  
      // First, assign MUI components to window
      Object.assign(window, MUI);
      
      // Then, handle icons properly
      const Icons = MUI_ICONS;
      Object.entries(Icons).forEach(([name, icon]) => {
        const cleanName = name.replace('Icon', '');
        window[cleanName + 'Icon'] = icon;
      });
  
      // Create a wrapper component that uses JsxParser
      const EvaluatedComponent = () => (
        <JsxParser
          jsx={pageUsage}
          bindings={{
            React,
            ...MUI,
            ...Object.fromEntries(
              Object.entries(MUI_ICONS).map(([name, icon]) => [
                name.replace('Icon', '') + 'Icon',
                icon
              ])
            )
          }}
          components={{
            ...MUI,
            ...Object.fromEntries(
              Object.entries(MUI_ICONS).map(([name, icon]) => [
                name.replace('Icon', '') + 'Icon',
                icon
              ])
            )
          }}
          renderInWrapper={false}
          onError={(err) => {
            console.error('JSX Parser error:', err); // Log the error
            parseError = `Error: ${err.message}`; // Store error LOCALLY
            // DO NOT call setError here!
          }}
        />
      );
  
      setComponent(() => EvaluatedComponent);
      setError(null);
  
      // Cleanup window assignments
      return () => {
        Object.keys(MUI).forEach(key => {
          delete window[key];
        });
        Object.keys(MUI_ICONS).forEach(key => {
          const cleanName = key.replace('Icon', '');
          delete window[cleanName + 'Icon'];
        });
      };
    } catch (err) {
      console.error('Component evaluation error:', err);
      setError(`Error: ${err.message}`);
    }
  }, [page, pageUsage]);

  
  // --- 5. Handle renaming the page title ---
  const handleRenamePage = async () => {
    try {
      if (!newTitle.trim()) {
        throw new Error('Page title cannot be empty');
      }
      const updatedPage = await updatePage(page.id, { title: newTitle.trim() });
      setPage(updatedPage);
      setIsRenaming(false);
    } catch (err) {
      console.error('Error renaming page:', err);
      setError('Failed to rename page');
    }
  };

  // --- 6. Reset to default code entirely ---
  const handleReset = () => {
    setPageUsage(DEFAULT_CODE);
    setResetDialogOpen(false);
  };

  // --- 7. Preview in a new tab (BroadcastChannel optional) ---
  const handlePreview = () => {
    const previewUrl = `/preview/${projectId}/${page.slug}`;
    const previewWindow = window.open(previewUrl, '_blank');

    const channel = new BroadcastChannel(`project_${projectId}`);

    const handleMessage = (event) => {
      if (event.data?.type === 'PREVIEW_READY') {
        channel.postMessage({
          type: 'PREVIEW_CODE',
          pageUsage
        });
      }
    };

    channel.addEventListener('message', handleMessage);

    const checkWindowClosed = setInterval(() => {
      if (previewWindow.closed) {
        channel.removeEventListener('message', handleMessage);
        channel.close();
        clearInterval(checkWindowClosed);
      }
    }, 1000);
  };

  const handleSaveShortcut = useCallback((event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 's') {
      event.preventDefault();
      handleSave();
    }
  }, [handleSave]);
  
  useEffect(() => {
    window.addEventListener('keydown', handleSaveShortcut);
    return () => window.removeEventListener('keydown', handleSaveShortcut);
  }, [handleSaveShortcut]);
  

  useEffect(() => {
    window.addEventListener('keydown', handleSaveShortcut);
    return () => {
      window.removeEventListener('keydown', handleSaveShortcut);
    };
  }, [handleSaveShortcut]);

  if (isLoading || !page) {
    return <div>Loading page...</div>;
  }

  const PreviewWrapper = ({ children }) => {
    const handleInteraction = (e) => {
      // Ignore events if they come from our AI input
      if (e.target.classList.contains('ai-input')) {
        return;
      }
      
      if (
        e.type === 'submit' || 
        (e.target.tagName === 'A' && e.target.href) ||
        e.target.tagName === 'BUTTON' ||
        e.target.closest('button')
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
  
    return (
      <div 
        onClick={handleInteraction}
        onSubmit={handleInteraction}
        onMouseDown={handleInteraction}
        onMouseUp={handleInteraction}
        onWheel={handleInteraction}
        onKeyDown={handleInteraction}
        style={{ 
          height: '100%',
          position: 'relative',
          transform: 'translateZ(0)',
          willChange: 'transform'
        }}
      >
        {children}
      </div>
    );
  };
  
  

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={`${styles.flexGrow} ${styles.alignCenter}`}>
          <Button
            variant="outlined"
            color="white"
            size="small"
            sx={{ padding: '4px', minWidth: 'unset' }}
            onClick={() => router.push(`/projects/${projectId}`)}
          >
            <ArrowBackIcon />
          </Button>

          {isRenaming ? (
            <div className={styles.renameButtons}>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className={styles.inputField}
              />
              <button
                onClick={handleRenamePage}
                className={styles.renameButton}
              >
                Save
              </button>
              <button
                onClick={() => setIsRenaming(false)}
                className={styles.renameButton}
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <h1>{page.title}</h1>
              {(isAdmin || !page?.projects?.is_template) && (
                <Button
                  variant="outlined"
                  startIcon={<EditIcon />}
                  onClick={() => {
                    setIsRenaming(true);
                    setNewTitle(page.title);
                  }}
                  size="small"
                  style={{ fontWeight: 500 }}
                >
                  Rename
                </Button>
              )}
            </>
          )}
        </div>

        <div className={styles.alignCenter}>
          {saveStatus && (
            <span
              className={`${styles.saveStatus} ${
                saveStatus === 'saving'
                  ? styles.saving
                  : saveStatus === 'error'
                  ? styles.error
                  : ''
              }`}
            >
              {saveStatus === 'saving'
                ? 'Saving...'
                : saveStatus === 'saved'
                ? 'Saved!'
                : 'Error saving'}
            </span>
          )}


<Tooltip title="Upload Images">
  <IconButton 

    onClick={() => setMediaDrawerOpen(true)}
    sx={{ 
      color: 'white'
    }}
  >
    <ImageIcon />
  </IconButton>
</Tooltip>


         
          <Button
            variant="contained"
            color="warning"
            startIcon={<RestartAltIcon />}
            onClick={() => setResetDialogOpen(true)}
            style={{ fontWeight: 700, textTransform: 'none', marginRight: 10 }}
          >
            Reset Code
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            disabled={isSaving}
            style={{ fontWeight: 700, textTransform: 'none' }}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>

        </div>
      </div>

 
      {/* Main Content with Split Panels */}
      <div className={styles.mainContent}>
        <PanelGroup direction="horizontal" style={{ flex: 1, minHeight: '85vh', minWidth: 0 }}>
          <Panel defaultSize={50} minSize={20} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <UsagePanel
            code={pageUsage}
            onChange={handleUsageChange}
            editorRef={codeEditorRef}
            onGenerateComponent={generateComponent}  // Make sure this prop is passed
            isGenerating={isGenerating}
          />

          </Panel>

          <PanelResizeHandle>
            <div className={styles.resizeHandle} />
          </PanelResizeHandle>

          <Panel defaultSize={50} minSize={20} style={{ display: 'flex', flexDirection: 'column' }}>
  <div className={styles.previewArea} style={{ height: '100%', overflow: 'auto' }}>
    
    <EditorErrorBoundary>
      <PreviewWrapper>
      <PreviewArea 
pageId={page.id}
error={error} 
Component={Component}
isAIUpdating={isGenerating}
/>    </PreviewWrapper>
    
    </EditorErrorBoundary>
 
  
  </div>

  
</Panel>
        </PanelGroup>
      </div>
      {/* Reset Code Dialog */}
      <Dialog open={resetDialogOpen} onClose={() => setResetDialogOpen(false)}>
        <DialogTitle>Reset Code</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to reset all code in this page to its default state? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setResetDialogOpen(false)}
            variant="contained"
            color="secondary"
            sx={{ fontWeight: 600, textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleReset}
            color="primary"
            variant="contained"
            sx={{ fontWeight: 700, textTransform: 'none' }}
          >
            Reset
          </Button>
        </DialogActions>
      </Dialog>
      <Drawer
        anchor="right"
        open={mediaDrawerOpen}
        onClose={() => setMediaDrawerOpen(false)}
      >
        <Box sx={{ width: 350, p: 2 }}>
          <ImageUploader 
            userId={user?.id} 
            onUploadComplete={(url) => {
              // Refresh the MediaLibrary
              setRefreshTrigger(prev => prev + 1)
            }}
          />
          <MediaLibrary 
            userId={user?.id} 
            refreshTrigger={refreshTrigger} 
            setRefreshTrigger={setRefreshTrigger}  // Pass the setter

          />
        </Box>
      </Drawer>

 
  


    </div>
    
  );
}





