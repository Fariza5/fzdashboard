import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Minus, Search, RotateCcw } from 'lucide-react';

const openHashingCode = `class HashTableChaining {
  constructor(size = 7) {
    this.table = new Array(size);
    this.size = size;
  }

  hash(key) {
    return key % this.size;
  }

  insert(key) {
    let index = this.hash(key);
    if (!this.table[index]) {
      this.table[index] = [];
    }
    this.table[index].push(key);
  }

  search(key) {
    let index = this.hash(key);
    if (this.table[index]) {
      for (let i = 0; i < this.table[index].length; i++) {
        if (this.table[index][i] === key) {
          return true; // Found
        }
      }
    }
    return false; // Not Found
  }

  display() {
    return this.table;
  }
}`;

const OpenHashingVisualizer = () => {
  const TABLE_SIZE = 7;
  // State holds array of arrays (chains)
  const [table, setTable] = useState(Array(TABLE_SIZE).fill(null));
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");

  const [animatingHashProcess, setAnimatingHashProcess] = useState(null); // { key, index }
  const [highlightedCell, setHighlightedCell] = useState(null); // { index, chainIndex }

  const hash = (key) => key % TABLE_SIZE;

  const handleInsert = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) {
      setMessage("Please enter a valid number");
      return;
    }

    setMessage(`Hashing key ${val}...`);
    const index = hash(val);
    setAnimatingHashProcess({ key: val, index });

    await new Promise(r => setTimeout(r, 800));

    setMessage(`Key ${val} hashed to index ${index}. Inserting...`);

    const newTable = [...table];
    if (!newTable[index]) {
      newTable[index] = [];
    }

    // Check if already exists for visual feedback, though simple chaining allows duplicates
    const existIdx = newTable[index].indexOf(val);
    if (existIdx !== -1) {
      setMessage(`Key ${val} already exists at index ${index}.`);
    } else {
      newTable[index].push(val);
    }

    setTable(newTable);
    setHighlightedCell({ index, chainIndex: newTable[index].length - 1 });

    await new Promise(r => setTimeout(r, 600));

    setMessage(`Inserted ${val} efficiently using Chaining.`);
    setAnimatingHashProcess(null);
    setHighlightedCell(null);
    setInputValue("");
  };

  const handleSearch = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) {
      setMessage("Please enter a valid number to search");
      return;
    }

    setMessage(`Hashing key ${val} for search...`);
    const index = hash(val);
    setAnimatingHashProcess({ key: val, index });

    await new Promise(r => setTimeout(r, 800));

    if (!table[index] || table[index].length === 0) {
      setMessage(`Slot ${index} is empty. ${val} not found.`);
    } else {
      setMessage(`Searching through chain at index ${index}...`);
      let found = false;

      for (let i = 0; i < table[index].length; i++) {
        setHighlightedCell({ index, chainIndex: i });
        await new Promise(r => setTimeout(r, 600));

        if (table[index][i] === val) {
          setMessage(`Found ${val} at index ${index}, position ${i} in chain.`);
          found = true;
          break;
        }
      }

      if (!found) {
        setMessage(`Searched entire chain at index ${index}. ${val} not found.`);
        setHighlightedCell(null);
      }
    }

    setAnimatingHashProcess(null);
    if (!message.includes('Found')) {
      setTimeout(() => setHighlightedCell(null), 1500);
    }
  };

  const reset = () => {
    setTable(Array(TABLE_SIZE).fill(null));
    setInputValue("");
    setMessage("");
    setAnimatingHashProcess(null);
    setHighlightedCell(null);
  };

  return (
    <VisualizerContainer
      title="Open Hashing (Chaining)"
      description="In Open Hashing (Separate Chaining), each slot of the hash table is essentially a pointer to a linked list (or array) of items that have the same hash value."
      timeComplexity={{ best: "O(1)", average: "O(1 + α)", worst: "O(n)" }}
      code={openHashingCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Key (Number)</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              type="number"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="e.g. 50"
              style={{ width: '120px' }}
              disabled={animatingHashProcess !== null}
            />
            <button
              className="btn btn-primary"
              onClick={handleInsert}
              disabled={animatingHashProcess !== null}
            >
              <Plus size={16} /> Insert
            </button>
            <button
              className="btn btn-primary"
              onClick={handleSearch}
              disabled={animatingHashProcess !== null}
              style={{ background: 'var(--accent)', boxShadow: '0 0 10px rgba(139, 92, 246, 0.3)' }}
            >
              <Search size={16} /> Search
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={animatingHashProcess !== null}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginLeft: 'auto', background: 'var(--bg-surface)', padding: '10px 15px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <strong>Hash Function:</strong> <code>key % {TABLE_SIZE}</code>
          </div>
          {animatingHashProcess && (
            <div style={{ color: 'var(--warning)', fontWeight: 'bold' }}>
              {animatingHashProcess.key} % {TABLE_SIZE} = {animatingHashProcess.index}
            </div>
          )}
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: message.includes('not found') ? 'var(--warning)' : 'var(--success)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        overflowX: 'auto'
      }}>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '600px' }}>
          {/* Table Header */}
          <div style={{ display: 'flex', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '5px' }}>
            <div style={{ width: '60px', textAlign: 'center' }}>Index</div>
            <div style={{ flex: 1, paddingLeft: '20px' }}>Chain (Linked Elements)</div>
          </div>

          {/* Table Rows */}
          {table.map((chain, index) => {
            const isActiveRow = animatingHashProcess?.index === index;

            return (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                background: isActiveRow ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                borderRadius: 'var(--radius-sm)',
                padding: '5px 0',
                transition: 'background 0.3s'
              }}>
                {/* Index Block */}
                <div style={{
                  width: '60px',
                  height: '50px',
                  background: isActiveRow ? 'var(--primary)' : 'var(--bg-surface)',
                  color: isActiveRow ? 'white' : 'var(--text-main)',
                  border: `2px solid ${isActiveRow ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  flexShrink: 0
                }}>
                  {index}
                </div>

                {/* Chain Elements */}
                <div style={{ display: 'flex', flex: 1, paddingLeft: '20px', overflowX: 'auto', paddingBottom: '5px', gap: '15px' }}>
                  {(!chain || chain.length === 0) ? (
                    <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>null</div>
                  ) : (
                    chain.map((val, chainIdx) => {
                      const isHighlighted = highlightedCell?.index === index && highlightedCell?.chainIndex === chainIdx;

                      return (
                        <div key={chainIdx} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <div style={{
                            width: '50px',
                            height: '50px',
                            background: isHighlighted ? 'var(--success)' : 'var(--bg-surface-hover)',
                            border: `2px solid ${isHighlighted ? 'var(--success)' : 'var(--border-focus)'}`,
                            color: isHighlighted ? 'white' : 'var(--text-main)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            boxShadow: isHighlighted ? '0 0 15px rgba(16, 185, 129, 0.4)' : 'none',
                            transform: isHighlighted ? 'scale(1.1)' : 'scale(1)',
                            transition: 'all 0.3s'
                          }}>
                            {val}
                          </div>
                          {chainIdx < chain.length - 1 && (
                            <div style={{ color: 'var(--text-muted)' }}>→</div>
                          )}
                        </div>
                      )
                    })
                  )}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </VisualizerContainer>
  );
};

export default OpenHashingVisualizer;
