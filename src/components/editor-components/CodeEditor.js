import React from 'react';
import dynamic from 'next/dynamic';
import prettier from 'prettier/standalone';
import parserBabel from 'prettier/parser-babel';



const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });


const CodeEditor = ({ 
  code, 
  onChange, 
  mode = 'page',
  readOnly = false 
}, ref) => {
  const editorRef = React.useRef(null);

  // Expose the editor methods via ref
  React.useImperativeHandle(ref, () => ({
    formatCode: async () => {
      if (editorRef.current) {
        await editorRef.current.getAction('editor.action.formatDocument').run();
        onChange(editorRef.current.getValue());
      }
    }
  }));

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;

    // Set editor formatting options
    editor.getModel().updateOptions({
      tabSize: 2,
      insertSpaces: true,
      formatOnType: true,
      formatOnPaste: true,
      trimAutoWhitespace: true
    });

    // Register default formatter
    monaco.languages.registerDocumentFormattingEditProvider('javascript', {
      provideDocumentFormattingEdits: (model) => {
        return [{
          range: model.getFullModelRange(),
          text: prettier.format(model.getValue(), {
            parser: 'babel',
            plugins: [parserBabel],
            printWidth: 1000, // Very large to prevent line breaks within properties
            tabWidth: 2,
            useTabs: false,
            semi: true,
            singleQuote: true,
            bracketSpacing: true,
            jsxBracketSameLine: false,
            arrowParens: 'always',
            proseWrap: 'never',
            htmlWhitespaceSensitivity: 'ignore',
            embeddedLanguageFormatting: 'off'
          })
        }];
      }
    });    editor.addAction({
      id: 'format-code',
      label: 'Format Code',
      keybindings: [monaco.KeyMod.Alt | monaco.KeyCode.KEY_F],
      run: async (ed) => {
        await ed.getAction('editor.action.formatDocument').run();
        onChange(ed.getValue());
      }
    });
  };

  const formatCode = async () => {
    if (editorRef.current) {
      await editorRef.current.getAction('editor.action.formatDocument').run();
      onChange(editorRef.current.getValue());
    }
  };

  return (
    <div style={{ flex: 1, border: '1px solid #ccc' }}>
      <MonacoEditor
        height="100%"
        defaultLanguage="javascript"
        value={code}
        onChange={onChange}
        theme="vs-dark"
        onMount={handleEditorDidMount}
        options={{
          fontSize: 13,
          folding: true,
          foldingStrategy: 'indentation',
          formatOnPaste: true,
          formatOnType: true,
          minimap: { enabled: false },
          lineNumbers: 'on',
          renderIndentGuides: true,
          tabSize: 2,
          wordWrap: 'on',
          bracketPairColorization: true,
          autoClosingBrackets: 'always',
          padding: { top: 8 },
          suggestOnTriggerCharacters: true,
          quickSuggestions: true,
          snippetSuggestions: 'top',
          autoIndent: 'full',
          fontFamily: 'JetBrains Mono, Source Code Pro, Consolas, monospace',
          fontLigatures: true,
          readOnly: readOnly
        }}
      />
    </div>
  );
};

export default React.forwardRef(CodeEditor);
