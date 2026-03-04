import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const selectionSortCode = `async function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let min_idx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[min_idx]) {
        min_idx = j;
      }
    }
    // Swap the found minimum element with the first element
    let temp = arr[min_idx];
    arr[min_idx] = arr[i];
    arr[i] = temp;
  }
  return arr;
}`;

const SelectionSortVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("64, 25, 12, 22, 11");
  const [array, setArray] = useState([64, 25, 12, 22, 11]);

  const [comparingIndexes, setComparingIndexes] = useState([]);
  const [minIndex, setMinIndex] = useState(-1);
  const [sortedIndexes, setSortedIndexes] = useState([]);

  const [isSorting, setIsSorting] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpdateArray = () => {
    let newArr = arrayStr.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    if (newArr.length > 0) {
      setArray(newArr);
      reset();
    } else {
      setMessage("Please enter valid numbers");
    }
  };

  const reset = () => {
    setComparingIndexes([]);
    setMinIndex(-1);
    setSortedIndexes([]);
    setIsSorting(false);
    setMessage("");
  };

  const startSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    reset();
    setMessage("Starting Selection Sort...");

    let arr = [...array];
    let n = arr.length;
    let newlySortedIndexes = [];

    for (let i = 0; i < n - 1; i++) {
      let currentMinIdx = i;
      setMinIndex(currentMinIdx);

      for (let j = i + 1; j < n; j++) {
        setComparingIndexes([j]);
        setMessage(`Searching for minimum... currently testing ${arr[j]}`);
        await new Promise(r => setTimeout(r, 500));

        if (arr[j] < arr[currentMinIdx]) {
          currentMinIdx = j;
          setMinIndex(currentMinIdx);
          setMessage(`New minimum found: ${arr[currentMinIdx]}`);
          await new Promise(r => setTimeout(r, 500));
        }
      }

      setMessage(`Swapping ${arr[i]} with minimum element ${arr[currentMinIdx]}`);
      let temp = arr[currentMinIdx];
      arr[currentMinIdx] = arr[i];
      arr[i] = temp;
      setArray([...arr]);
      await new Promise(r => setTimeout(r, 800));

      newlySortedIndexes.push(i);
      setSortedIndexes([...newlySortedIndexes]);
    }

    newlySortedIndexes.push(n - 1);
    setSortedIndexes([...newlySortedIndexes]);
    setComparingIndexes([]);
    setMinIndex(-1);
    setMessage("Array is sorted!");
    setIsSorting(false);
  };

  return (
    <VisualizerContainer
      title="Selection Sort"
      description="Selection sort is an in-place comparison sorting algorithm. It sorts an array by repeatedly finding the minimum element from unsorted part and putting it at the beginning."
      timeComplexity={{ best: "O(n^2)", average: "O(n^2)", worst: "O(n^2)" }}
      code={selectionSortCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Array Elements (comma separated)</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              value={arrayStr}
              onChange={e => setArrayStr(e.target.value)}
              style={{ width: '300px' }}
              disabled={isSorting}
            />
            <button className="btn btn-outline" onClick={handleUpdateArray} disabled={isSorting}>Update</button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Controls</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              className="btn btn-primary"
              onClick={startSort}
              disabled={isSorting}
            >
              <Play size={16} /> Sort
            </button>
            <button className="btn btn-outline" onClick={() => { handleUpdateArray(); reset(); }} disabled={isSorting}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: sortedIndexes.length === array.length ? 'var(--success)' : 'var(--text-main)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{ padding: '10px', display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--warning)', borderRadius: '2px' }}></div> Currently scanning
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--accent)', borderRadius: '2px' }}></div> Current Minimum
        </div>
      </div>

      <div style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '30px 20px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)'
      }}>
        {array.map((num, i) => {
          const isComparing = comparingIndexes.includes(i);
          const isMin = i === minIndex;
          const isSorted = sortedIndexes.includes(i);

          let style = {};
          if (isMin) {
            style = { background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff', transform: 'scale(1.1)', zIndex: 10 };
          } else if (isComparing) {
            style = { background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000' };
          } else if (isSorted) {
            style = { background: 'var(--success)', borderColor: 'var(--success)', color: '#fff' };
          }

          return (
            <div
              key={i}
              className="array-box"
              style={{ ...style, transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
            >
              {num}
            </div>
          );
        })}
      </div>
    </VisualizerContainer>
  );
};

export default SelectionSortVisualizer;
