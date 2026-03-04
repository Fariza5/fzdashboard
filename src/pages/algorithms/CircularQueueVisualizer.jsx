import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Minus, RotateCcw } from 'lucide-react';

const circularQueueCode = `class CircularQueue {
  constructor(k) {
    this.queue = new Array(k);
    this.head = -1;
    this.tail = -1;
    this.size = k;
  }

  enQueue(value) {
    if (this.isFull()) return false;
    
    if (this.isEmpty()) {
      this.head = 0;
    }
    this.tail = (this.tail + 1) % this.size;
    this.queue[this.tail] = value;
    return true;
  }

  deQueue() {
    if (this.isEmpty()) return false;
    
    // If it's the last element
    if (this.head === this.tail) {
      this.head = -1;
      this.tail = -1;
      return true;
    }
    
    this.head = (this.head + 1) % this.size;
    return true;
  }

  Front() {
    if (this.isEmpty()) return -1;
    return this.queue[this.head];
  }

  Rear() {
    if (this.isEmpty()) return -1;
    return this.queue[this.tail];
  }

  isEmpty() {
    return this.head === -1;
  }

  isFull() {
    return ((this.tail + 1) % this.size) === this.head;
  }
}`;

const CircularQueueVisualizer = () => {
  const MAX_SIZE = 8;
  const [queue, setQueue] = useState(new Array(MAX_SIZE).fill(null));
  const [head, setHead] = useState(-1);
  const [tail, setTail] = useState(-1);
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");

  const [animatingIdx, setAnimatingIdx] = useState(-1);
  const [animatingType, setAnimatingType] = useState("");

  const isEmpty = head === -1;
  const isFull = ((tail + 1) % MAX_SIZE) === head;

  const handleEnqueue = async () => {
    if (!inputValue.trim()) {
      setMessage("Please enter a value to enqueue");
      return;
    }
    if (isFull) {
      setMessage("Queue Overflow! Circular Queue is full.");
      return;
    }

    let newHead = head;
    if (isEmpty) {
      newHead = 0;
    }
    const newTail = (tail + 1) % MAX_SIZE;

    setAnimatingType('enqueue');
    setAnimatingIdx(newTail);
    setMessage(`Enqueueing ${inputValue} at index ${newTail}...`);

    const newQueue = [...queue];
    newQueue[newTail] = inputValue;

    setHead(newHead);
    setTail(newTail);
    setQueue(newQueue);

    await new Promise(r => setTimeout(r, 600));
    setAnimatingIdx(-1);
    setMessage(`${inputValue} enqueued successfully.`);
    setInputValue("");
  };

  const handleDequeue = async () => {
    if (isEmpty) {
      setMessage("Queue Underflow! Circular Queue is empty.");
      return;
    }

    const dequeuedValue = queue[head];
    let newHead = head;
    let newTail = tail;

    setAnimatingType('dequeue');
    setAnimatingIdx(head);
    setMessage(`Dequeueing ${dequeuedValue} from index ${head}...`);

    await new Promise(r => setTimeout(r, 600));

    const newQueue = [...queue];
    newQueue[head] = null;

    if (head === tail) {
      // Last element
      newHead = -1;
      newTail = -1;
    } else {
      newHead = (head + 1) % MAX_SIZE;
    }

    setQueue(newQueue);
    setHead(newHead);
    setTail(newTail);
    setAnimatingIdx(-1);
    setMessage(`Dequeued ${dequeuedValue}.`);
  };

  const reset = () => {
    setQueue(new Array(MAX_SIZE).fill(null));
    setHead(-1);
    setTail(-1);
    setInputValue("");
    setMessage("");
    setAnimatingIdx(-1);
  };

  return (
    <VisualizerContainer
      title="Circular Queue"
      description="A Circular Queue is an extended version of a normal queue where the last element is connected to the first element. Thus forming a circle-like structure. This solves the problem of unutilized space in a normal queue array implementation."
      timeComplexity={{ best: "O(1) (Enqueue/Dequeue)", average: "O(1)", worst: "O(1)" }}
      code={circularQueueCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Value</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="e.g. 55"
              style={{ width: '120px' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleEnqueue();
              }}
              disabled={animatingIdx !== -1}
            />
            <button
              className="btn btn-primary"
              onClick={handleEnqueue}
              disabled={animatingIdx !== -1 || isFull}
            >
              <Plus size={16} /> Enqueue
            </button>
            <button
              className="btn btn-primary"
              onClick={handleDequeue}
              disabled={animatingIdx !== -1 || isEmpty}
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

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--warning)', borderRadius: '2px' }}></div> Front/Head
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--success)', borderRadius: '2px' }}></div> Rear/Tail
        </div>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '50px 30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        minHeight: '400px'
      }}>

        {/* Circular Representation using CSS */}
        <div style={{
          position: 'relative',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          border: '2px dashed var(--border-focus)'
        }}>
          {Array.from({ length: MAX_SIZE }).map((_, i) => {
            const angle = (i * (360 / MAX_SIZE)) * (Math.PI / 180);
            const radius = 150; // Half of width/height
            // Calculate absolute position (centered minus box half-width)
            const x = Math.sin(angle) * radius + radius - 30;
            const y = -Math.cos(angle) * radius + radius - 30;

            const val = queue[i];
            const isHead = i === head;
            const isTail = i === tail;
            const isAnimatingEnqueue = i === animatingIdx && animatingType === 'enqueue';
            const isAnimatingDequeue = i === animatingIdx && animatingType === 'dequeue';

            let style = {
              position: 'absolute',
              left: `${x}px`,
              top: `${y}px`,
              width: '60px',
              height: '60px',
              background: val !== null ? 'var(--bg-surface-hover)' : 'var(--bg-base)',
              border: val !== null ? '1px solid var(--primary-hover)' : '1px dashed var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              color: 'var(--text-main)',
              fontWeight: 'bold',
              transform: 'scale(1)',
              opacity: 1,
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            };

            if (isHead && !isAnimatingDequeue) {
              style.border = '3px solid var(--warning)';
              style.boxShadow = '0 0 15px rgba(245, 158, 11, 0.4)';
              if (isTail) {
                // Both head and tail (1 element) -> split colors
                style.border = '3px solid transparent';
                style.borderTopColor = 'var(--warning)';
                style.borderRightColor = 'var(--warning)';
                style.borderBottomColor = 'var(--success)';
                style.borderLeftColor = 'var(--success)';
              }
            } else if (isTail && !isAnimatingEnqueue) {
              style.border = '3px solid var(--success)';
              style.boxShadow = '0 0 15px rgba(16, 185, 129, 0.4)';
            }

            if (isAnimatingEnqueue || isAnimatingDequeue) {
              style.transform = 'scale(1.2)';
              if (isAnimatingDequeue) {
                style.opacity = 0;
                style.transform = 'scale(0)';
              }
            }

            return (
              <div key={i} id={`circular-item-${i}`} style={style}>
                {val !== null ? val : ''}

                {/* Visual Indicators for Head/Tail pointers */}
                {(isHead || isTail) && (
                  <div style={{
                    position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '60px', gap: '2px',
                    top: y < radius ? '-30px' : '65px',
                    fontSize: '0.7rem'
                  }}>
                    {isHead && <span style={{ color: 'var(--warning)', fontWeight: 'bold' }}>Front</span>}
                    {isTail && <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>Rear</span>}
                  </div>
                )}
                <span style={{
                  position: 'absolute', fontSize: '0.7rem', color: 'var(--text-muted)',
                  top: y < radius ? '65px' : '-20px'
                }}>
                  [{i}]
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </VisualizerContainer>
  );
};

export default CircularQueueVisualizer;
