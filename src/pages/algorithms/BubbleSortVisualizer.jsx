import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const bubbleSortCode = `async function bubbleSort(arr, descending = false) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      let swapCondition = descending ? arr[j] < arr[j + 1] : arr[j] > arr[j + 1];
      if (swapCondition) {
        // Swap elements
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`;

const BubbleSortVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("64, 34, 25, 12, 22, 11, 90");
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90]);

  const [comparingIndexes, setComparingIndexes] = useState([]);
  const [sortedIndexes, setSortedIndexes] = useState([]);

  const [isSorting, setIsSorting] = useState(false);
  const [descending, setDescending] = useState(false);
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
    setSortedIndexes([]);
    setIsSorting(false);
    setMessage("");
  };

  const startSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    reset();
    setMessage(`Starting Bubble Sort (${descending ? 'Descending' : 'Ascending'})...`);

    let arr = [...array];
    let n = arr.length;
    let newlySortedIndexes = [];

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparingIndexes([j, j + 1]);
        setMessage(`Comparing ${arr[j]} and ${arr[j + 1]}`);
        await new Promise(r => setTimeout(r, 600));

        let condition = descending ? arr[j] < arr[j + 1] : arr[j] > arr[j + 1];

        if (condition) {
          setMessage(`Swapping ${arr[j]} and ${arr[j + 1]}`);
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
          await new Promise(r => setTimeout(r, 600));
        }
      }
      newlySortedIndexes.push(n - i - 1);
      setSortedIndexes([...newlySortedIndexes]);
    }

    newlySortedIndexes.push(0);
    setSortedIndexes([...newlySortedIndexes]);
    setComparingIndexes([]);
    setMessage("Array is sorted!");
    setIsSorting(false);
  };

  return (
    <VisualizerContainer
      title="Bubble Sort"
      description="Bubble Sort is the simplest sorting algorithm that works by repeatedly swapping the adjacent elements if they are in wrong order."
      timeComplexity={{ best: "O(n)", average: "O(n^2)", worst: "O(n^2)" }}
      code={bubbleSortCode}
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
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', marginRight: '10px' }}>
              <input
                type="checkbox"
                checked={descending}
                onChange={e => setDescending(e.target.checked)}
                disabled={isSorting}
              />
              Descending
            </label>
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
          const isSorted = sortedIndexes.includes(i);

          let style = {};
          if (isComparing) {
            style = { background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000', transform: 'translateY(-10px)' };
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

export default BubbleSortVisualizer;
