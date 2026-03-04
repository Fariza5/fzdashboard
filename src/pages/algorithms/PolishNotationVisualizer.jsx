import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const polishNotationCode = `// Evaluate Postfix Expression
function evaluatePostfix(exp) {
  let stack = [];
  for (let i = 0; i < exp.length; i++) {
    let char = exp[i];
    
    if (!isNaN(parseInt(char))) {
      stack.push(parseInt(char));
    } else if (['+', '-', '*', '/'].includes(char)) {
      let val1 = stack.pop();
      let val2 = stack.pop();
      
      switch (char) {
        case '+': stack.push(val2 + val1); break;
        case '-': stack.push(val2 - val1); break;
        case '*': stack.push(val2 * val1); break;
        case '/': stack.push(Math.trunc(val2 / val1)); break;
      }
    }
  }
  return stack.pop();
}

// Evaluate Prefix Expression
function evaluatePrefix(exp) {
  let stack = [];
  for (let i = exp.length - 1; i >= 0; i--) {
    let char = exp[i];
    
    if (!isNaN(parseInt(char))) {
      stack.push(parseInt(char));
    } else if (['+', '-', '*', '/'].includes(char)) {
      let val1 = stack.pop();
      let val2 = stack.pop();
      
      switch (char) {
        case '+': stack.push(val1 + val2); break;
        case '-': stack.push(val1 - val2); break;
        case '*': stack.push(val1 * val2); break;
        case '/': stack.push(Math.trunc(val1 / val2)); break;
      }
    }
  }
  return stack.pop();
}`;

