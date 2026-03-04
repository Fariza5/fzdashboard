import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Search, RotateCcw } from 'lucide-react';

const closedHashingCode = `class HashTableLinearProbing {
  constructor(size = 10) {
    this.table = new Array(size).fill(null);
    this.size = size;
  }

  hash(key) {
    return key % this.size;
  }

  insert(key) {
    let index = this.hash(key);
    let startIdx = index;

    while (this.table[index] !== null) {
      if(this.table[index] === key) return; // Ignore duplicates
      
      // Linear Probe
      index = (index + 1) % this.size;
      
      if (index === startIdx) {
         return "Hash Table is Full";
      }
    }
    this.table[index] = key;
  }

  search(key) {
    let index = this.hash(key);
    let startIdx = index;

    while (this.table[index] !== null) {
      if (this.table[index] === key) {
        return index; // Found
      }
      index = (index + 1) % this.size;
      if (index === startIdx) {
          break;
      }
    }
    return -1; // Not Found
  }
}`;

const ClosedHashingVisualizer = () => {
  const TABLE_SIZE = 10;
  const [table, setTable] = useState(Array(TABLE_SIZE).fill(null));
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");

  const [activeProcess, setActiveProcess] = useState(null); // { key, initialHash, currentIndex }
  const [statusMap, setStatusMap] = useState({}); // Stores visual state per index ('checking', 'found', 'inserted')

  const hash = (key) => key % TABLE_SIZE;

  const handleInsert = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) {
      setMessage("Please enter a valid number");
      return;
    }

    if (!table.includes(null)) {
      setMessage("Hash Table is Full!");
      return;
    }

    const initialHash = hash(val);
    setActiveProcess({ key: val, initialHash, currentIndex: -1 });
    setStatusMap({});

    setMessage(`Hashing key ${val}... (Hash = ${initialHash})`);
    await new Promise(r => setTimeout(r, 1000));

    let index = initialHash;
    let startIdx = index;
    const newTable = [...table];

    while (newTable[index] !== null) {
      setActiveProcess(prev => ({ ...prev, currentIndex: index }));
      setStatusMap({ [index]: 'checking' });

      if (newTable[index] === val) {
        setMessage(`Key ${val} already exists at index ${index}.`);
        setStatusMap({ [index]: 'found' });
        setActiveProcess(null);
        return;
      }

      setMessage(`Collision at index ${index}! Linear probing to next slot...`);
      await new Promise(r => setTimeout(r, 1000));

      index = (index + 1) % TABLE_SIZE;

      if (index === startIdx) {
        setMessage("Table completely full (checked all slots).");
        setActiveProcess(null);
        return;
      }
    }

    // Found empty slot
    setActiveProcess(prev => ({ ...prev, currentIndex: index }));
    setMessage(`Found empty slot at index ${index}. Inserting ${val}.`);

    newTable[index] = val;
    setTable(newTable);
    setStatusMap({ [index]: 'inserted' });

    await new Promise(r => setTimeout(r, 1000));

    setMessage(`Inserted ${val} at index ${index}.`);
    setActiveProcess(null);
    setInputValue("");
  };

  const handleSearch = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) {
      setMessage("Please enter a valid number to search");
      return;
    }

    const initialHash = hash(val);
    setActiveProcess({ key: val, initialHash, currentIndex: -1 });
    setStatusMap({});

    setMessage(`Hashing key ${val} for search... (Hash = ${initialHash})`);
    await new Promise(r => setTimeout(r, 1000));

    let index = initialHash;
    let startIdx = index;

    while (table[index] !== null) {
      setActiveProcess(prev => ({ ...prev, currentIndex: index }));
      setStatusMap({ [index]: 'checking' });
      setMessage(`Checking index ${index}...`);
      await new Promise(r => setTimeout(r, 800));

      if (table[index] === val) {
        setMessage(`Found ${val} at index ${index}!`);
        setStatusMap({ [index]: 'found' });
        setActiveProcess(null);
        return;
      }

      setMessage(`Not a match (${table[index]} ≠ ${val}). Probing next slot...`);
      index = (index + 1) % TABLE_SIZE;

      if (index === startIdx) {
        break; // Avoid infinite loop if full but not found (though table has null check)
      }
    }

    setActiveProcess(prev => ({ ...prev, currentIndex: index }));
    setMessage(`Found empty slot at index ${index} or searched all. ${val} is not in the table.`);
    setStatusMap({ [index]: 'empty' });

    await new Promise(r => setTimeout(r, 1000));
    setActiveProcess(null);
  };

  const reset = () => {
    setTable(Array(TABLE_SIZE).fill(null));
    setInputValue("");
    setMessage("");
    setActiveProcess(null);
    setStatusMap({});
  };

  return (
    <VisualizerContainer
      title="Closed Hashing (Linear Probing)"
      description="In Closed Hashing (Open Addressing), all elements are stored in the hash table itself. Linear probing resolves collisions by checking the next available slot sequentially."
      timeComplexity={{ best: "O(1)", average: "O(1)", worst: "O(n)" }}
      code={closedHashingCode}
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
              placeholder="e.g. 42"
              style={{ width: '120px' }}
              disabled={activeProcess !== null}
            />
            <button
              className="btn btn-primary"
              onClick={handleInsert}
              disabled={activeProcess !== null || !table.includes(null)}
            >
              <Plus size={16} /> Insert
            </button>
            <button
              className="btn btn-primary"
              onClick={handleSearch}
              disabled={activeProcess !== null}
              style={{ background: 'var(--accent)', boxShadow: '0 0 10px rgba(139, 92, 246, 0.3)' }}
            >
              <Search size={16} /> Search
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={activeProcess !== null}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginLeft: 'auto', background: 'var(--bg-surface)', padding: '10px 15px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <strong>Hash Function:</strong> <code>key % {TABLE_SIZE}</code>
          </div>
          {activeProcess && (
            <div style={{ color: 'var(--warning)', fontWeight: 'bold' }}>
              {activeProcess.key} % {TABLE_SIZE} = {activeProcess.initialHash}
            </div>
          )}
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: message.includes('not found') || message.includes('Full') ? 'var(--warning)' : 'var(--success)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{ padding: '10px', display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--warning)', borderRadius: '2px' }}></div> Probing/Checking
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--success)', borderRadius: '2px' }}></div> Found/Inserted
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--bg-surface)', border: '1px solid var(--primary)', borderRadius: '2px' }}></div> Initial Hash Index
        </div>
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

        <div style={{ display: 'flex', border: '2px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
          {table.map((val, i) => {
            const status = statusMap[i]; // 'checking', 'found', 'inserted', 'empty'
            const isInitialHash = activeProcess?.initialHash === i;

            let bg = 'var(--bg-surface-hover)';
            let color = 'var(--text-main)';
            let borderBottom = 'none';

            if (status === 'checking') {
              bg = 'var(--warning)';
              color = '#000';
            } else if (status === 'found' || status === 'inserted') {
              bg = 'var(--success)';
              color = 'white';
            } else if (status === 'empty') {
              bg = 'rgba(239, 68, 68, 0.2)'; // light red
            } else if (val === null) {
              bg = 'transparent';
            }

            if (isInitialHash) {
              borderBottom = '4px solid var(--primary)';
            }

            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{
                  width: '60px',
                  textAlign: 'center',
                  color: isInitialHash ? 'var(--primary)' : 'var(--text-muted)',
                  fontSize: '0.8rem',
                  padding: '5px',
                  fontWeight: isInitialHash ? 'bold' : 'normal',
                  background: 'var(--bg-base)',
                  borderRight: i < TABLE_SIZE - 1 ? '1px solid var(--border)' : 'none',
                }}>
                  idx: {i}
                </div>
                <div style={{
                  width: '60px',
                  height: '60px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: bg,
                  color: color,
                  borderRight: i < TABLE_SIZE - 1 ? '1px solid var(--border)' : 'none',
                  borderTop: '1px solid var(--border)',
                  borderBottom: borderBottom,
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  transition: 'all 0.3s'
                }}>
                  {val !== null ? val : ''}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </VisualizerContainer>
  );
};

export default ClosedHashingVisualizer;
