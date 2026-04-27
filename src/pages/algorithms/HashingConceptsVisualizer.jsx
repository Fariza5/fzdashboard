import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, RotateCcw } from 'lucide-react';

const hashingCode = `// Load Factor & Rehashing
class HashTable {
  constructor(capacity = 4) {
    this.table = new Array(capacity).fill(null);
    this.size = 0;
    this.capacity = capacity;
    this.loadFactorThreshold = 0.75;
  }

  hash(key) {
    return key % this.capacity;
  }

  insert(key) {
    if (this.size / this.capacity >= this.loadFactorThreshold) {
      this.rehash();
    }
    
    let idx = this.hash(key);
    while (this.table[idx] !== null) {
      idx = (idx + 1) % this.capacity; // Linear probing
    }
    this.table[idx] = key;
    this.size++;
  }

  rehash() {
    let oldTable = this.table;
    this.capacity *= 2;
    this.table = new Array(this.capacity).fill(null);
    this.size = 0;
    
    for (let key of oldTable) {
      if (key !== null) this.insert(key);
    }
  }
}`;

const HashingConceptsVisualizer = () => {
  const [table, setTable] = useState(new Array(4).fill(null));
  const [capacity, setCapacity] = useState(4);
  const [size, setSize] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("Insert values to see the Load Factor increase.");
  const [isAnimating, setIsAnimating] = useState(false);
  
  const loadFactorThreshold = 0.75;
  const currentLoadFactor = size / capacity;

  const handleInsert = async () => {
    if (!inputValue.trim() || isNaN(inputValue)) {
      setMessage("Please enter a valid numeric key.");
      return;
    }
    
    const key = parseInt(inputValue);
    setIsAnimating(true);
    setInputValue("");
    
    // Check if we need to rehash
    if ((size + 1) / capacity >= loadFactorThreshold) {
      setMessage(`Load factor (${((size+1)/capacity).toFixed(2)}) exceeds threshold (0.75). Rehashing...`);
      await new Promise(r => setTimeout(r, 1500));
      
      const newCapacity = capacity * 2;
      const newTable = new Array(newCapacity).fill(null);
      
      // Rehash existing elements
      const allElements = table.filter(v => v !== null);
      allElements.push(key);
      
      for (let k of allElements) {
        let idx = k % newCapacity;
        while (newTable[idx] !== null) {
          idx = (idx + 1) % newCapacity;
        }
        newTable[idx] = k;
      }
      
      setCapacity(newCapacity);
      setTable(newTable);
      setSize(size + 1);
      setMessage(`Rehashed to capacity ${newCapacity}. Inserted ${key}.`);
    } else {
      setMessage(`Inserting ${key}...`);
      await new Promise(r => setTimeout(r, 800));
      
      let idx = key % capacity;
      let tempTable = [...table];
      
      while (tempTable[idx] !== null) {
        idx = (idx + 1) % capacity;
      }
      
      tempTable[idx] = key;
      setTable(tempTable);
      setSize(size + 1);
      setMessage(`Inserted ${key} at index ${idx}.`);
    }
    
    setIsAnimating(false);
  };

  const reset = () => {
    setTable(new Array(4).fill(null));
    setCapacity(4);
    setSize(0);
    setInputValue("");
    setMessage("Insert values to see the Load Factor increase.");
    setIsAnimating(false);
  };

  return (
    <VisualizerContainer
      title="Hashing: Load Factor & Rehashing"
      description="Visualizes how a Hash Table manages capacity. When the Load Factor (Items / Capacity) exceeds a threshold (typically 0.75), the table doubles its capacity and 'rehashes' all existing keys."
      timeComplexity={{ best: "O(1)", average: "O(1)", worst: "O(N) (During Rehash)" }}
      code={hashingCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Value</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              type="number"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="e.g. 42"
              style={{ width: '120px' }}
              disabled={isAnimating}
            />
            <button
              className="btn btn-primary"
              onClick={handleInsert}
              disabled={isAnimating}
            >
              <Plus size={16} /> Insert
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
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginBottom: '30px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{size} / {capacity}</div>
          <div style={{ color: 'var(--text-muted)' }}>Size / Capacity</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: currentLoadFactor >= loadFactorThreshold ? 'var(--danger)' : 'var(--success)' }}>
            {currentLoadFactor.toFixed(2)}
          </div>
          <div style={{ color: 'var(--text-muted)' }}>Load Factor (Max {loadFactorThreshold})</div>
        </div>
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        justifyContent: 'center',
        padding: '30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        minHeight: '200px'
      }}>
        {table.map((val, idx) => (
          <div key={idx} style={{
            width: '60px',
            height: '60px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: val !== null ? 'var(--primary)' : 'var(--bg-surface)',
            color: val !== null ? 'white' : 'var(--text-muted)',
            border: '2px solid var(--border)',
            borderRadius: '8px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            position: 'relative'
          }}>
            <span style={{ position: 'absolute', top: '-20px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{idx}</span>
            {val !== null ? val : ''}
          </div>
        ))}
      </div>
    </VisualizerContainer>
  );
};

export default HashingConceptsVisualizer;
