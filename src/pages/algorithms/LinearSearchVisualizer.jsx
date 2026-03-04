import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const linearSearchCode = `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // Target found at index i
    }
  }
  return -1; // Target not found
}`;

const LinearSearchVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("12, 34, 54, 2, 3, 44, 11, 8");
  const [targetStr, setTargetStr] = useState("44");
  const [array, setArray] = useState([12, 34, 54, 2, 3, 44, 11, 8]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [foundIndex, setFoundIndex] = useState(-1);
  const [isSearching, setIsSearching] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpdateArray = () => {
    const newArr = arrayStr.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    if (newArr.length > 0) {
      setArray(newArr);
      reset();
    } else {
      setMessage("Please enter valid numbers");
    }
  };

  const reset = () => {
    setCurrentIndex(-1);
    setFoundIndex(-1);
    setIsSearching(false);
    setMessage("");
  };

  const startSearch = async () => {
    if (isSearching) return;
    setIsSearching(true);
    reset();

    const target = parseInt(targetStr);
    if (isNaN(target)) {
      setMessage("Please enter a valid target");
      setIsSearching(false);
      return;
    }

    setMessage(`Searching for ${target}...`);

    for (let i = 0; i < array.length; i++) {
      setCurrentIndex(i);
      await new Promise(r => setTimeout(r, 600)); // Delay for visualization

      if (array[i] === target) {
        setFoundIndex(i);
        setMessage(`Target ${target} found at index ${i}!`);
        setIsSearching(false);
        return;
      }
    }

    setMessage(`Target ${target} not found in the array.`);
    setCurrentIndex(-1);
    setIsSearching(false);
  };

  return (
    <VisualizerContainer
      title="Linear Search"
      description="Linear search is the simplest search algorithm. It sequentially checks each element of the list until a match is found or the whole list has been searched."
      timeComplexity={{ best: "O(1)", average: "O(n)", worst: "O(n)" }}
      code={linearSearchCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Array Elements (comma separated)</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              value={arrayStr}
              onChange={e => setArrayStr(e.target.value)}
              style={{ width: '250px' }}
            />
            <button className="btn btn-outline" onClick={handleUpdateArray}>Update</button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Target Value</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              type="number"
              value={targetStr}
              onChange={e => setTargetStr(e.target.value)}
              style={{ width: '100px' }}
            />
            <button
              className="btn btn-primary"
              onClick={startSearch}
              disabled={isSearching}
            >
              <Play size={16} /> Search
            </button>
            <button className="btn btn-outline" onClick={reset}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: foundIndex !== -1 ? 'var(--success)' : 'var(--text-main)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '20px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)'
      }}>
        {array.map((num, i) => (
          <div
            key={i}
            className={`array-box ${currentIndex === i ? 'active' : ''} ${foundIndex === i ? 'found' : ''}`}
            style={{ position: 'relative' }}
          >
            {num}
            <span style={{ position: 'absolute', bottom: '-25px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {i}
            </span>
          </div>
        ))}
      </div>
    </VisualizerContainer>
  );
};

export default LinearSearchVisualizer;
