import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const treeCode = `// Tree Traversals
class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

function inorder(node) {
  if (node !== null) {
    inorder(node.left);
    console.log(node.val);
    inorder(node.right);
  }
}

function preorder(node) {
  if (node !== null) {
    console.log(node.val);
    preorder(node.left);
    preorder(node.right);
  }
}

function postorder(node) {
  if (node !== null) {
    postorder(node.left);
    postorder(node.right);
    console.log(node.val);
  }
}

function levelOrder(root) {
  if (!root) return;
  let queue = [root];
  while (queue.length > 0) {
    let node = queue.shift();
    console.log(node.val);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
}`;

const treeData = {
  1: { val: 'A', left: 2, right: 3, x: 50, y: 15 },
  2: { val: 'B', left: 4, right: 5, x: 30, y: 40 },
  3: { val: 'C', left: 6, right: 7, x: 70, y: 40 },
  4: { val: 'D', left: null, right: null, x: 15, y: 70 },
  5: { val: 'E', left: null, right: null, x: 45, y: 70 },
  6: { val: 'F', left: null, right: null, x: 55, y: 70 },
  7: { val: 'G', left: null, right: null, x: 85, y: 70 }
};

const traversals = {
  inorder: { name: 'Inorder (L, Root, R)', order: [4, 2, 5, 1, 6, 3, 7] },
  preorder: { name: 'Preorder (Root, L, R)', order: [1, 2, 4, 5, 3, 6, 7] },
  postorder: { name: 'Postorder (L, R, Root)', order: [4, 5, 2, 6, 7, 3, 1] },
  levelorder: { name: 'Level Order (BFS)', order: [1, 2, 3, 4, 5, 6, 7] }
};

const TreeTraversalVisualizer = () => {
  const [activeTab, setActiveTab] = useState('inorder');
  const [highlightedNode, setHighlightedNode] = useState(null);
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [message, setMessage] = useState("Select a traversal type and click Play.");
  const [isAnimating, setIsAnimating] = useState(false);

  const reset = () => {
    setHighlightedNode(null);
    setVisitedNodes([]);
    setMessage("Select a traversal type and click Play.");
    setIsAnimating(false);
  };

  const startAnimation = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setVisitedNodes([]);
    setMessage(`Starting ${traversals[activeTab].name} traversal...`);
    
    const order = traversals[activeTab].order;
    let visited = [];

    for (let i = 0; i < order.length; i++) {
      const nodeId = order[i];
      setHighlightedNode(nodeId);
      
      await new Promise(r => setTimeout(r, 1000));
      
      visited.push(nodeId);
      setVisitedNodes([...visited]);
      setMessage(`Visited Node ${treeData[nodeId].val}`);
      
      await new Promise(r => setTimeout(r, 500));
    }
    
    setHighlightedNode(null);
    setMessage(`${traversals[activeTab].name} traversal complete!`);
    setIsAnimating(false);
  };

  const renderEdges = () => {
    const edges = [];
    Object.keys(treeData).forEach(key => {
      const node = treeData[key];
      if (node.left) {
        edges.push(
          <line key={`${key}-${node.left}`} x1={`${node.x}%`} y1={`${node.y}%`} x2={`${treeData[node.left].x}%`} y2={`${treeData[node.left].y}%`} stroke="var(--border)" strokeWidth="2" />
        );
      }
      if (node.right) {
        edges.push(
          <line key={`${key}-${node.right}`} x1={`${node.x}%`} y1={`${node.y}%`} x2={`${treeData[node.right].x}%`} y2={`${treeData[node.right].y}%`} stroke="var(--border)" strokeWidth="2" />
        );
      }
    });
    return edges;
  };

  return (
    <VisualizerContainer
      title="Tree Traversals"
      description="Visualizing the four standard ways to traverse a binary tree: Inorder, Preorder, Postorder (Depth-First Searches), and Level Order (Breadth-First Search)."
      timeComplexity={{ best: "O(N)", average: "O(N)", worst: "O(N)" }}
      code={treeCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Select Traversal</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            {Object.keys(traversals).map(key => (
              <button 
                key={key}
                className={`btn ${activeTab === key ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { setActiveTab(key); reset(); }}
                disabled={isAnimating}
              >
                {traversals[key].name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Controls</label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button className="btn btn-primary" onClick={startAnimation} disabled={isAnimating}>
              <Play size={16} /> Play Animation
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={isAnimating}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '20px', color: 'var(--text-main)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px', minHeight: '50px', flexWrap: 'wrap' }}>
        {visitedNodes.map((id, index) => (
          <div key={index} style={{
            width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--primary)', color: 'white', borderRadius: '50%', fontWeight: 'bold'
          }}>
            {treeData[id].val}
          </div>
        ))}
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
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
          {renderEdges()}
        </svg>

        {Object.keys(treeData).map(key => {
          const id = parseInt(key);
          const node = treeData[id];
          const isVisited = visitedNodes.includes(id);
          const isHighlighted = highlightedNode === id;
          
          return (
            <div key={key} style={{
              position: 'absolute',
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: 'translate(-50%, -50%)',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: isHighlighted ? 'var(--warning)' : isVisited ? 'var(--primary)' : 'var(--bg-surface)',
              color: (isHighlighted || isVisited) ? 'white' : 'var(--text-main)',
              border: `2px solid ${isHighlighted ? 'var(--warning)' : 'var(--border)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '1.2rem',
              boxShadow: isHighlighted ? '0 0 15px var(--warning)' : 'none',
              transition: 'all 0.3s ease',
              zIndex: 10
            }}>
              {node.val}
            </div>
          );
        })}
      </div>
    </VisualizerContainer>
  );
};

export default TreeTraversalVisualizer;
