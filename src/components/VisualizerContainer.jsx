import React from 'react';
import CodeBlock from './CodeBlock';
import { Clock } from 'lucide-react';

const VisualizerContainer = ({ title, description, timeComplexity, children, code }) => {
  return (
    <div className="content-wrapper">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px', color: 'var(--text-main)' }}>
          {title}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '800px' }}>
          {description}
        </p>
      </div>

      {timeComplexity && (
        <div className="glass-panel" style={{
          padding: '16px 20px',
          marginBottom: '24px',
          display: 'inline-flex',
          gap: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--warning)' }}>
            <Clock size={16} />
            <span style={{ fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase' }}>Time Complexity</span>
          </div>
          <div style={{ display: 'flex', gap: '16px', color: 'var(--text-main)', fontSize: '0.9rem' }}>
            {timeComplexity.best && <span><strong>Best:</strong> {timeComplexity.best}</span>}
            {timeComplexity.average && <span><strong>Average:</strong> {timeComplexity.average}</span>}
            {timeComplexity.worst && <span><strong>Worst:</strong> {timeComplexity.worst}</span>}
          </div>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px' }}>
        {children}
      </div>

      {code && (
        <CodeBlock code={code} />
      )}
    </div>
  );
};

export default VisualizerContainer;
