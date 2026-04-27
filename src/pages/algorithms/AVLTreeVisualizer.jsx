import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const avlCode = `// AVL Tree Rotation snippet
function rightRotate(y) {
  let x = y.left;
  let T2 = x.right;

  // Perform rotation
  x.right = y;
  y.left = T2;

  // Update heights
  y.height = Math.max(height(y.left), height(y.right)) + 1;
  x.height = Math.max(height(x.left), height(x.right)) + 1;

  // Return new root
  return x;
}

function leftRotate(x) {
  let y = x.right;
  let T2 = y.left;

  // Perform rotation
  y.left = x;
  x.right = T2;

  // Update heights
  x.height = Math.max(height(x.left), height(x.right)) + 1;
  y.height = Math.max(height(y.left), height(y.right)) + 1;

  // Return new root
  return y;
}`;

// Scenarios defining node positions before and after
const scenarios = {
  LL: {
    name: "Left-Left (LL) Case -> Right Rotation",
    description: "Inserted node in left subtree of left child. Requires a single Right Rotation on the unbalanced node.",
    initial: [
      { id: 30, x: '50%', y: '20%', label: '30 (BF: +2)' },
      { id: 20, x: '30%', y: '50%', label: '20 (BF: +1)' },
      { id: 10, x: '10%', y: '80%', label: '10 (BF: 0)- New' }
    ],
    edgesInitial: [[30, 20], [20, 10]],
    final: [
      { id: 30, x: '70%', y: '60%', label: '30 (BF: 0)' },
      { id: 20, x: '50%', y: '20%', label: '20 (BF: 0)' },
      { id: 10, x: '30%', y: '60%', label: '10 (BF: 0)' }
    ],
    edgesFinal: [[20, 10], [20, 30]]
  },
  RR: {
    name: "Right-Right (RR) Case -> Left Rotation",
    description: "Inserted node in right subtree of right child. Requires a single Left Rotation on the unbalanced node.",
    initial: [
      { id: 10, x: '50%', y: '20%', label: '10 (BF: -2)' },
      { id: 20, x: '70%', y: '50%', label: '20 (BF: -1)' },
      { id: 30, x: '90%', y: '80%', label: '30 (BF: 0)- New' }
    ],
    edgesInitial: [[10, 20], [20, 30]],
    final: [
      { id: 10, x: '30%', y: '60%', label: '10 (BF: 0)' },
      { id: 20, x: '50%', y: '20%', label: '20 (BF: 0)' },
      { id: 30, x: '70%', y: '60%', label: '30 (BF: 0)' }
    ],
    edgesFinal: [[20, 10], [20, 30]]
  },
  LR: {
    name: "Left-Right (LR) Case -> Left-Right Rotation",
    description: "Inserted node in right subtree of left child. Requires Left Rotation on child, then Right Rotation on root.",
    initial: [
      { id: 30, x: '50%', y: '20%', label: '30 (BF: +2)' },
      { id: 10, x: '30%', y: '50%', label: '10 (BF: -1)' },
      { id: 20, x: '45%', y: '80%', label: '20 (BF: 0)- New' }
    ],
    edgesInitial: [[30, 10], [10, 20]],
    final: [
      { id: 30, x: '70%', y: '60%', label: '30 (BF: 0)' },
      { id: 10, x: '30%', y: '60%', label: '10 (BF: 0)' },
      { id: 20, x: '50%', y: '20%', label: '20 (BF: 0)' }
    ],
    edgesFinal: [[20, 10], [20, 30]]
  },
  RL: {
    name: "Right-Left (RL) Case -> Right-Left Rotation",
    description: "Inserted node in left subtree of right child. Requires Right Rotation on child, then Left Rotation on root.",
    initial: [
      { id: 10, x: '50%', y: '20%', label: '10 (BF: -2)' },
      { id: 30, x: '70%', y: '50%', label: '30 (BF: +1)' },
      { id: 20, x: '55%', y: '80%', label: '20 (BF: 0)- New' }
    ],
    edgesInitial: [[10, 30], [30, 20]],
    final: [
      { id: 10, x: '30%', y: '60%', label: '10 (BF: 0)' },
      { id: 30, x: '70%', y: '60%', label: '30 (BF: 0)' },
      { id: 20, x: '50%', y: '20%', label: '20 (BF: 0)' }
    ],
    edgesFinal: [[20, 10], [20, 30]]
  }
};

