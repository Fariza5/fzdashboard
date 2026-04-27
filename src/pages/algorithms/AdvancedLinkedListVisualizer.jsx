import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const codeSnippet = `// Reverse Linked List
function reverseList(head) {
  let prev = null;
  let current = head;
  while (current !== null) {
    let nextTemp = current.next;
    current.next = prev;
    prev = current;
    current = nextTemp;
  }
  return prev;
}

// Cycle Detection (Floyd's Tortoise & Hare)
function hasCycle(head) {
  if (!head || !head.next) return false;
  let slow = head;
  let fast = head.next;
  while (slow !== fast) {
    if (!fast || !fast.next) return false;
    slow = slow.next;
    fast = fast.next.next;
  }
  return true;
}`;

const AdvancedLinkedListVisualizer = () => {
  const [activeTab, setActiveTab] = useState('reverse'); // 'reverse' or 'cycle'
  const [message, setMessage] = useState('Click Play to start the visualization.');
  const [isAnimating, setIsAnimating] = useState(false);

  // Reversing state
  const initialReverseNodes = [1, 2, 3, 4, 5];
  const [reverseNodes, setReverseNodes] = useState(initialReverseNodes);
  const [reversePointers, setReversePointers] = useState([true, true, true, true, false]); // true = right, false = none/left
  const [currIdx, setCurrIdx] = useState(-1);
  const [prevIdx, setPrevIdx] = useState(-1);

  // Cycle state
  const initialCycleNodes = [10, 20, 30, 40, 50];
  const [slowIdx, setSlowIdx] = useState(-1);
  const [fastIdx, setFastIdx] = useState(-1);

  const reset = () => {
    setReverseNodes(initialReverseNodes);
    setReversePointers([true, true, true, true, false]);
    setCurrIdx(-1);
    setPrevIdx(-1);
    setSlowIdx(-1);
    setFastIdx(-1);
    setMessage('Click Play to start the visualization.');
    setIsAnimating(false);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    reset();
  };

  const animateReverse = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    reset();

    let currentPointers = [...reversePointers];
    
    setMessage('Starting reversal... prev = null, current = head');
    for (let i = 0; i < reverseNodes.length; i++) {
      setCurrIdx(i);
      setPrevIdx(i - 1);
      
      await new Promise(r => setTimeout(r, 1000));
      
      setMessage(`Reversing pointer for node ${reverseNodes[i]}`);
      currentPointers[i] = false; // flip pointer
      setReversePointers([...currentPointers]);
      
      await new Promise(r => setTimeout(r, 800));
    }
    
    setCurrIdx(-1);
    setPrevIdx(reverseNodes.length - 1);
    setMessage('Reversal complete! The tail is now the head.');
    setIsAnimating(false);
  };

  const animateCycle = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    reset();

    setMessage('Starting cycle detection (Tortoise and Hare)...');
    
    // Hardcoded path for visualization (cycle at node 3)
    let s = 0;
    let f = 0;
    
    const maxSteps = 6;
    for(let step=0; step <= maxSteps; step++) {
      setSlowIdx(s);
      setFastIdx(f);
      
      if(step > 0 && s === f) {
        setMessage(`Cycle detected! Tortoise and Hare met at node ${initialCycleNodes[s]}`);
        break;
      }

      setMessage(`Tortoise at node ${initialCycleNodes[s]}, Hare at node ${initialCycleNodes[f]}`);
      await new Promise(r => setTimeout(r, 1500));

      s = s + 1;
      if (s > 4) s = 2; // Cycle back to index 2 (node 30)
      
      f = f + 2;
      if (f > 4) {
        // cycle math: if 5 -> 2, if 6 -> 3
        f = f - 5 + 2;
      }
    }
    
    setIsAnimating(false);
  };

  return (
    <VisualizerContainer
      title="Advanced Linked List Operations"
      description="Visualizing advanced algorithms on Linked Lists: Reversal (O(N) time, O(1) space) and Cycle Detection using Floyd's Tortoise and Hare algorithm."
      timeComplexity={{ best: "O(1)", average: "O(n)", worst: "O(n)" }}
      code={codeSnippet}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Select Operation</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              className={`btn ${activeTab === 'reverse' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => handleTabChange('reverse')}
              disabled={isAnimating}
            >
              Reverse List
            </button>
            <button 
              className={`btn ${activeTab === 'cycle' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => handleTabChange('cycle')}
              disabled={isAnimating}
            >
              Cycle Detection
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Controls</label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              className="btn btn-primary"
              onClick={activeTab === 'reverse' ? animateReverse : animateCycle}
              disabled={isAnimating}
            >
              <Play size={16} /> Play Animation
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={isAnimating}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: 'var(--text-main)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        minHeight: '250px',
        position: 'relative'
      }}>
        
        {activeTab === 'reverse' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {reverseNodes.map((val, i) => (
              <React.Fragment key={i}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                  {currIdx === i && <span style={{ color: 'var(--warning)', position: 'absolute', top: '-25px' }}>Curr</span>}
                  {prevIdx === i && <span style={{ color: 'var(--success)', position: 'absolute', bottom: '-25px' }}>Prev</span>}
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: currIdx === i ? 'var(--warning)' : prevIdx === i ? 'var(--success)' : 'var(--bg-surface)',
                    border: '2px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '1.2rem',
                    transition: 'all 0.4s'
                  }}>
                    {val}
                  </div>
                </div>
                {i < reverseNodes.length - 1 && (
                  <div style={{ width: '40px', textAlign: 'center', fontSize: '1.5rem', color: 'var(--text-muted)', transition: 'all 0.4s' }}>
                    {reversePointers[i] ? '→' : '←'}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {activeTab === 'cycle' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px', position: 'relative' }}>
            {initialCycleNodes.map((val, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                {slowIdx === i && <span style={{ color: 'var(--success)', position: 'absolute', top: '-25px', fontWeight: 'bold' }}>🐢</span>}
                {fastIdx === i && <span style={{ color: 'var(--warning)', position: 'absolute', bottom: '-25px', fontWeight: 'bold' }}>🐇</span>}
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: (slowIdx === i && fastIdx === i && i !== -1) ? 'var(--danger)' : 'var(--bg-surface)',
                  border: '2px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  boxShadow: (slowIdx === i && fastIdx === i && i !== -1) ? '0 0 15px var(--danger)' : 'none'
                }}>
                  {val}
                </div>
                {i < initialCycleNodes.length - 1 && (
                  <span style={{ position: 'absolute', right: '-25px', top: '20px', color: 'var(--text-muted)' }}>→</span>
                )}
              </div>
            ))}
            
            {/* Cycle indicator arrow */}
            <svg style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, pointerEvents: 'none', zIndex: 0 }}>
              <path d="M 390 60 Q 250 150 210 60" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="5,5" />
              <polygon points="210,60 215,70 205,70" fill="var(--text-muted)" />
            </svg>
          </div>
        )}

      </div>
    </VisualizerContainer>
  );
};

export default AdvancedLinkedListVisualizer;
