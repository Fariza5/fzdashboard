import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const radixSortCode = `async function radixSort(arr) {
  let max = Math.max(...arr);
  
  // Do counting sort for every digit. Note that 
  // instead of passing digit number, exp is passed. 
  // exp is 10^i where i is current digit number
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    await countingSortByDigit(arr, exp);
  }
  return arr;
}

async function countingSortByDigit(arr, exp) {
  let output = new Array(arr.length).fill(0);
  let count = new Array(10).fill(0);
  
  for (let i = 0; i < arr.length; i++) {
    count[Math.floor(arr[i] / exp) % 10]++;
  }
  
  for (let i = 1; i < 10; i++) {
    count[i] += count[i - 1];
  }
  
  for (let i = arr.length - 1; i >= 0; i--) {
    output[count[Math.floor(arr[i] / exp) % 10] - 1] = arr[i];
    count[Math.floor(arr[i] / exp) % 10]--;
  }
  
  for (let i = 0; i < arr.length; i++) {
    arr[i] = output[i];
  }
}`;

const RadixSortVisualizer = () => {
  const [arrayStr, setArrayStr] = useState("170, 45, 75, 90, 802, 24, 2, 66");
  const [array, setArray] = useState([170, 45, 75, 90, 802, 24, 2, 66]);

  const [buckets, setBuckets] = useState(Array(10).fill([]));
  const [currentExp, setCurrentExp] = useState(0); // 1, 10, 100
  const [activeItem, setActiveItem] = useState(-1);

  const [isSorting, setIsSorting] = useState(false);
  const [message, setMessage] = useState("");
  const [showBuckets, setShowBuckets] = useState(false);

  const handleUpdateArray = () => {
    let newArr = arrayStr.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n) && n >= 0);
    if (newArr.length > 0) {
      setArray(newArr);
      reset();
    } else {
      setMessage("Please enter valid non-negative numbers");
    }
  };

  const reset = () => {
    setBuckets(Array(10).fill([]));
    setCurrentExp(0);
    setActiveItem(-1);
    setShowBuckets(false);
    setIsSorting(false);
    setMessage("");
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
    setMessage(`Finding max element (${max}) to determine number of digits.`);
    await sleep(1500);

    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      setCurrentExp(exp);
      setShowBuckets(true);
      setMessage(`Sorting by digit: ${exp === 1 ? 'Ones' : exp === 10 ? 'Tens' : exp === 100 ? 'Hundreds' : exp + 's'}`);
      await sleep(1500);

      // Distribute into buckets
      let newBuckets = Array(10).fill().map(() => []);
      for (let i = 0; i < arr.length; i++) {
        setActiveItem(i);
        let digit = Math.floor(arr[i] / exp) % 10;
        newBuckets[digit].push(arr[i]);
        setBuckets([...newBuckets]);

        setMessage(`Moving ${arr[i]} into bucket ${digit}`);
        await sleep(500);
      }

      setActiveItem(-1);
      setMessage(`Reconstructing array from buckets...`);
      await sleep(1000);

      // Reconstruct
      let index = 0;
      for (let i = 0; i < 10; i++) {
        for (let j = 0; j < newBuckets[i].length; j++) {
          arr[index] = newBuckets[i][j];
          setArray([...arr]);

          // Clear from bucket visually
          let tempBuckets = [...newBuckets];
          tempBuckets[i] = tempBuckets[i].slice(j + 1);
          setBuckets(tempBuckets);

          index++;
          await sleep(300);
        }
      }

      setBuckets(Array(10).fill([]));
    }

    setShowBuckets(false);
    setCurrentExp(0);
    setMessage("Array is sorted!");
    setIsSorting(false);
  };

  return (
    <VisualizerContainer
      title="Radix Sort"
      description="Radix Sort is a non-comparative sorting algorithm. It avoids comparison by creating and distributing elements into buckets according to their radix (base)."
      timeComplexity={{ best: "O(nk)", average: "O(nk)", worst: "O(nk)" }}
      code={radixSortCode}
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

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: !isSorting && message === "Array is sorted!" ? 'var(--success)' : 'var(--warning)', fontWeight: 500 }}>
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
              const isActive = i === activeItem;

              let style = {};
              if (isActive) {
                style = { background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000', transform: 'translateY(-10px)' };
              } else if (!isSorting && message === "Array is sorted!") {
                style = { background: 'var(--success)', borderColor: 'var(--success)', color: '#fff' };
              }

              // Highlight active digit
              let displayNum = num.toString();
              let highlighted = displayNum;
              if (currentExp > 0 && !isActive) {
                let digitIdx = displayNum.length - 1 - Math.log10(currentExp);
                if (digitIdx >= 0 && digitIdx < displayNum.length) {
                  highlighted = (
                    <span>
                      {displayNum.substring(0, digitIdx)}
                      <span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2em' }}>{displayNum[digitIdx]}</span>
                      {displayNum.substring(digitIdx + 1)}
                    </span>
                  );
                }
              }

              return (
                <div key={i} className="array-box" style={{ ...style, transition: 'all 0.3s', width: 'auto', padding: '0 10px', minWidth: '50px' }}>
                  {currentExp > 0 ? highlighted : num}
                </div>
              );
            })}
          </div>
        </div>

        {/* Buckets */}
        {showBuckets && (
          <div style={{ width: '100%' }}>
            <h4 style={{ marginBottom: '10px', color: 'var(--text-muted)', textAlign: 'center' }}>Buckets (0-9)</h4>
            <div style={{
              display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center',
              padding: '20px', background: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-focus)'
            }}>
              {buckets.map((bucket, i) => (
                <div key={i} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', width: '80px',
                  border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)',
                  padding: '10px 5px', minHeight: '150px'
                }}>
                  <div style={{ color: 'var(--accent)', fontWeight: 'bold', borderBottom: '1px solid var(--border)', width: '100%', textAlign: 'center', paddingBottom: '5px', marginBottom: '10px' }}>
                    {i}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%', alignItems: 'center', justifyContent: 'flex-end', flex: 1 }}>
                    {bucket.map((num, j) => (
                      <div key={j} style={{
                        background: 'var(--primary)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem'
                      }}>
                        {num}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </VisualizerContainer>
  );
};

export default RadixSortVisualizer;
