import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Minus, RotateCcw } from 'lucide-react';

const queueCode = `class Queue {
  constructor(maxSize = 10) {
    this.items = [];
    this.maxSize = maxSize;
  }

  // Enqueue (Insert) element at the rear
  enqueue(element) {
    if (this.isFull()) {
      return "Queue Overflow";
    }
    this.items.push(element);
    return true;
  }

  // Dequeue (Delete) element from the front
  dequeue() {
    if (this.isEmpty()) {
      return "Queue Underflow";
    }
    return this.items.shift();
  }

  // View the front element
  front() {
    if (this.isEmpty()) return null;
    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  isFull() {
    return this.items.length >= this.maxSize;
  }
}`;

const QueueVisualizer = () => {
  const [queue, setQueue] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");
  const MAX_SIZE = 8;
  const [animatingIdx, setAnimatingIdx] = useState(-1);
  const [animatingType, setAnimatingType] = useState(""); // 'enqueue' or 'dequeue'

  const handleEnqueue = async () => {
    if (!inputValue.trim()) {
      setMessage("Please enter a value to enqueue");
      return;
    }
    if (queue.length >= MAX_SIZE) {
      setMessage("Queue Overflow! Maximum size reached.");
      return;
    }

    setAnimatingType('enqueue');
    setAnimatingIdx(queue.length);
    setMessage(`Enqueueing ${inputValue}...`);

    const newQueue = [...queue, inputValue];
    setQueue(newQueue);

    await new Promise(r => setTimeout(r, 600));
    setAnimatingIdx(-1);
    setMessage(`${inputValue} enqueued successfully.`);
    setInputValue("");
  };

  const handleDequeue = async () => {
    if (queue.length === 0) {
      setMessage("Queue Underflow! Queue is already empty.");
      return;
    }

    const dequeuedValue = queue[0];
    setAnimatingType('dequeue');
    setAnimatingIdx(0);
    setMessage(`Dequeueing ${dequeuedValue}...`);

    await new Promise(r => setTimeout(r, 600));
    const newQueue = queue.slice(1);
    setQueue(newQueue);
    setAnimatingIdx(-1);
    setMessage(`Dequeued ${dequeuedValue}.`);
  };

  const reset = () => {
    setQueue([]);
    setInputValue("");
    setMessage("");
    setAnimatingIdx(-1);
  };

  return (
    <VisualizerContainer
      title="Queue"
      description="A Queue is a linear data structure that follows the FIFO (First In First Out) principle. Elements are added to the rear (enqueue) and removed from the front (dequeue)."
      timeComplexity={{ best: "O(1) (Enqueue/Dequeue)", average: "O(1)", worst: "O(n) (Shift array)" }}
      code={queueCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Value</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="e.g. 10"
              style={{ width: '120px' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleEnqueue();
              }}
              disabled={animatingIdx !== -1}
            />
            <button
              className="btn btn-primary"
              onClick={handleEnqueue}
              disabled={animatingIdx !== -1 || queue.length >= MAX_SIZE}
            >
              <Plus size={16} /> Enqueue
            </button>
            <button
              className="btn btn-primary"
              onClick={handleDequeue}
              disabled={animatingIdx !== -1 || queue.length === 0}
              style={{ background: 'var(--warning)', color: '#000', boxShadow: '0 0 10px rgba(245, 158, 11, 0.3)' }}
            >
              <Minus size={16} /> Dequeue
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
        flexDirection: 'column',
        gap: '40px',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '50px 30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        overflowX: 'auto'
      }}>

        {/* Visual Queue Representation */}
        <div style={{ display: 'flex', position: 'relative', minWidth: `${MAX_SIZE * 60 + 100}px`, justifyContent: 'center' }}>

          <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', color: 'var(--warning)', fontWeight: 'bold' }}>
            Front ➔
          </div>

          <div style={{
            display: 'flex',
            borderTop: '4px solid var(--border)',
            borderBottom: '4px solid var(--border)',
            padding: '10px 0',
            width: `${MAX_SIZE * 60}px`
          }}>
            {Array.from({ length: MAX_SIZE }).map((_, i) => {
              const val = queue[i];
              const isAnimatingEnqueue = i === animatingIdx && animatingType === 'enqueue';
              const isAnimatingDequeue = i === 0 && animatingType === 'dequeue';

              if (val === undefined && !isAnimatingDequeue && !isAnimatingEnqueue) return <div key={i} style={{ width: '50px', margin: '0 5px' }}></div>;

              let style = {
                width: '50px',
                height: '50px',
                background: 'var(--bg-surface-hover)',
                margin: '0 5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '4px',
                color: 'var(--text-main)',
                fontWeight: 'bold',
                transform: 'translateX(0)',
                opacity: 1,
                transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              };

              if (i === 0 && !isAnimatingDequeue) {
                style.border = '2px solid var(--warning)';
                style.boxShadow = '0 0 10px rgba(245, 158, 11, 0.3)';
                style.background = 'rgba(245, 158, 11, 0.1)';
              }

              if (i === queue.length - 1 && queue.length > 1 && !isAnimatingEnqueue) {
                style.border = '2px solid var(--success)';
              }

              if (isAnimatingEnqueue) {
                style.transform = 'translateY(-50px)';
                style.opacity = 0;
                setTimeout(() => {
                  const el = document.getElementById(`queue-item-${i}`);
                  if (el) { el.style.transform = 'translateY(0)'; el.style.opacity = '1'; }
                }, 10);
              }

              if (isAnimatingDequeue) {
                // The element deleting is i=0 currently in queue array for animation
                style.transform = 'translateX(-80px)';
                style.opacity = 0;
              }

              return (
                <div key={i} id={`queue-item-${i}`} style={style}>
                  {val}
                </div>
              );
            })}
          </div>

          <div style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', color: 'var(--success)', fontWeight: 'bold' }}>
            ➔ Rear
          </div>

        </div>

      </div>
    </VisualizerContainer>
  );
};

export default QueueVisualizer;
