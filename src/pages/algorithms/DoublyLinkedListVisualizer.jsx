import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Minus, RotateCcw } from 'lucide-react';

const doublyLinkedListCode = `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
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
    } else {
      this.tail.next = node;
      node.prev = this.tail;
      this.tail = node;
    }
    this.size++;
  }

  // Delete by value
  delete(data) {
    let current = this.head;

    while (current != null) {
      if (current.data === data) {
        if (current === this.head && current === this.tail) {
          this.head = null;
          this.tail = null;
        } else if (current === this.head) {
          this.head = current.next;
          this.head.prev = null;
        } else if (current === this.tail) {
          this.tail = current.prev;
          this.tail.next = null;
        } else {
          current.prev.next = current.next;
          current.next.prev = current.prev;
        }
        this.size--;
        return true;
      }
      current = current.next;
    }
    return false;
  }
}`;

const DoublyLinkedListVisualizer = () => {
  const [list, setList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");
  const MAX_SIZE = 6;

  const [animatingIdx, setAnimatingIdx] = useState(-1);
  const [animatingType, setAnimatingType] = useState("");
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

    // Animate jump to tail
    if (list.length > 0) {
      setHighlightedNodes([list.length - 1]);
      await new Promise(r => setTimeout(r, 600));
    }

    const newList = [...list, inputValue];
    setList(newList);
    setHighlightedNodes([newList.length - 1]);

    await new Promise(r => setTimeout(r, 600));
    setHighlightedNodes([]);
    setAnimatingIdx(-1);
    setMessage(`${inputValue} inserted successfully.`);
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
      setMessage(`Found ${inputValue}. Unlinking previous and next nodes...`);
      setHighlightedNodes([foundIdx, foundIdx - 1, foundIdx + 1].filter(n => n >= 0 && n < list.length));
      setAnimatingIdx(foundIdx);
      await new Promise(r => setTimeout(r, 800));

      const newList = list.filter((_, idx) => idx !== foundIdx);
      setList(newList);
      setMessage(`Deleted ${inputValue}.`);
    } else {
      setMessage(`Value ${inputValue} not found in the list.`);
    }

    setHighlightedNodes([]);
    setAnimatingIdx(-1);
    setInputValue("");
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
      title="Doubly Linked List"
      description="A Doubly Linked List is a variation of linked list in which navigation is possible in both ways, either forward and backward easily as compared to Single Linked List. Every node contains a pointer to the previous node as well as the next node."
      timeComplexity={{ best: "O(1) (Insert Head/Tail)", average: "O(n) (Search/Delete)", worst: "O(n)" }}
      code={doublyLinkedListCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Value</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="e.g. 20"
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
        padding: '50px 30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        overflowX: 'auto',
        minHeight: '250px'
      }}>

        {list.length === 0 ? (
          <div style={{ margin: '0 auto', color: 'var(--text-muted)' }}>List is empty. Insert a node to start.</div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center' }}>

            <div style={{ marginRight: '15px', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'monospace' }}>
              null ←
            </div>

            {list.map((val, i) => {
              const isHighlighted = highlightedNodes.includes(i);
              const isDeleting = i === animatingIdx && animatingType === 'delete';

              let nodeStyle = {
                display: 'flex',
                width: '130px',
                height: '50px',
                border: '2px solid var(--border)',
                borderRadius: '8px',
                background: 'var(--bg-surface)',
                transition: 'all 0.3s ease',
                transform: 'scale(1)',
                opacity: 1
              };

              if (isHighlighted) {
                nodeStyle.border = '2px solid var(--primary)';
                nodeStyle.boxShadow = '0 0 15px var(--primary-glow)';
                nodeStyle.transform = 'scale(1.1)';
                nodeStyle.zIndex = 10;
              }

              if (isDeleting) {
                nodeStyle.transform = 'scale(0) translateY(-50px)';
                nodeStyle.opacity = 0;
              }

              return (
                <div key={`${i}-${val}`} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    {i === 0 && <span style={{ color: 'var(--warning)', fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '5px' }}>Head</span>}
                    {i === list.length - 1 && <span style={{ color: 'var(--success)', fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '5px' }}>Tail</span>}

                    <div style={nodeStyle}>
                      <div style={{
                        width: '25px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--bg-surface-hover)',
                        borderRadius: '6px 0 0 6px',
                        borderRight: '1px solid var(--border)',
                        fontSize: '0.8rem'
                      }}>
                        p
                      </div>
                      <div style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-main)',
                        fontWeight: 'bold',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {val}
                      </div>
                      <div style={{
                        width: '25px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--bg-surface-hover)',
                        borderRadius: '0 6px 6px 0',
                        borderLeft: '1px solid var(--border)',
                        fontSize: '0.8rem'
                      }}>
                        n
                      </div>
                    </div>
                  </div>

                  {i < list.length - 1 && (
                    <div style={{
                      width: '50px',
                      height: '20px',
                      position: 'relative',
                      opacity: isDeleting ? 0 : 1,
                      margin: '0 5px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}>
                      {/* Next arrow -> */}
                      <div style={{ width: '100%', height: '2px', background: isHighlighted && highlightedNodes.includes(i + 1) ? 'var(--primary)' : 'var(--text-muted)', position: 'relative' }}>
                        <div style={{ position: 'absolute', right: '-2px', top: '-4px', borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: `5px solid ${isHighlighted && highlightedNodes.includes(i + 1) ? 'var(--primary)' : 'var(--text-muted)'}` }}></div>
                      </div>
                      {/* <- Prev arrow */}
                      <div style={{ width: '100%', height: '2px', background: isHighlighted && highlightedNodes.includes(i + 1) ? 'var(--primary)' : 'var(--text-muted)', position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-2px', top: '-4px', borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderRight: `5px solid ${isHighlighted && highlightedNodes.includes(i + 1) ? 'var(--primary)' : 'var(--text-muted)'}` }}></div>
                      </div>
                    </div>
                  )}

                  {i === list.length - 1 && (
                    <div style={{ marginLeft: '15px', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'monospace', opacity: isDeleting ? 0 : 1 }}>
                      → null
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </VisualizerContainer>
  );
};

export default DoublyLinkedListVisualizer;
