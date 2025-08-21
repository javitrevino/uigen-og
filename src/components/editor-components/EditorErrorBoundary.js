import React from 'react';

export class EditorErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '20px',
          color: '#ff6b6b',
          border: '1px solid #ff6b6b',
          borderRadius: '4px'
        }}>
          <h3>Component Error</h3>
          <p>{this.state.error?.message || 'Component not defined yet'}</p>
        </div>
      );
    }

    return this.props.children;
  }
}
