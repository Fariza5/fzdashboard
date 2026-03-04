import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const mergeSortCode = `async function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  let mid = Math.floor(arr.length / 2);
  let left = await mergeSort(arr.slice(0, mid));
  let right = await mergeSort(arr.slice(mid));
  return await merge(left, right);
}

async function merge(left, right) {
  let result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}`;

const MergeSortVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("38, 27, 43, 3, 9, 82, 10");
  const [array, setArray] = useState([38, 27, 43, 3, 9, 82, 10]);

  const [activeRange, setActiveRange] = useState([-1, -1]); // [start, end]
  const [comparingIndexes, setComparingIndexes] = useState([]);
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
    setActiveRange([-1, -1]);
    setComparingIndexes([]);
    setSortedIndexes([]);
    setIsSorting(false);
    setMessage("");
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const startSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    reset();
    setMessage("Starting Merge Sort...");

    let arr = [...array];

    // We need a helper to update the main array state visually
    const doMergeSort = async (start, end) => {
      if (end - start <= 1) return;

      let mid = Math.floor((start + end) / 2);

      setMessage(`Dividing array: left [${start}-${mid - 1}], right [${mid}-${end - 1}]`);
      setActiveRange([start, end - 1]);
      await sleep(1000);

      await doMergeSort(start, mid);
      await doMergeSort(mid, end);

      await doMerge(start, mid, end);
    };

    const doMerge = async (start, mid, end) => {
      setMessage(`Merging [${start}-${mid - 1}] and [${mid}-${end - 1}]`);
      setActiveRange([start, end - 1]);

      let left = arr.slice(start, mid);
      let right = arr.slice(mid, end);

      let i = 0, j = 0, k = start;

      while (i < left.length && j < right.length) {
        setComparingIndexes([start + i, mid + j]);
        await sleep(600);

        if (left[i] <= right[j]) {
          arr[k] = left[i];
          i++;
        } else {
          arr[k] = right[j];
          j++;
        }
        setArray([...arr]);
        k++;
        await sleep(400);
      }

      while (i < left.length) {
        arr[k] = left[i];
        setArray([...arr]);
        i++;
        k++;
        await sleep(300);
      }

      while (j < right.length) {
        arr[k] = right[j];
        setArray([...arr]);
        j++;
        k++;
        await sleep(300);
      }

      setComparingIndexes([]);
    };

    await doMergeSort(0, arr.length);

    setSortedIndexes(arr.map((_, i) => i));
    setActiveRange([-1, -1]);
    setMessage("Array is sorted!");
    setIsSorting(false);
  };

  return (
    <VisualizerContainer
      title="Merge Sort"
      description="Merge Sort is a Divide and Conquer algorithm. It divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves."
      timeComplexity={{ best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" }}
      code={mergeSortCode}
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
          <div style={{ width: '12px', height: '12px', background: 'rgba(59, 130, 246, 0.2)', border: '1px dashed var(--primary)', borderRadius: '2px' }}></div> Active Sub-array
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--warning)', borderRadius: '2px' }}></div> Comparing
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <div style={{ width: '12px', height: '12px', background: 'var(--success)', borderRadius: '2px' }}></div> Fully Sorted
        </div>
      </div>

      <div style={{
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '30px 20px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)'
      }}>
        {array.map((num, i) => {
          const isActive = i >= activeRange[0] && i <= activeRange[1];
          const isComparing = comparingIndexes.includes(i);
          const isSorted = sortedIndexes.includes(i);

          let style = {};
          if (isComparing) {
            style = { background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000', transform: 'translateY(-10px)', zIndex: 10 };
          } else if (isActive) {
            style = { background: 'rgba(59, 130, 246, 0.2)', borderColor: 'var(--primary)', boxShadow: '0 0 10px rgba(59, 130, 246, 0.3)' };
          } else if (isSorted) {
            style = { background: 'var(--success)', borderColor: 'var(--success)', color: '#fff' };
          } else if (activeRange[0] !== -1 && !isActive) {
            style = { opacity: 0.3, filter: 'grayscale(1)' };
          }

          return (
            <div
              key={i}
              className="array-box"
              style={{ ...style, transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
            >
              {num}
            </div>
          );
        })}
      </div>
    </VisualizerContainer>
  );
};

export default MergeSortVisualizer;
