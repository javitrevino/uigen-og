// src/utils/serverRender.js
import ReactDOMServer from 'react-dom/server';
import React from 'react';

export function renderComponentToHtml(Component, props = {}) {
    return ReactDOMServer.renderToString(<Component {...props} />);
}
