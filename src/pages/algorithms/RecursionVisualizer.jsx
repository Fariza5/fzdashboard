import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const recursionCode = `// Factorial Recursion
function factorial(n) {
  // Base case
  if (n === 0 || n === 1) {
    return 1;
  }
  // Recursive case
  return n * factorial(n - 1);
}

// Fibonacci Recursion
function fibonacci(n) {
  // Base case
  if (n <= 1) {
    return n;
  }
  // Recursive case
  return fibonacci(n - 1) + fibonacci(n - 2);
}
`;

const RecursionVisualizer = () => {
  const [type, setType] = useState('factorial'); // 'factorial' or 'fibonacci'
  const [inputValue, setInputValue] = useState(type === 'factorial' ? "5" : "4");
  const [message, setMessage] = useState("");

  const [callStack, setCallStack] = useState([]); // [{ id, fn, arg, state: 'calling'|'returning', result: null }]
  const [isProcessing, setIsProcessing] = useState(false);

  const reset = () => {
    setCallStack([]);
    setMessage("");
    setIsProcessing(false);
  };

  const handleTypeChange = (newType) => {
    setType(newType);
    setInputValue(newType === 'factorial' ? "5" : "4");
    reset();
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  // --- Factorial Logic ---
  const visualizeFactorial = async (n) => {
    let stack = [];
    let idCounter = 0;

    const fact = async (num, depth) => {
      const id = idCounter++;
      const frame = { id, fn: 'factorial', arg: num, state: 'calling', result: null, depth };

      stack = [...stack, frame];
      setCallStack([...stack]);
      setMessage(`Calling factorial(${num})`);
      await sleep(1000);

      if (num === 0 || num === 1) {
        setMessage(`Base case reached for factorial(${num}) => 1`);
        await sleep(1000);

        // returning
        stack = stack.map(f => f.id === id ? { ...f, state: 'returning', result: 1 } : f);
        setCallStack([...stack]);
        setMessage(`Returning ${1} from factorial(${num})`);
        await sleep(1000);

        stack = stack.filter(f => f.id !== id);
        setCallStack([...stack]);
        return 1;
      }

      const subResult = await fact(num - 1, depth + 1);

      const res = num * subResult;

      stack = stack.map(f => f.id === id ? { ...f, state: 'returning', result: res } : f);
      setCallStack([...stack]);
      setMessage(`Returning ${num} * ${subResult} = ${res} from factorial(${num})`);
      await sleep(1000);

      stack = stack.filter(f => f.id !== id);
      setCallStack([...stack]);

      return res;
    };

    const finalResult = await fact(n, 0);
    setMessage(`Final Result: factorial(${n}) = ${finalResult}`);
  };

  // --- Fibonacci Logic ---
  const visualizeFibonacci = async (n) => {
    let stack = [];
    let idCounter = 0;

    const fib = async (num, depth) => {
      const id = idCounter++;
      const frame = { id, fn: 'fibonacci', arg: num, state: 'calling', result: null, depth };

      stack = [...stack, frame];
      setCallStack([...stack]);
      setMessage(`Calling fibonacci(${num})`);
      await sleep(1000);

      if (num <= 1) {
        setMessage(`Base case reached for fibonacci(${num}) => ${num}`);
        await sleep(1000);

        stack = stack.map(f => f.id === id ? { ...f, state: 'returning', result: num } : f);
        setCallStack([...stack]);
        setMessage(`Returning ${num} from fibonacci(${num})`);
        await sleep(1000);

        stack = stack.filter(f => f.id !== id);
        setCallStack([...stack]);
        return num;
      }

      const res1 = await fib(num - 1, depth + 1);
      const res2 = await fib(num - 2, depth + 1);

      const res = res1 + res2;

      // Re-add to stack locally just to show return visually if it was popped
      stack = [...stack, { id, fn: 'fibonacci', arg: num, state: 'returning', result: res, depth }];
      setCallStack([...stack]);
      setMessage(`Returning ${res1} + ${res2} = ${res} from fibonacci(${num})`);
      await sleep(1000);

      stack = stack.filter(f => f.id !== id);
      setCallStack([...stack]);

      return res;
    };

    const finalResult = await fib(n, 0);
    setMessage(`Final Result: fibonacci(${n}) = ${finalResult}`);
  };

  const handleStart = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val) || val < 0) {
      setMessage("Please enter a valid non-negative number.");
      return;
    }

    // Limit for visualization
    if (type === 'factorial' && val > 8) {
      setMessage("Please use a number <= 8 for factorial visualization.");
      return;
    }
    if (type === 'fibonacci' && val > 5) {
      setMessage("Please use a number <= 5 for fibonacci visualization. It grows exponentially.");
      return;
    }

    reset();
    setIsProcessing(true);

    if (type === 'factorial') {
      await visualizeFactorial(val);
    } else {
      await visualizeFibonacci(val);
    }

    setIsProcessing(false);
  };

  return (
    <VisualizerContainer
      title="Recursion (Factorial & Fibonacci)"
      description="Recursion is a method of solving a computational problem where the solution depends on solutions to smaller instances of the same problem. A recursive function calls itself to solve smaller subproblems."
      timeComplexity={{
        best: type === 'factorial' ? "O(n) (Fact)" : "O(2^n) (Fib)",
        average: type === 'factorial' ? "O(n) (Fact)" : "O(2^n) (Fib)",
        worst: type === 'factorial' ? "O(n) (Fact)" : "O(2^n) (Fib)"
      }}
      code={recursionCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Algorithm Type</label>
          <div style={{ display: 'flex', background: 'var(--bg-surface)', padding: '4px', borderRadius: 'var(--radius-md)' }}>
            <button
              className={`btn ${type === 'factorial' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => handleTypeChange('factorial')}
              disabled={isProcessing}
              style={{ border: 'none' }}
            >
              Factorial
            </button>
            <button
              className={`btn ${type === 'fibonacci' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => handleTypeChange('fibonacci')}
              disabled={isProcessing}
              style={{ border: 'none' }}
            >
              Fibonacci
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Value (n)</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              type="number"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              min="0"
              max={type === 'factorial' ? "8" : "5"}
              style={{ width: '100px' }}
              disabled={isProcessing}
            />
            <button
              className="btn btn-primary"
              onClick={handleStart}
              disabled={isProcessing}
            >
              <Play size={16} /> Visualize
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={isProcessing}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: message.includes('Final') ? 'var(--success)' : 'var(--warning)', fontWeight: 500, fontSize: '1.1rem' }}>
        {message}
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: '30px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        minHeight: '400px'
      }}>

        {/* Call Stack Visual representation */}
        <div style={{ width: '100%', maxWidth: '600px' }}>
          <h4 style={{ color: 'var(--text-muted)', marginBottom: '15px', borderBottom: '1px solid var(--border)', paddingBottom: '10px' }}>
            Call Stack (Grows Downward)
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {callStack.length === 0 && !message.includes('Final') ? (
              <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Stack is empty. Click visualize to start.</div>
            ) : (
              callStack.map((frame, index) => {
                return (
                  <div key={`${frame.id}-${frame.state}`} style={{
                    background: frame.state === 'calling' ? 'var(--bg-surface-hover)' : 'rgba(16, 185, 129, 0.1)',
                    border: `1px solid ${frame.state === 'calling' ? 'var(--primary-hover)' : 'var(--success)'}`,
                    borderRadius: 'var(--radius-sm)',
                    padding: '15px 20px',
                    marginLeft: `${frame.depth * 25}px`, // Indent based on depth
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.3s ease',
                    transform: 'translateX(0)',
                    opacity: 1
                  }}>
                    <div style={{ fontFamily: 'monospace', fontSize: '1.1rem', color: 'var(--text-main)', fontWeight: 'bold' }}>
                      {frame.fn}(<span style={{ color: 'var(--accent)' }}>{frame.arg}</span>)
                    </div>
                    <div style={{
                      color: frame.state === 'calling' ? 'var(--warning)' : 'var(--success)',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}>
                      {frame.state === 'calling' ? (
                        <span>executing...</span>
                      ) : (
                        <>
                          <span>returns</span>
                          <span style={{ background: 'var(--success)', color: 'white', padding: '2px 8px', borderRadius: '4px' }}>{frame.result}</span>
                        </>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

      </div>
    </VisualizerContainer>
  );
};

export default RecursionVisualizer;
