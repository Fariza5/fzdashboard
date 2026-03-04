import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const insertionSortCode = `async function insertionSort(arr) {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    // Move elements of arr[0..i-1], that are
    // greater than key, to one position ahead
    // of their current position
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
  return arr;
}`;

const InsertionSortVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("12, 11, 13, 5, 6");
  const [array, setArray] = useState([12, 11, 13, 5, 6]);

  const [comparingIndexes, setComparingIndexes] = useState([]);
  const [keyIndex, setKeyIndex] = useState(-1);
  const [sortedLimit, setSortedLimit] = useState(0); // Elements up to this index are sorted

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
    setKeyIndex(-1);
    setSortedLimit(0);
    setIsSorting(false);
    setMessage("");
  };

  const startSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    reset();
    setMessage("Starting Insertion Sort...");

    let arr = [...array];
    let n = arr.length;

    for (let i = 1; i < n; i++) {
      let key = arr[i];
      setKeyIndex(i);
      setMessage(`Picking key element ${key}`);
      await new Promise(r => setTimeout(r, 800));

      let j = i - 1;

      while (j >= 0 && arr[j] > key) {
        setComparingIndexes([j]);
        setMessage(`${arr[j]} > ${key}, shifting ${arr[j]} to the right.`);

        arr[j + 1] = arr[j];
        setArray([...arr]);
        await new Promise(r => setTimeout(r, 600));

        j = j - 1;
      }

      setMessage(`Inserting key ${key} into correct position`);
      arr[j + 1] = key;
      setArray([...arr]);
      setSortedLimit(i); // Everything up to i is now sorted
      await new Promise(r => setTimeout(r, 800));
    }

    setKeyIndex(-1);
    setComparingIndexes([]);
    setSortedLimit(n - 1);
    setMessage("Array is sorted!");
    setIsSorting(false);
  };

  return (
    <VisualizerContainer
      title="Insertion Sort"
      description="Insertion sort is a simple sorting algorithm that builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort."
      timeComplexity={{ best: "O(n)", average: "O(n^2)", worst: "O(n^2)" }}
      code={insertionSortCode}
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

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: sortedLimit === array.length - 1 ? 'var(--success)' : 'var(--text-main)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{ padding: '10px', display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--accent)', borderRadius: '2px' }}></div> Key Element
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--warning)', borderRadius: '2px' }}></div> Comparing against Key
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid var(--success)', borderRadius: '2px' }}></div> Sorted subset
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
          const isKey = i === keyIndex;
          const isComparing = comparingIndexes.includes(i);
          const isSortedSubset = i <= sortedLimit && !isKey;

          let style = {};
          if (isKey) {
            style = { background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff', transform: 'translateY(-15px)', zIndex: 10 };
          } else if (isComparing) {
            style = { background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000' };
          } else if (isSortedSubset) {
            style = { background: 'rgba(16, 185, 129, 0.2)', borderColor: 'var(--success)', color: 'var(--text-main)' };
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

export default InsertionSortVisualizer;
