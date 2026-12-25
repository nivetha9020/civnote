import React from 'react';
import { AlertTriangle, RotateCcw, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.'
    };
  }

  handleReload = () => {
    window.location.reload();
  };

  handleResetData = () => {
    try {
      localStorage.removeItem('civnote_app_state_v1');
      localStorage.removeItem('civnote_sync_meta_v1');
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100dvh',
            display: 'grid',
            placeItems: 'center',
            padding: 24,
            background: '#f3f7fc',
            color: '#0b2545'
          }}
        >
          <div className="card" style={{ maxWidth: 440, textAlign: 'center', padding: 28 }}>
            <AlertTriangle size={34} color="#d97706" style={{ margin: '0 auto 12px' }} />
            <h1 style={{ fontSize: '1.3rem', marginBottom: 8 }}>Something went wrong</h1>
            <p className="muted" style={{ marginBottom: 18, lineHeight: 1.5 }}>
              {this.state.message}
            </p>
            <div className="row-wrap" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={this.handleReload}>
                <RefreshCw size={14} /> Reload App
              </button>
              <button type="button" className="btn btn-danger btn-sm" onClick={this.handleResetData}>
                <RotateCcw size={14} /> Reset Local Data
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
