import { useRouter } from 'next/navigation';
import { getPageBySlug } from '../../lib/projects';
import React from 'react';

const UILink = ({
  href = '#',
  children,
  content,
  style = {},
}) => {
  const sanitizedHref = href?.replace(/^\/+/, '') || '#';


  let router;
  try {
    router = useRouter();
  } catch (e) {
    router = { push: () => {} };
  }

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

  const linkStyles = {
    cursor: 'pointer',
    display: 'flex',
    ...style
  };

  return (
    <div onClick={handleClick} style={linkStyles}>
      {children || content}
    </div>
  );
};

export default UILink;