const PolishNotationVisualizer = () => {
  const [type, setType] = useState('postfix'); // 'postfix' or 'prefix'
  const [expression, setExpression] = useState(type === 'postfix' ? "231*+9-" : "-+2*319");

  const [stack, setStack] = useState([]);
  const [tokens, setTokens] = useState([]);
  const [activeTokenIdx, setActiveTokenIdx] = useState(-1);
  const [message, setMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [calculationStep, setCalculationStep] = useState(null); // { op, v1, v2, res }

  const handleTypeChange = (newType) => {
    setType(newType);
    // Classic example: 2 + (3 * 1) - 9 = -4
    // Postfix: 2 3 1 * + 9 -
    // Prefix: - + 2 * 3 1 9
    setExpression(newType === 'postfix' ? "231*+9-" : "-+2*319");
    reset();
  };

  const reset = () => {
    setStack([]);
    setTokens([]);
    setActiveTokenIdx(-1);
    setMessage("");
    setCalculationStep(null);
    setIsProcessing(false);
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const isOperator = (char) => ['+', '-', '*', '/'].includes(char);

  const startEvaluation = async () => {
    if (!expression.trim()) {
      setMessage("Please enter an expression.");
      return;
    }

    // Basic validation
    const cleanExp = expression.replace(/\s+/g, '');
    const chars = cleanExp.split('');
    setTokens(chars);
    reset();
    setIsProcessing(true);
    setTokens(chars); // Set again after reset

    let currentStack = [];

    // Postfix goes left-to-right, Prefix goes right-to-left
    const startIndex = type === 'postfix' ? 0 : chars.length - 1;
    const condition = type === 'postfix' ? (i) => i < chars.length : (i) => i >= 0;
    const step = type === 'postfix' ? 1 : -1;

    for (let i = startIndex; condition(i); i += step) {
      setActiveTokenIdx(i);
      let char = chars[i];

      await sleep(800);

      if (!isNaN(parseInt(char))) {
        setMessage(`Read '${char}', it's an operand. Pushing to stack.`);
        currentStack.push(parseInt(char));
        setStack([...currentStack]);
        await sleep(1000);
      } else if (isOperator(char)) {
        if (currentStack.length < 2) {
          setMessage(`Error: Invalid expression. Not enough operands for '${char}'.`);
          setIsProcessing(false);
          return;
        }

        setMessage(`Read operator '${char}'. Popping two operands from stack.`);
        let val1 = currentStack.pop();
        let val2 = currentStack.pop();
        setStack([...currentStack]);
        await sleep(1000);

        // In Postfix, top is right operand, bottom is left.
        // In Prefix, top is left operand, bottom is right.
        let leftOp = type === 'postfix' ? val2 : val1;
        let rightOp = type === 'postfix' ? val1 : val2;
        let res = 0;

        switch (char) {
          case '+': res = leftOp + rightOp; break;
          case '-': res = leftOp - rightOp; break;
          case '*': res = leftOp * rightOp; break;
          case '/': res = Math.trunc(leftOp / rightOp); break;
        }

        setCalculationStep({ op: char, v1: leftOp, v2: rightOp, res });
        setMessage(`Calculating: ${leftOp} ${char} ${rightOp} = ${res}. Pushing result...`);
        await sleep(1500);

        currentStack.push(res);
        setStack([...currentStack]);
        setCalculationStep(null);
        await sleep(800);
      } else {
        setMessage(`Error: Invalid character '${char}'.`);
        setIsProcessing(false);
        return;
      }
    }

    setActiveTokenIdx(-1);

    if (currentStack.length === 1) {
      setMessage(`Evaluation Complete. Final Result: ${currentStack[0]}`);
    } else {
      setMessage(`Error: Invalid expression. Stack has ${currentStack.length} elements left.`);
    }

    setIsProcessing(false);
  };

  return (
    <VisualizerContainer
      title="Polish Notation (Prefix & Postfix)"
      description="Polish Notation (Prefix) and Reverse Polish Notation (Postfix) are ways to write algebraic expressions without parentheses, where operators precede or follow their operands. They are easily evaluated using a Stack algorithm."
      timeComplexity={{ best: "O(n)", average: "O(n)", worst: "O(n)" }}
      code={polishNotationCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Notation Type</label>
          <div style={{ display: 'flex', background: 'var(--bg-surface)', padding: '4px', borderRadius: 'var(--radius-md)' }}>
            <button
              className={`btn ${type === 'postfix' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => handleTypeChange('postfix')}
              disabled={isProcessing}
              style={{ border: 'none' }}
            >
              Postfix (RPN)
            </button>
            <button
              className={`btn ${type === 'prefix' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => handleTypeChange('prefix')}
              disabled={isProcessing}
              style={{ border: 'none' }}
            >
              Prefix
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minWidth: '200px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Expression (Single digits 0-9 & +, -, *, /)</label>
          <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
            <input
              className="input-field"
              value={expression}
              onChange={e => setExpression(e.target.value)}
              placeholder={type === 'postfix' ? "e.g. 231*+9-" : "e.g. -+2*319"}
              style={{ width: '100%' }}
              disabled={isProcessing}
            />
            <button
              className="btn btn-primary"
              onClick={startEvaluation}
              disabled={isProcessing}
              style={{ flexShrink: 0 }}
            >
              <Play size={16} /> Evaluate
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={isProcessing} style={{ flexShrink: 0 }}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: message.includes('Complete') ? 'var(--success)' : message.includes('Error') ? 'var(--danger)' : 'var(--warning)', fontWeight: 500, fontSize: '1.1rem' }}>
        {message}
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px 20px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        minHeight: '400px'
      }}>

        {/* Expression Tape */}
        <div style={{ width: '100%', maxWidth: '600px' }}>
          <h4 style={{ color: 'var(--text-muted)', marginBottom: '10px', textAlign: 'center' }}>
            Expression ({type === 'postfix' ? 'Left to Right →' : '← Right to Left'})
          </h4>
          <div style={{
            display: 'flex',
            gap: '5px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            background: 'var(--bg-surface-hover)',
            padding: '15px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)'
          }}>
            {tokens.length === 0 && <span style={{ color: 'var(--text-muted)' }}>Enter expression and click Evaluate</span>}
            {tokens.map((token, idx) => {
              const isActive = idx === activeTokenIdx;
              return (
                <div key={idx} style={{
                  width: '40px',
                  height: '50px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isActive ? 'var(--primary)' : 'var(--bg-surface)',
                  color: isActive ? 'white' : 'var(--text-main)',
                  border: `2px solid ${isActive ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: '4px',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  transform: isActive ? 'scale(1.1) translateY(-5px)' : 'scale(1)',
                  transition: 'all 0.3s',
                  boxShadow: isActive ? '0 0 15px var(--primary-glow)' : 'none'
                }}>
                  {token}
                </div>
              )
            })}
          </div>
        </div>

        {/* Evaluation Area */}
        <div style={{ display: 'flex', gap: '50px', alignItems: 'flex-end', justifyContent: 'center', width: '100%', maxWidth: '600px' }}>

          {/* Calculation Indicator */}
          <div style={{
            width: '200px',
            height: '150px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-md)',
            border: '1px dashed var(--border-focus)',
            opacity: calculationStep ? 1 : 0.3,
            transition: 'opacity 0.3s'
          }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '10px' }}>Operation</div>
            {calculationStep ? (
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--warning)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span>{calculationStep.v1}</span>
                <span style={{ color: 'var(--accent)' }}>{calculationStep.op}</span>
                <span>{calculationStep.v2}</span>
                <span>=</span>
                <span style={{ color: 'var(--success)' }}>{calculationStep.res}</span>
              </div>
            ) : (
              <div style={{ color: 'var(--text-muted)' }}>Waiting...</div>
            )}
          </div>

          {/* Evaluation Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h4 style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>Operand Stack</h4>
            <div style={{
              width: '100px',
              height: '220px',
              borderLeft: '4px solid var(--border)',
              borderRight: '4px solid var(--border)',
              borderBottom: '4px solid var(--border)',
              borderBottomLeftRadius: '8px',
              borderBottomRightRadius: '8px',
              display: 'flex',
              flexDirection: 'column-reverse',
              alignItems: 'center',
              padding: '5px'
            }}>
              {stack.map((val, idx) => {
                const isTop = idx === stack.length - 1;
                return (
                  <div key={idx} style={{
                    width: '90%',
                    height: '35px',
                    background: 'var(--bg-surface-hover)',
                    margin: '2px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    color: 'var(--text-main)',
                    fontWeight: 'bold',
                    border: isTop ? '2px solid var(--success)' : '1px solid var(--border)',
                    boxShadow: isTop ? '0 0 10px rgba(16, 185, 129, 0.3)' : 'none',
                    transition: 'all 0.3s'
                  }}>
                    {val}
                  </div>
                )
              })}
            </div>
          </div>

        </div>

      </div>
    </VisualizerContainer>
  );
};

export default PolishNotationVisualizer;
