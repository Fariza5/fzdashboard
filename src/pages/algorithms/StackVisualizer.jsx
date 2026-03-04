import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Minus, RotateCcw } from 'lucide-react';

const stackCode = `class Stack {
  constructor(maxSize = 10) {
    this.items = [];
    this.maxSize = maxSize;
  }

  // Push (Insert) element to the top
  push(element) {
    if (this.isFull()) {
      return "Stack Overflow";
    }
    this.items.push(element);
    return true;
  }

  // Pop (Delete) element from the top
  pop() {
    if (this.isEmpty()) {
      return "Stack Underflow";
    }
    return this.items.pop();
  }

  // View the top element
  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  isFull() {
    return this.items.length >= this.maxSize;
  }
}`;

const StackVisualizer = () => {
  const [stack, setStack] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");
  const MAX_SIZE = 8;
  const [animatingIdx, setAnimatingIdx] = useState(-1);
  const [animatingType, setAnimatingType] = useState(""); // 'push' or 'pop'

  const handlePush = async () => {
    if (!inputValue.trim()) {
      setMessage("Please enter a value to push");
      return;
    }
    if (stack.length >= MAX_SIZE) {
      setMessage("Stack Overflow! Maximum size reached.");
      return;
    }

    setAnimatingType('push');
    setAnimatingIdx(stack.length);
    setMessage(`Pushing ${inputValue} to stack...`);

    // Create intermediate state for animation
    const newStack = [...stack, inputValue];
    setStack(newStack);

    await new Promise(r => setTimeout(r, 600));
    setAnimatingIdx(-1);
    setMessage(`${inputValue} pushed successfully.`);
    setInputValue("");
  };

  const handlePop = async () => {
    if (stack.length === 0) {
      setMessage("Stack Underflow! Stack is already empty.");
      return;
    }

    const poppedValue = stack[stack.length - 1];
    setAnimatingType('pop');
    setAnimatingIdx(stack.length - 1);
    setMessage(`Popping ${poppedValue} from stack...`);

    await new Promise(r => setTimeout(r, 600));
    const newStack = stack.slice(0, -1);
    setStack(newStack);
    setAnimatingIdx(-1);
    setMessage(`Popped ${poppedValue}.`);
  };

  const reset = () => {
    setStack([]);
    setInputValue("");
    setMessage("");
    setAnimatingIdx(-1);
  };

  return (
    <VisualizerContainer
      title="Stack"
      description="A stack is a linear data structure that follows the LIFO (Last In First Out) principle. Elements can be added (push) and removed (pop) only from the top of the stack."
      timeComplexity={{ best: "O(1) (Push/Pop)", average: "O(1)", worst: "O(1)" }}
      code={stackCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Value</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="e.g. 42"
              style={{ width: '120px' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handlePush();
              }}
              disabled={animatingIdx !== -1}
            />
            <button
              className="btn btn-primary"
              onClick={handlePush}
              disabled={animatingIdx !== -1 || stack.length >= MAX_SIZE}
            >
              <Plus size={16} /> Push
            </button>
            <button
              className="btn btn-primary"
              onClick={handlePop}
              disabled={animatingIdx !== -1 || stack.length === 0}
              style={{ background: 'var(--danger)', boxShadow: '0 0 10px rgba(239, 68, 68, 0.3)' }}
            >
              <Minus size={16} /> Pop
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={animatingIdx !== -1}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: message.includes('Overflow') || message.includes('Underflow') ? 'var(--danger)' : 'var(--success)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{
        display: 'flex',
        gap: '40px',
        justifyContent: 'center',
        alignItems: 'flex-end',
        padding: '30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        minHeight: '400px'
      }}>
        {/* Visual Stack Representation */}
        <div style={{
          width: '120px',
          height: `${MAX_SIZE * 45 + 10}px`,
          borderLeft: '4px solid var(--border)',
          borderRight: '4px solid var(--border)',
          borderBottom: '4px solid var(--border)',
          borderBottomLeftRadius: '8px',
          borderBottomRightRadius: '8px',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column-reverse',
          alignItems: 'center',
          paddingBottom: '5px'
        }}>
          {Array.from({ length: MAX_SIZE }).map((_, i) => {
            const val = stack[i];
            const isTop = (i === stack.length - 1) && animatingType === '' && animatingIdx === -1;
            const isAnimatingPush = i === animatingIdx && animatingType === 'push';
            const isAnimatingPop = i === animatingIdx && animatingType === 'pop';

            if (val === undefined && !isAnimatingPop) return <div key={i} style={{ height: '40px', margin: '2px 0' }}></div>;

            let style = {
              width: '90%',
              height: '40px',
              background: 'var(--bg-surface-hover)',
              margin: '2px 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '4px',
              color: 'var(--text-main)',
              fontWeight: 'bold',
              transform: 'translateY(0)',
              opacity: 1,
              transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            };

            if (isTop) {
              style.border = '2px solid var(--primary)';
              style.boxShadow = '0 0 10px var(--primary-glow)';
              style.background = 'rgba(59, 130, 246, 0.2)';
            }

            if (isAnimatingPush) {
              style.transform = 'translateY(-100px)';
              style.opacity = 0;
              // Trigger reflow to animate in
              setTimeout(() => {
                const el = document.getElementById(`stack-item-${i}`);
                if (el) { el.style.transform = 'translateY(0)'; el.style.opacity = '1'; }
              }, 10);
            }

            if (isAnimatingPop) {
              style.transform = 'translateY(-100px)';
              style.opacity = 0;
              style.background = 'var(--danger)';
            }

            return (
              <div key={i} id={`stack-item-${i}`} style={style}>
                {val}
                {(isTop || isAnimatingPush) && <span style={{ position: 'absolute', right: '-40px', fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'normal' }}>Top</span>}
              </div>
            );
          })}
        </div>

        {/* Array state representation */}
        <div style={{ alignSelf: 'center', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h4 style={{ color: 'var(--text-muted)' }}>Array state (array.length = {stack.length})</h4>
          <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
            {Array.from({ length: MAX_SIZE }).map((_, i) => {
              const val = stack[i];
              return (
                <div key={i} style={{
                  width: '45px',
                  height: '45px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRight: i < MAX_SIZE - 1 ? '1px solid var(--border)' : 'none',
                  background: val !== undefined ? 'var(--bg-surface-hover)' : 'var(--bg-base)',
                  color: 'var(--text-main)',
                  position: 'relative'
                }}>
                  {val !== undefined ? val : ''}
                  <span style={{ position: 'absolute', top: '-20px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{i}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </VisualizerContainer>
  );
};

export default StackVisualizer;
