import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const binarySearchCode = `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Target found
    } else if (arr[mid] < target) {
      left = mid + 1; // Target is in the right half
    } else {
      right = mid - 1; // Target is in the left half
    }
  }

  return -1; // Target not found
}`;

const BinarySearchVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("2, 5, 8, 12, 16, 23, 38, 56, 72, 91");
  const [targetStr, setTargetStr] = useState("23");
  const [array, setArray] = useState([2, 5, 8, 12, 16, 23, 38, 56, 72, 91]);

  const [leftIndex, setLeftIndex] = useState(-1);
  const [rightIndex, setRightIndex] = useState(-1);
  const [midIndex, setMidIndex] = useState(-1);
  const [foundIndex, setFoundIndex] = useState(-1);

  const [isSearching, setIsSearching] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpdateArray = () => {
    let newArr = arrayStr.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    // Binary search requires sorted array
    newArr.sort((a, b) => a - b);
    setArrayStr(newArr.join(', '));
    setArray(newArr);
    reset();
  };

  const reset = () => {
    setLeftIndex(-1);
    setRightIndex(-1);
    setMidIndex(-1);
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

    let left = 0;
    let right = array.length - 1;

    setMessage(`Searching for ${target}...`);

    while (left <= right) {
      setLeftIndex(left);
      setRightIndex(right);

      let mid = Math.floor((left + right) / 2);
      setMidIndex(mid);

      setMessage(`Checking middle element at index ${mid} (${array[mid]})`);
      await new Promise(r => setTimeout(r, 1000));

      if (array[mid] === target) {
        setFoundIndex(mid);
        setLeftIndex(-1);
        setRightIndex(-1);
        setMidIndex(-1);
        setMessage(`Target ${target} found at index ${mid}!`);
        setIsSearching(false);
        return;
      } else if (array[mid] < target) {
        setMessage(`${array[mid]} < ${target}, discarding left half.`);
        left = mid + 1;
      } else {
        setMessage(`${array[mid]} > ${target}, discarding right half.`);
        right = mid - 1;
      }
      await new Promise(r => setTimeout(r, 800));
    }

    setMessage(`Target ${target} not found in the array.`);
    setLeftIndex(-1);
    setRightIndex(-1);
    setMidIndex(-1);
    setIsSearching(false);
  };

  return (
    <VisualizerContainer
      title="Binary Search"
      description="Binary search is an efficient algorithm for finding an item from a sorted list of items. It works by repeatedly dividing in half the portion of the list that could contain the item."
      timeComplexity={{ best: "O(1)", average: "O(log n)", worst: "O(log n)" }}
      code={binarySearchCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Sorted Array (comma separated)</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              value={arrayStr}
              onChange={e => setArrayStr(e.target.value)}
              style={{ width: '300px' }}
            />
            <button className="btn btn-outline" onClick={handleUpdateArray}>Update & Sort</button>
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

      <div style={{ padding: '10px', display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--accent)', borderRadius: '2px' }}></div> Left / Right bounds
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '2px' }}></div> Mid point
        </div>
      </div>

      <div style={{
        display: 'flex',
        gap: '6px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '24px 20px 40px 20px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)'
      }}>
        {array.map((num, i) => {
          const isMid = i === midIndex;
          const isLeftOrRight = i === leftIndex || i === rightIndex;
          const isFound = i === foundIndex;
          const isOut = (leftIndex !== -1 && (i < leftIndex || i > rightIndex)) && !isFound;

          let boxStyle = {};
          if (isFound) {
            boxStyle = { background: 'var(--success)', borderColor: 'var(--success)', color: 'white', transform: 'scale(1.1)' };
          } else if (isMid) {
            boxStyle = { background: 'var(--primary)', borderColor: 'var(--primary-hover)', color: 'white', transform: 'scale(1.1)' };
          } else if (isLeftOrRight) {
            boxStyle = { borderColor: 'var(--accent)', boxShadow: '0 0 10px var(--accent-glow)' };
          } else if (isOut) {
            boxStyle = { opacity: 0.3, filter: 'grayscale(1)' };
          }

          return (
            <div
              key={i}
              className="array-box"
              style={{ position: 'relative', width: '45px', height: '45px', fontSize: '1.1rem', ...boxStyle }}
            >
              {num}
              <span style={{ position: 'absolute', bottom: '-22px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {i}
              </span>
              {isMid && <span style={{ position: 'absolute', top: '-25px', fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 'bold' }}>mid</span>}
              {i === leftIndex && <span style={{ position: 'absolute', top: '-25px', fontSize: '0.75rem', color: 'var(--accent)' }}>L</span>}
              {i === rightIndex && <span style={{ position: 'absolute', top: '-25px', fontSize: '0.75rem', color: 'var(--accent)' }}>R</span>}
            </div>
          );
        })}
      </div>
    </VisualizerContainer>
  );
};

export default BinarySearchVisualizer;
