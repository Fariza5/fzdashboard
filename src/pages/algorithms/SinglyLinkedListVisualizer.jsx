import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Minus, Search, RotateCcw } from 'lucide-react';

const singlyLinkedListCode = `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  // Insert at the end
  insert(data) {
    let node = new Node(data);
    let current;

    if (!this.head) {
      this.head = node;
    } else {
      current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = node;
    }
    this.size++;
  }

  // Delete by value
  delete(data) {
    let current = this.head;
    let previous = null;

    while (current != null) {
      if (current.data === data) {
        if (previous == null) {
          this.head = current.next; // Remove head
        } else {
          previous.next = current.next; // Bypass the node
        }
        this.size--;
        return true; // Deleted successfully
      }
      previous = current;
      current = current.next;
    }
    return false; // Not found
  }

  // Search by value
  search(data) {
    let current = this.head;
    while (current != null) {
      if (current.data === data) {
        return true;
      }
      current = current.next;
    }
    return false;
  }
}`;

const SinglyLinkedListVisualizer = () => {
  const [list, setList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");
  const MAX_SIZE = 8;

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

    // Animate traversal to the end if list is not empty
    for (let i = 0; i < list.length; i++) {
      setHighlightedNodes([i]);
      await new Promise(r => setTimeout(r, 400));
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
      setMessage(`Found ${inputValue}. Deleting node...`);
      setAnimatingIdx(foundIdx); // Used to trigger hide animation
      await new Promise(r => setTimeout(r, 600));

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
      setHighlightedNodes([foundIdx]); // Keep it highlighted
    } else {
      setMessage(`Value ${inputValue} not found.`);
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
      title="Singly Linked List"
      description="A Singly Linked List is a linear data structure wherein each element is a separate object, called a node. Each node contains data and a reference (link) to the next node in the sequence."
      timeComplexity={{ best: "O(1) (Insert Head)", average: "O(n) (Search/Delete)", worst: "O(n)" }}
      code={singlyLinkedListCode}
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
            <div style={{
              marginRight: '20px',
              color: 'var(--warning)',
              fontWeight: 'bold',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              Head
              <span style={{ fontSize: '1.2rem', marginTop: '5px' }}>↓</span>
            </div>

            {list.map((val, i) => {
              const isHighlighted = highlightedNodes.includes(i);
              const isDeleting = i === animatingIdx && animatingType === 'delete';

              let nodeStyle = {
                display: 'flex',
                width: '100px',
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

              if (animatingType === 'search' && !isHighlighted && message.includes('found at position')) {
                if (!highlightedNodes.includes(i)) {
                  nodeStyle.opacity = 0.5;
                } else {
                  nodeStyle.border = '2px solid var(--success)';
                  nodeStyle.boxShadow = '0 0 15px rgba(16, 185, 129, 0.4)';
                }
              }

              if (isDeleting) {
                nodeStyle.transform = 'scale(0)';
                nodeStyle.opacity = 0;
              }

              return (
                <div key={`${i}-${val}`} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={nodeStyle}>
                    <div style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRight: '1px solid var(--border)',
                      color: 'var(--text-main)',
                      fontWeight: 'bold',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {val}
                    </div>
                    <div style={{
                      width: '30px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'var(--bg-surface-hover)',
                      borderRadius: '0 6px 6px 0'
                    }}>
                      •
                    </div>
                  </div>

                  {i < list.length - 1 && (
                    <div style={{
                      width: '40px',
                      height: '2px',
                      background: isHighlighted && highlightedNodes.includes(i + 1) ? 'var(--primary)' : 'var(--text-muted)',
                      position: 'relative',
                      transition: 'background 0.3s ease',
                      opacity: isDeleting ? 0 : 1
                    }}>
                      <div style={{
                        position: 'absolute',
                        right: '-2px',
                        top: '-4px',
                        width: 0,
                        height: 0,
                        borderTop: '5px solid transparent',
                        borderBottom: '5px solid transparent',
                        borderLeft: `5px solid ${isHighlighted && highlightedNodes.includes(i + 1) ? 'var(--primary)' : 'var(--text-muted)'}`,
                        transition: 'border-left-color 0.3s ease'
                      }}></div>
                    </div>
                  )}

                  {i === list.length - 1 && (
                    <div style={{
                      marginLeft: '15px',
                      color: 'var(--text-muted)',
                      fontSize: '0.9rem',
                      fontFamily: 'monospace',
                      opacity: isDeleting ? 0 : 1
                    }}>
                      null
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

export default SinglyLinkedListVisualizer;
