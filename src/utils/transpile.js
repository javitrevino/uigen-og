// src/utils/transpile.js

import * as Babel from '@babel/standalone';

/**
 * Transpiles JSX code to JavaScript.
 * @param {string} code - The JSX code to transpile.
 * @returns {string} - The transpiled JavaScript code.
 */
export const transpileJSX = (code) => {
  try {
    const transformedCode = Babel.transform(code, {
      presets: ['react', 'env'],
      plugins: ['proposal-class-properties'],
    }).code;
    return transformedCode;
  } catch (error) {
    throw new Error(`Transpilation Error: ${error.message}`);
  }
};
