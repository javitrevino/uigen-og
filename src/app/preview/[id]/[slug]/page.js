'use client';

import React, { useState, useEffect } from 'react';
import * as Babel from '@babel/standalone';
import { useParams } from 'next/navigation';
import styles from './PreviewPage.module.css';
import styled from 'styled-components';
import * as UIComponents from '../../../../components/UIGen';
import { getPageBySlug } from '../../../../lib/projects';

const PreviewPage = () => {
  const [Component, setComponent] = useState(null);
  const [error, setError] = useState(null);
  const params = useParams();
  const { id: projectId, slug } = params;

  useEffect(() => {
    const channel = new BroadcastChannel(`project_${projectId}`);
    
    const handleMessage = async (event) => {
      if (event.data?.type === 'PREVIEW_CODE') {
        try {
          const codeToTranspile = `
            (function(React, { styled }, UIComponents){
              const Component = () => {
                Object.assign(window, UIComponents);
                try {
                  const content = ${event.data.code};
                  return content;
                } catch (componentError) {
                  return React.createElement('div', {
                    style: { color: '#ff6b6b', padding: '20px' }
                  }, 'Component Error: ' + componentError.message);
                }
              };
              return Component;
            })
          `;

          const transpiledCode = Babel.transform(codeToTranspile, {
            presets: ['es2015', 'react'],
          }).code;

          const componentFunction = eval(transpiledCode);
          const EvaluatedComponent = componentFunction(React, { styled }, UIComponents);
          setComponent(() => EvaluatedComponent);
          setError(null);
        } catch (err) {
          console.error('Component transpilation failed:', err);
          setError('Transpilation Error: ' + err.message);
        }
      }
    };

    const loadPage = async () => {
      try {
        const pageData = await getPageBySlug(projectId, slug);
        if (pageData?.code) {
          handleMessage({
            data: {
              type: 'PREVIEW_CODE',
              code: pageData.code
            }
          });
        }
      } catch (err) {
        console.error('Failed to load page:', err);
        setError('Failed to load page');
      }
    };

    loadPage();
    window.onpopstate = loadPage;
    channel.addEventListener('message', handleMessage);

    return () => {
      window.onpopstate = null;
      channel.removeEventListener('message', handleMessage);
      channel.close();
    };
  }, [projectId, slug]);

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className={styles.container}>
        {Component ? <Component /> : <div>Loading component...</div>}
        {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      </div>
    </div>
  );
};

export default PreviewPage;
