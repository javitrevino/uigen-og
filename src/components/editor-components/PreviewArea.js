import React, { useRef } from 'react';
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

const PreviewArea = React.memo(({ error, Component, pageId }) => {
  const transformSettings = {
    scale: 0.8,
    positionX: 250,
    positionY: 100
  };

  // Separate content renderer
  const ContentLayer = React.memo(({ children }) => (
    <div style={{
      width: '80vw',
      maxWidth: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      {children}
    </div>
  ));

  // Transform layer with fixed settings
  const TransformLayer = React.memo(({ children }) => (
    <TransformWrapper
      initialScale={transformSettings.scale}
      initialPositionX={transformSettings.positionX}
      initialPositionY={transformSettings.positionY}
      minScale={0.2}
      maxScale={8}
      limitToBounds={false}
    >
      <TransformComponent
        wrapperStyle={{
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {children}
      </TransformComponent>
    </TransformWrapper>
  ));

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%', overflow: 'hidden' }}>
      {error ? (
        <div style={{ color: 'red' }}>{error}</div>
      ) : (
        <TransformLayer>
          <ContentLayer>
            {Component && <Component />}
          </ContentLayer>
        </TransformLayer>
      )}
    </div>
  );
});

export default PreviewArea;
