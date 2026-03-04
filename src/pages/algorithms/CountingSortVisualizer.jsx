import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const countingSortCode = `async function countingSort(arr) {
  let max = Math.max(...arr);
  let min = Math.min(...arr);
  let range = max - min + 1;
  
  let count = new Array(range).fill(0);
  let output = new Array(arr.length).fill(0);
  
  // Store count of each character
  for (let i = 0; i < arr.length; i++) {
    count[arr[i] - min]++;
  }
  
  // Change count[i] so that count[i] now contains actual
  // position of this element in output array
  for (let i = 1; i < count.length; i++) {
    count[i] += count[i - 1];
  }
  
  // Build the output character array
  for (let i = arr.length - 1; i >= 0; i--) {
    output[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }
  
  // Copy the output array to arr
  for (let i = 0; i < arr.length; i++) {
    arr[i] = output[i];
  }
  return arr;
}`;

const CountingSortVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("4, 2, 2, 8, 3, 3, 1");
  const [array, setArray] = useState([4, 2, 2, 8, 3, 3, 1]);

  const [countArray, setCountArray] = useState([]);
  const [minVal, setMinVal] = useState(0);
  const [activeArrayIdx, setActiveArrayIdx] = useState(-1);
  const [activeCountIdx, setActiveCountIdx] = useState(-1);
  const [sortedIndexes, setSortedIndexes] = useState([]);

  const [isSorting, setIsSorting] = useState(false);
  const [message, setMessage] = useState("");
  const [phase, setPhase] = useState(""); // 'counting', 'accumulating', 'placing'

  const handleUpdateArray = () => {
    let newArr = arrayStr.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    if (newArr.length > 0) {
      if (newArr.some(n => n < 0)) {
        setMessage("Counting sort visualization supports mainly non-negative numbers for simplicity here, but let's try.");
      }
      setArray(newArr);
      reset();
    } else {
      setMessage("Please enter valid numbers");
    }
  };

  const reset = () => {
    setCountArray([]);
    setActiveArrayIdx(-1);
    setActiveCountIdx(-1);
    setSortedIndexes([]);
    setIsSorting(false);
    setMessage("");
    setPhase("");
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const startSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    reset();

    let arr = [...array];
    if (arr.length === 0) {
      setIsSorting(false);
      return;
    }

    let max = Math.max(...arr);
    let min = Math.min(...arr);
    setMinVal(min);
    let range = max - min + 1;

    if (range > 20) {
      setMessage("Range too large for visualization. Please keep numbers relatively close.");
      setIsSorting(false);
      return;
    }

    setMessage(`Finding min (${min}) and max (${max}). Count array size: ${range}`);
    await sleep(1500);

    let count = new Array(range).fill(0);
    setCountArray([...count]);
    setPhase('counting');
    setMessage("Phase 1: Counting occurrences of each value");
    await sleep(1000);

    for (let i = 0; i < arr.length; i++) {
      setActiveArrayIdx(i);
      let countIdx = arr[i] - min;
      setActiveCountIdx(countIdx);

      count[countIdx]++;
      setCountArray([...count]);

      setMessage(`Found ${arr[i]}, incrementing count at index ${countIdx}`);
      await sleep(800);
    }

    setPhase('accumulating');
    setMessage("Phase 2: Accumulating counts to find exact positions");
    setActiveArrayIdx(-1);
    await sleep(1500);

    for (let i = 1; i < count.length; i++) {
      setActiveCountIdx(i);
      count[i] += count[i - 1];
      setCountArray([...count]);
      setMessage(`Count[${i}] = Count[${i}] + Count[${i - 1}] => ${count[i]}`);
      await sleep(800);
    }

    setPhase('placing');
    setMessage("Phase 3: Placing elements into correct positions in output array (Iterating backwards)");
    await sleep(1500);

    let output = new Array(arr.length).fill(null);
    let newSortedIndexes = [];

    for (let i = arr.length - 1; i >= 0; i--) {
      setActiveArrayIdx(i);
      let countIdx = arr[i] - min;
      setActiveCountIdx(countIdx);

      let outPos = count[countIdx] - 1;
      setMessage(`Placing ${arr[i]} at output index ${outPos}`);

      output[outPos] = arr[i];
      count[countIdx]--;
      setCountArray([...count]);

      setArray([...output.map(n => n === null ? '' : n)]); // Temporary update for visual tracking
      newSortedIndexes.push(outPos);
      setSortedIndexes([...newSortedIndexes]);

      await sleep(1000);
    }

    setArray([...output]);
    setActiveArrayIdx(-1);
    setActiveCountIdx(-1);
    setPhase('done');
    setMessage("Array is sorted!");
    setIsSorting(false);
  };

  return (
    <VisualizerContainer
      title="Counting Sort"
      description="Counting sort is a sorting technique based on keys between a specific range. It works by counting the number of objects having distinct key values (kind of hashing)."
      timeComplexity={{ best: "O(n + k)", average: "O(n + k)", worst: "O(n + k)" }}
      code={countingSortCode}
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

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: phase === 'done' ? 'var(--success)' : 'var(--warning)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', alignItems: 'center' }}>
        {/* Main Array */}
        <div style={{ width: '100%' }}>
          <h4 style={{ marginBottom: '10px', color: 'var(--text-muted)', textAlign: 'center' }}>Main Array</h4>
          <div style={{
            display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center',
            padding: '20px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)'
          }}>
            {array.map((num, i) => {
              const isActive = i === activeArrayIdx;
              const isSorted = sortedIndexes.includes(i) || phase === 'done';

              let style = {};
              if (isActive) {
                style = { background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000', transform: 'translateY(-10px)' };
              } else if (isSorted && num !== '') {
                style = { background: 'var(--success)', borderColor: 'var(--success)', color: '#fff' };
              } else if (num === '') {
                style = { background: 'transparent', borderStyle: 'dashed' };
              }

              return (
                <div key={i} className="array-box" style={{ ...style, transition: 'all 0.3s' }}>
                  {num}
                  <span style={{ position: 'absolute', bottom: '-22px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{i}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Count Array */}
        {countArray.length > 0 && (
          <div style={{ width: '100%', maxWidth: '800px' }}>
            <h4 style={{ marginBottom: '10px', color: 'var(--text-muted)', textAlign: 'center' }}>Count Array</h4>
            <div style={{
              display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'center',
              padding: '20px', background: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-focus)'
            }}>
              {countArray.map((count, i) => {
                const isActive = i === activeCountIdx;

                let style = { width: '40px', height: '40px', fontSize: '1rem' };
                if (isActive) {
                  style = { ...style, background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff', transform: 'scale(1.1)' };
                }

                return (
                  <div key={i} className="array-box" style={{ ...style, transition: 'all 0.2s', flexDirection: 'column' }}>
                    <span>{count}</span>
                    <span style={{ position: 'absolute', bottom: '-22px', fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 'bold' }}>
                      val:{i + minVal}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </VisualizerContainer>
  );
};

export default CountingSortVisualizer;
