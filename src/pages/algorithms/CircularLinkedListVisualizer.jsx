import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Minus, Search, RotateCcw } from 'lucide-react';

const circularLinkedListCode = `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  // Insert at the end
  insert(data) {
    let node = new Node(data);

    if (!this.head) {
      this.head = node;
      this.tail = node;
      node.next = this.head; // Point to itself
    } else {
      this.tail.next = node;
      this.tail = node;
      this.tail.next = this.head; // Maintain circularity
    }
    this.size++;
  }

  // Delete by value
  delete(data) {
    if (!this.head) return false;

    let current = this.head;
    let previous = this.tail; // In circular, prev of head is tail

    do {
      if (current.data === data) {
        if (current === this.head && current === this.tail) {
          this.head = null;
          this.tail = null;
        } else if (current === this.head) {
          this.head = current.next;
          this.tail.next = this.head;
        } else if (current === this.tail) {
          this.tail = previous;
          this.tail.next = this.head;
        } else {
          previous.next = current.next;
        }
        this.size--;
        return true;
      }
      previous = current;
      current = current.next;
    } while (current !== this.head);

    return false;
  }
}`;

const CircularLinkedListVisualizer = () => {
  const [list, setList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");
  const MAX_SIZE = 6;

  const [animatingIdx, setAnimatingIdx] = useState(-1);
  const [animatingType, setAnimatingType] = useState(""); // 'insert', 'delete', 'search'
  const [highlightedNodes, setHighlightedNodes] = useState([]);

  const handleInsert = async () => {
    if (!inputValue.trim()) {
      setMessage("Please enter a value to insert");
      return;
    }
    if (list.length >= MAX_SIZE) {
      setMessage("List is full (maximum size reached for visualization).");
      return;
    }

    setAnimatingType('insert');
    setMessage(`Inserting ${inputValue}...`);

    // Animate traversal to the end 
    if (list.length > 0) {
      for (let i = 0; i < list.length; i++) {
        setHighlightedNodes([i]);
        await new Promise(r => setTimeout(r, 400));
      }
    }

    const newList = [...list, inputValue];
    setList(newList);
    setHighlightedNodes([newList.length - 1]);

    await new Promise(r => setTimeout(r, 600));
    setHighlightedNodes([]);
    setAnimatingIdx(-1);
    setMessage(`${inputValue} inserted successfully. Tail points back to Head.`);
    setInputValue("");
    setAnimatingType("");
  };

  const handleDelete = async () => {
    if (!inputValue.trim()) {
      setMessage("Please enter a value to delete");
      return;
    }
    if (list.length === 0) {
      setMessage("List is empty.");
      return;
    }

    setAnimatingType('delete');
    setMessage(`Searching to delete ${inputValue}...`);

    let foundIdx = -1;
    for (let i = 0; i < list.length; i++) {
      setHighlightedNodes([i]);
      await new Promise(r => setTimeout(r, 500));
      if (list[i] === inputValue) {
        foundIdx = i;
        break;
      }
    }

    if (foundIdx !== -1) {
      setMessage(`Found ${inputValue}. Unlinking node...`);
      setAnimatingIdx(foundIdx); // Used to trigger hide animation
      await new Promise(r => setTimeout(r, 600));

      const newList = list.filter((_, idx) => idx !== foundIdx);
      setList(newList);
      setMessage(`Deleted ${inputValue}.`);
    } else {
      setMessage(`Value ${inputValue} not found after full circular traverse.`);
    }

    setHighlightedNodes([]);
    setAnimatingIdx(-1);
    setInputValue("");
    setAnimatingType("");
  };

  const handleSearch = async () => {
    if (!inputValue.trim()) {
      setMessage("Please enter a value to search");
      return;
    }
    if (list.length === 0) {
      setMessage("List is empty.");
      return;
    }

    setAnimatingType('search');
    setMessage(`Searching for ${inputValue}...`);

    let foundIdx = -1;
    for (let i = 0; i < list.length; i++) {
      setHighlightedNodes([i]);
      await new Promise(r => setTimeout(r, 600));
      if (list[i] === inputValue) {
        foundIdx = i;
        break;
      }
    }

    if (foundIdx !== -1) {
      setMessage(`Value ${inputValue} found at position ${foundIdx}.`);
      setHighlightedNodes([foundIdx]);
    } else {
      setMessage(`Value ${inputValue} not found after checking all nodes.`);
      setHighlightedNodes([]);
    }
    setAnimatingType("");
  };

  const reset = () => {
    setList([]);
    setInputValue("");
    setMessage("");
    setAnimatingIdx(-1);
    setHighlightedNodes([]);
  };

  return (
    <VisualizerContainer
      title="Circular Linked List"
      description="A Circular Linked List is a variation of Linked list in which the first element points to the last element and the last element points to the first element, forming a circular loop."
      timeComplexity={{ best: "O(1)", average: "O(n)", worst: "O(n)" }}
      code={circularLinkedListCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Value</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="e.g. 33"
              style={{ width: '120px' }}
              disabled={animatingType !== ""}
            />
            <button
              className="btn btn-primary"
              onClick={handleInsert}
              disabled={animatingType !== "" || list.length >= MAX_SIZE}
            >
              <Plus size={16} /> Insert
            </button>
            <button
              className="btn btn-primary"
              onClick={handleDelete}
              disabled={animatingType !== "" || list.length === 0}
              style={{ background: 'var(--danger)', boxShadow: '0 0 10px rgba(239, 68, 68, 0.3)' }}
            >
              <Minus size={16} /> Delete
            </button>
            <button
              className="btn btn-primary"
              onClick={handleSearch}
              disabled={animatingType !== "" || list.length === 0}
              style={{ background: 'var(--accent)', boxShadow: '0 0 10px rgba(139, 92, 246, 0.3)' }}
            >
              <Search size={16} /> Search
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={animatingType !== ""}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: message.includes('not found') || message.includes('full') || message.includes('empty') ? 'var(--warning)' : 'var(--success)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        overflowX: 'auto',
        minHeight: '400px',
        position: 'relative'
      }}>

        {list.length === 0 ? (
          <div style={{ color: 'var(--text-muted)' }}>List is empty. Insert a node to start.</div>
        ) : (
          <div style={{ position: 'relative', width: '100%', maxWidth: '800px', height: '200px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

            {/* Draw nodes in a circle */}
            {list.map((val, i) => {
              const isHighlighted = highlightedNodes.includes(i);
              const isDeleting = i === animatingIdx && animatingType === 'delete';

              // Calculate position on a circle
              const angle = (i * (360 / list.length)) * (Math.PI / 180) - Math.PI / 2; // Start at top
              const radiusX = list.length === 1 ? 0 : list.length === 2 ? 100 : Math.min(250, list.length * 40);
              const radiusY = list.length === 1 ? 0 : list.length === 2 ? 0 : Math.min(150, list.length * 25);

              const x = Math.cos(angle) * radiusX;
              const y = Math.sin(angle) * radiusY;

              let nodeStyle = {
                position: 'absolute',
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%) scale(1)',
                display: 'flex',
                width: '100px',
                height: '50px',
                border: '2px solid var(--border)',
                borderRadius: '8px',
                background: 'var(--bg-surface)',
                transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                opacity: 1,
                zIndex: isHighlighted ? 10 : 2
              };

              if (isHighlighted) {
                nodeStyle.border = '2px solid var(--primary)';
                nodeStyle.boxShadow = '0 0 15px var(--primary-glow)';
                nodeStyle.transform = 'translate(-50%, -50%) scale(1.1)';
              }

              if (animatingType === 'search' && !isHighlighted && message.includes('found at position')) {
                if (!highlightedNodes.includes(i)) {
                  nodeStyle.opacity = 0.5;
                } else {
                  nodeStyle.border = '2px solid var(--success)';
                  nodeStyle.boxShadow = '0 0 15px rgba(16, 185, 129, 0.4)';
                }
              }

              if (isDeleting) {
                nodeStyle.transform = 'translate(-50%, -50%) scale(0)';
                nodeStyle.opacity = 0;
              }

              // Calculate arrow path to NEXT node
              const nextIdx = (i + 1) % list.length;
              const nextAngle = (nextIdx * (360 / list.length)) * (Math.PI / 180) - Math.PI / 2;
              const nextX = Math.cos(nextAngle) * radiusX;
              const nextY = Math.sin(nextAngle) * radiusY;

              const dx = nextX - x;
              const dy = nextY - y;
              const distance = Math.sqrt(dx * dx + dy * dy);
              const rotation = Math.atan2(dy, dx) * (180 / Math.PI);

              // Don't draw self-loop if 1 element, or handle it specially if wanted. We'll simplify.
              const showArrow = list.length > 1;
              const isHighlightingEdge = isHighlighted && highlightedNodes.includes(nextIdx) || (isHighlighted && i === list.length - 1 && highlightedNodes.includes(0));

              return (
                <React.Fragment key={`${i}-${val}`}>

                  {/* Edges */}
                  {showArrow && (
                    <div style={{
                      position: 'absolute',
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      width: `${distance - 60}px`, // subtract node width approx
                      height: '2px',
                      background: isHighlightingEdge ? 'var(--primary)' : 'var(--text-muted)',
                      transformOrigin: '0 50%',
                      transform: `translate(30px, 0) rotate(${rotation}deg)`, // offset from center
                      zIndex: 1,
                      transition: 'background 0.3s ease',
                      opacity: isDeleting ? 0 : 1
                    }}>
                      {/* Arrow head */}
                      <div style={{
                        position: 'absolute',
                        right: 0,
                        top: '-4px',
                        borderTop: '5px solid transparent',
                        borderBottom: '5px solid transparent',
                        borderLeft: `6px solid ${isHighlightingEdge ? 'var(--primary)' : 'var(--text-muted)'}`,
                        transition: 'border-left-color 0.3s'
                      }} />
                    </div>
                  )}

                  {/* Node */}
                  <div style={nodeStyle}>
                    <div style={{ position: 'absolute', top: '-25px', width: '100%', textAlign: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>
                      {i === 0 ? <span style={{ color: 'var(--warning)' }}>Head</span> : i === list.length - 1 ? <span style={{ color: 'var(--success)' }}>Tail</span> : ''}
                    </div>
                    <div style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRight: '1px solid var(--border)',
                      color: 'var(--text-main)',
                      fontWeight: 'bold',
                      overflow: 'hidden'
                    }}>
                      {val}
                    </div>
                    <div style={{
                      width: '30px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'var(--bg-surface-hover)',
                      borderRadius: '0 6px 6px 0',
                      fontSize: '0.9rem'
                    }}>
                      •
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>
    </VisualizerContainer>
  );
};

export default CircularLinkedListVisualizer;
