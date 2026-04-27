import React, { useState } from 'react';
import CodeBlock from './CodeBlock';
import { Clock, BookOpen, Code, Layers, Briefcase } from 'lucide-react';

const VisualizerContainer = ({ title, description, timeComplexity, spaceComplexity, useCases, theory, children, code }) => {
  const [activeTab, setActiveTab] = useState('theory');

  return (
    <div className="content-wrapper">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          {title}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '800px' }}>
          {description}
        </p>
      </div>

      {/* Main Visualization Area */}
      <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}>
        <h3 style={{ marginBottom: '20px', color: 'var(--text-main)', fontSize: '1.2rem', borderBottom: '1px solid var(--border)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={20} className="text-primary" /> Interactive Visualization
        </h3>
        {children}
      </div>

      {/* Tabs navigation */}
      <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid var(--border)', marginBottom: '24px', paddingBottom: '8px' }}>
        <button
          onClick={() => setActiveTab('theory')}
          style={{ background: 'none', border: 'none', padding: '8px 16px', cursor: 'pointer', fontSize: '1rem', fontWeight: 600, color: activeTab === 'theory' ? 'var(--primary)' : 'var(--text-muted)', borderBottom: activeTab === 'theory' ? '2px solid var(--primary)' : 'none', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}
        >
          <BookOpen size={18} /> Theory & Complexity
        </button>
        {useCases && useCases.length > 0 && (
          <button
            onClick={() => setActiveTab('usecases')}
            style={{ background: 'none', border: 'none', padding: '8px 16px', cursor: 'pointer', fontSize: '1rem', fontWeight: 600, color: activeTab === 'usecases' ? 'var(--accent)' : 'var(--text-muted)', borderBottom: activeTab === 'usecases' ? '2px solid var(--accent)' : 'none', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}
          >
            <Briefcase size={18} /> Use Cases
          </button>
        )}
        {code && (
          <button
            onClick={() => setActiveTab('code')}
            style={{ background: 'none', border: 'none', padding: '8px 16px', cursor: 'pointer', fontSize: '1rem', fontWeight: 600, color: activeTab === 'code' ? 'var(--warning)' : 'var(--text-muted)', borderBottom: activeTab === 'code' ? '2px solid var(--warning)' : 'none', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}
          >
            <Code size={18} /> Code Implementation
          </button>
        )}
      </div>

      {/* Tabs Content */}
      <div className="tab-content" style={{ minHeight: '300px' }}>
        {activeTab === 'theory' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '24px' }}>
              {timeComplexity && (
                <div className="glass-panel" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--warning)', marginBottom: '16px' }}>
                    <Clock size={18} />
                    <span style={{ fontWeight: 600, fontSize: '0.95rem', textTransform: 'uppercase' }}>Time Complexity</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                    {timeComplexity.best && <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--text-muted)' }}>Best Case:</span> <strong>{timeComplexity.best}</strong></div>}
                    {timeComplexity.average && <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--text-muted)' }}>Average Case:</span> <strong>{timeComplexity.average}</strong></div>}
                    {timeComplexity.worst && <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--text-muted)' }}>Worst Case:</span> <strong>{timeComplexity.worst}</strong></div>}
                  </div>
                </div>
              )}

              {spaceComplexity && (
                <div className="glass-panel" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success)', marginBottom: '16px' }}>
                    <Layers size={18} />
                    <span style={{ fontWeight: 600, fontSize: '0.95rem', textTransform: 'uppercase' }}>Space Complexity</span>
                  </div>
                  <div style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Auxiliary Space:</span>
                      <strong>{spaceComplexity}</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {theory && (
              <div className="glass-panel" style={{ padding: '24px' }}>
                <h3 style={{ marginBottom: '16px', color: 'var(--primary)', fontSize: '1.2rem' }}>Theoretical Explanation</h3>
                <div style={{ color: 'var(--text-main)', lineHeight: 1.7, fontSize: '1rem', whiteSpace: 'pre-line' }}>
                  {theory}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'usecases' && useCases && useCases.length > 0 && (
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '16px', color: 'var(--accent)', fontSize: '1.2rem' }}>Real-World Use Cases</h3>
            <ul style={{ color: 'var(--text-main)', lineHeight: 1.8, paddingLeft: '20px', fontSize: '1.05rem' }}>
              {useCases.map((useCase, idx) => (
                <li key={idx} style={{ marginBottom: '12px' }}>{useCase}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'code' && code && (
          <div style={{ marginTop: '0px' }}>
            <CodeBlock code={code} />
          </div>
        )}
      </div>

    </div>
  );
};

export default VisualizerContainer;
