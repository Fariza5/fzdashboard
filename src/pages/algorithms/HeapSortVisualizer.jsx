import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const heapSortCode = `async function heapSort(arr) {
  let n = arr.length;
  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    await heapify(arr, n, i);
  }
  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    // Swap root with end
    let temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    // Call max heapify on the reduced heap
    await heapify(arr, i, 0);
  }
  return arr;
}`;

const HeapSortVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("64, 34, 25, 12, 22, 11, 90");
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90]);

  const [comparingIndexes, setComparingIndexes] = useState([]);
  const [sortedIndexes, setSortedIndexes] = useState([]);
  const [heapifyingIndexes, setHeapifyingIndexes] = useState([]);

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
    setSortedIndexes([]);
    setHeapifyingIndexes([]);
    setIsSorting(false);
    setMessage("");
  };

  const startSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    reset();
    setMessage("Starting Heap Sort...");

    let arr = [...array];
    let n = arr.length;
    let newlySortedIndexes = [];

    const heapify = async (arr, n, i) => {
      let largest = i;
      let left = 2 * i + 1;
      let right = 2 * i + 2;

      setHeapifyingIndexes([largest, left, right].filter(idx => idx < n));
      await new Promise(r => setTimeout(r, 400));

      if (left < n && arr[left] > arr[largest]) largest = left;
      if (right < n && arr[right] > arr[largest]) largest = right;

      if (largest !== i) {
        setComparingIndexes([i, largest]);
        setMessage(`Swapping ${arr[i]} and ${arr[largest]}`);
        let temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;
        setArray([...arr]);
        await new Promise(r => setTimeout(r, 600));

        await heapify(arr, n, largest);
      }
    };

    setMessage("Building Max Heap...");
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      await heapify(arr, n, i);
    }

    setHeapifyingIndexes([]);

    for (let i = n - 1; i > 0; i--) {
      setMessage(`Extracting maximum (${arr[0]}) and placing at the end`);
      setComparingIndexes([0, i]);
      await new Promise(r => setTimeout(r, 600));

      let temp = arr[0];
      arr[0] = arr[i];
      arr[i] = temp;
      setArray([...arr]);

      newlySortedIndexes.push(i);
      setSortedIndexes([...newlySortedIndexes]);

      await heapify(arr, i, 0);
    }

    newlySortedIndexes.push(0);
    setSortedIndexes([...newlySortedIndexes]);
    setComparingIndexes([]);
    setHeapifyingIndexes([]);
    setMessage("Array is sorted!");
    setIsSorting(false);
  };

  return (
    <VisualizerContainer
      title="Heap Sort"
      description="Heap Sort is a comparison-based sorting technique based on a Binary Heap data structure. It divides its input into a sorted and an unsorted region, and it iteratively shrinks the unsorted region by extracting the largest element and moving that to the sorted region."
      timeComplexity={{ best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" }}
      code={heapSortCode}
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
          const isHeapifying = heapifyingIndexes.includes(i);

          let style = {};
          if (isComparing) {
            style = { background: 'var(--danger)', borderColor: 'var(--danger)', color: '#fff', transform: 'translateY(-10px)' };
          } else if (isHeapifying) {
            style = { background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000', transform: 'translateY(-5px)' };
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

export default HeapSortVisualizer;
