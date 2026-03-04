import React from 'react';
import { Terminal, Copy, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const CodeBlock = ({ code, language = 'javascript' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block-container" style={{
      marginTop: '24px',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      border: '1px solid var(--border)',
      background: '#0d1117'
    }}>
      <div className="code-header" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 16px',
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
          <Terminal size={16} />
          <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: 600 }}>
            {language}
          </span>
        </div>
        <button onClick={handleCopy} className="btn-icon" style={{
          background: 'transparent',
          color: copied ? 'var(--success)' : 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.8rem',
          cursor: 'pointer'
        }}>
          {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre style={{
        padding: '16px',
        margin: 0,
        overflowX: 'auto',
        color: '#e2e8f0',
        fontSize: '0.9rem',
        lineHeight: 1.6
      }}>
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
