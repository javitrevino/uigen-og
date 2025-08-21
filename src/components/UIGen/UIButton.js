import React from 'react';
import { Button } from '@mui/material';
import { useRouter } from 'next/navigation';
import { getPageBySlug } from '../../lib/projects';

const UIButton = ({ 
  backgroundColor = 'black',
  color = 'white',
  text, 
  padding = '8px 16px',
  borderRadius = '4px',
  width = 'auto',
  height = '36px',
  onClick,
  disabled = false,
  fontSize = '14px',
  border = 'none',
  cursor = 'pointer',
  type = 'button',
  marginRight = '0',
  fontWeight = 700,
  href,
  children,
  ...props
}) => {
  
  let router;
  try {
    router = useRouter();
  } catch (e) {
    router = { push: () => {} };
  }
  const sanitizedHref = href?.replace(/^\/+/, '') || '#';


  React.useEffect(() => {
    if (window.location.pathname.startsWith('/preview')) {
      window.onpopstate = async () => {
        const currentPath = window.location.pathname;
        const pathParts = currentPath.split('/');
        const projectId = pathParts[2];
        const slug = pathParts[3];
        
        const pageData = await getPageBySlug(projectId, slug);
        const channel = new BroadcastChannel(`project_${projectId}`);
        
        channel.postMessage({
          type: 'PREVIEW_CODE',
          projectId,
          code: pageData.code
        });
      };
    }
  }, []);

  const handleClick = async () => {
    if (!sanitizedHref) return;
    
    if (window.location.pathname.startsWith('/preview')) {
      const currentPath = window.location.pathname;
      const projectId = currentPath.split('/')[2];
      
      const pageData = await getPageBySlug(projectId, sanitizedHref);
      const channel = new BroadcastChannel(`project_${projectId}`);
      
      channel.postMessage({
        type: 'PREVIEW_CODE',
        projectId,
        code: pageData.code
      });
      
      window.history.pushState({ projectId, sanitizedHref }, '', sanitizedHref);
    } else {
      router.push(sanitizedHref);
    }
  };
  

  const buttonStyle = {
    fontWeight,
    marginRight,
    backgroundColor,
    color,
    padding,
    borderRadius,
    width,
    height,
    border,
    cursor: disabled ? 'not-allowed' : cursor,
    fontSize,
    opacity: disabled ? 0.7 : 1,
    transition: 'all 0.2s ease-in-out',
    ...props.sx
  };

  return (
    <Button
      type={type}
      style={buttonStyle}
      onClick={handleClick}
      disabled={disabled}
      startIcon={props.startIcon}
      {...props}
    >
      {children || text}
    </Button>
  );
};

export default UIButton;