const AVLTreeVisualizer = () => {
  const [selectedCase, setSelectedCase] = useState("LL");
  const [nodes, setNodes] = useState(scenarios["LL"].initial);
  const [edges, setEdges] = useState(scenarios["LL"].edgesInitial);
  const [message, setMessage] = useState("Select a rotation scenario and click Play.");
  const [isAnimating, setIsAnimating] = useState(false);

  const reset = () => {
    setNodes(scenarios[selectedCase].initial);
    setEdges(scenarios[selectedCase].edgesInitial);
    setMessage(scenarios[selectedCase].description);
    setIsAnimating(false);
  };

  const handleCaseSelect = (e) => {
    const val = e.target.value;
    setSelectedCase(val);
    setNodes(scenarios[val].initial);
    setEdges(scenarios[val].edgesInitial);
    setMessage(scenarios[val].description);
    setIsAnimating(false);
  };

  const startAnimation = async () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // reset to initial state
    setNodes(scenarios[selectedCase].initial);
    setEdges(scenarios[selectedCase].edgesInitial);
    setMessage(`Detecting imbalance in ${scenarios[selectedCase].name}...`);

    await new Promise(r => setTimeout(r, 1200));

    if (selectedCase === "LR" || selectedCase === "RL") {
      setMessage("First partial rotation applied.");
      // We could simulate an intermediate step here, but jumping to final for simplicity
      await new Promise(r => setTimeout(r, 800));
    }

    setMessage(`Applying final rotation for ${scenarios[selectedCase].name}...`);
    setNodes(scenarios[selectedCase].final);
    setEdges(scenarios[selectedCase].edgesFinal);

    await new Promise(r => setTimeout(r, 1000));

    setMessage("Tree is now balanced! Balance Factors (BF) are updated.");
    setIsAnimating(false);
  };

  // Helper to find node by id
  const findNode = (id) => nodes.find(n => n.id === id);

  return (
    <VisualizerContainer
      title="AVL Tree Balancing & Rotations"
      description="AVL tree is a self-balancing Binary Search Tree (BST) where the difference between heights of left and right subtrees (Balance Factor) cannot be more than one for all nodes. If at any time they differ by more than one, rebalancing is done using rotations."
      timeComplexity={{ best: "O(log n)", average: "O(log n)", worst: "O(log n)" }}
      code={avlCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Imbalance Scenario</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <select className="input-field" value={selectedCase} onChange={handleCaseSelect} disabled={isAnimating}>
              <option value="LL">Left-Left (LL)</option>
              <option value="RR">Right-Right (RR)</option>
              <option value="LR">Left-Right (LR)</option>
              <option value="RL">Right-Left (RL)</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Controls</label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              className="btn btn-primary"
              onClick={startAnimation}
              disabled={isAnimating}
            >
              <Play size={16} /> Play Rotation
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={isAnimating}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: 'var(--text-main)', fontWeight: 500, padding: '0 20px' }}>
        {message}
      </div>

      <div style={{
        position: 'relative',
        width: '100%',
        height: '400px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        overflow: 'hidden'
      }}>
        {/* Render Edges */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, transition: 'all 0.5s ease' }}>
          {edges.map(([u, v], index) => {
            const fromNode = findNode(u);
            const toNode = findNode(v);
            if (!fromNode || !toNode) return null;

            return (
              <line
                key={index}
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke="var(--border)"
                strokeWidth="3"
              />
            );
          })}
        </svg>

        {/* Render Nodes */}
        {nodes.map((node) => (
          <div
            key={node.id}
            style={{
              position: 'absolute',
              top: node.y,
              left: node.x,
              transform: 'translate(-50%, -50%)',
              width: '100px',
              height: '40px',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              border: '2px solid var(--border)',
              background: 'var(--bg-panel)',
              color: 'var(--text-main)',
              zIndex: 10,
              transition: 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            {node.label}
          </div>
        ))}
      </div>
    </VisualizerContainer>
  );
};

export default AVLTreeVisualizer;
