import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Plus, Search, RotateCcw } from 'lucide-react';

const bstCode = `class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }

  insert(val) {
    const newNode = new Node(val);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    let current = this.root;
    while (true) {
      if (val < current.val) {
        if (!current.left) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  search(val) {
    let current = this.root;
    while (current) {
      if (val === current.val) return true;
      if (val < current.val) current = current.left;
      else current = current.right;
    }
    return false;
  }
}`;

const BSTVisualizer = () => {
  const [nodes, setNodes] = useState([]); // {id: val, x, y, level, parentId, isLeft}
  const [edges, setEdges] = useState([]); // {from: id, to: id}
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("Insert a number to start building the BST.");
  const [isAnimating, setIsAnimating] = useState(false);
  const [highlightedNode, setHighlightedNode] = useState(null);

  const reset = () => {
    setNodes([]);
    setEdges([]);
    setInputValue("");
    setMessage("Insert a number to start building the BST.");
    setIsAnimating(false);
    setHighlightedNode(null);
  };

  const handleInsert = async () => {
    if (!inputValue.trim() || isNaN(inputValue)) {
      setMessage("Please enter a valid numeric value.");
      return;
    }
    const val = parseInt(inputValue);
    setIsAnimating(true);
    setInputValue("");
    
    if (nodes.find(n => n.id === val)) {
      setMessage(`Value ${val} already exists in the BST.`);
      setIsAnimating(false);
      return;
    }

    if (nodes.length === 0) {
      setNodes([{ id: val, x: 50, y: 15, level: 0 }]);
      setMessage(`Inserted ${val} as Root.`);
      setIsAnimating(false);
      return;
    }

    setMessage(`Inserting ${val}...`);
    let currentId = nodes[0].id; // Root
    let level = 0;
    
    while (true) {
      setHighlightedNode(currentId);
      await new Promise(r => setTimeout(r, 1000));
      
      const currentNode = nodes.find(n => n.id === currentId);
      if (val < currentId) {
        setMessage(`${val} < ${currentId}, going Left...`);
        const leftChildEdge = edges.find(e => e.from === currentId && e.isLeft);
        if (!leftChildEdge) {
          await new Promise(r => setTimeout(r, 800));
          // Insert left
          const newX = currentNode.x - (20 / (level + 1));
          const newY = currentNode.y + 20;
          setNodes(prev => [...prev, { id: val, x: newX, y: newY, level: level + 1 }]);
          setEdges(prev => [...prev, { from: currentId, to: val, isLeft: true }]);
          setMessage(`Inserted ${val} as left child of ${currentId}.`);
          break;
        } else {
          currentId = leftChildEdge.to;
          level++;
        }
      } else {
        setMessage(`${val} > ${currentId}, going Right...`);
        const rightChildEdge = edges.find(e => e.from === currentId && !e.isLeft);
        if (!rightChildEdge) {
          await new Promise(r => setTimeout(r, 800));
          // Insert right
          const newX = currentNode.x + (20 / (level + 1));
          const newY = currentNode.y + 20;
          setNodes(prev => [...prev, { id: val, x: newX, y: newY, level: level + 1 }]);
          setEdges(prev => [...prev, { from: currentId, to: val, isLeft: false }]);
          setMessage(`Inserted ${val} as right child of ${currentId}.`);
          break;
        } else {
          currentId = rightChildEdge.to;
          level++;
        }
      }
    }
    
    setHighlightedNode(null);
    setIsAnimating(false);
  };

  const handleSearch = async () => {
    if (!inputValue.trim() || isNaN(inputValue)) {
      setMessage("Please enter a valid numeric value.");
      return;
    }
    const val = parseInt(inputValue);
    setIsAnimating(true);
    setInputValue("");
    
    if (nodes.length === 0) {
      setMessage("BST is empty.");
      setIsAnimating(false);
      return;
    }

    setMessage(`Searching for ${val}...`);
    let currentId = nodes[0].id;
    let found = false;

    while (currentId !== null) {
      setHighlightedNode(currentId);
      await new Promise(r => setTimeout(r, 1000));
      
      if (val === currentId) {
        setMessage(`Found ${val}!`);
        found = true;
        break;
      }
      
      if (val < currentId) {
        setMessage(`${val} < ${currentId}, going Left...`);
        const leftChildEdge = edges.find(e => e.from === currentId && e.isLeft);
        if (!leftChildEdge) break;
        currentId = leftChildEdge.to;
      } else {
        setMessage(`${val} > ${currentId}, going Right...`);
        const rightChildEdge = edges.find(e => e.from === currentId && !e.isLeft);
        if (!rightChildEdge) break;
        currentId = rightChildEdge.to;
      }
    }

    if (!found) {
      setMessage(`Value ${val} not found in the BST.`);
      setHighlightedNode(null);
    }
    setIsAnimating(false);
  };

  return (
    <VisualizerContainer
      title="Binary Search Tree (BST)"
      description="A Binary Search Tree is a node-based binary tree data structure which has the following properties: The left subtree of a node contains only nodes with keys lesser than the node's key. The right subtree of a node contains only nodes with keys greater than the node's key."
      timeComplexity={{ best: "O(log N)", average: "O(log N)", worst: "O(N)" }}
      code={bstCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Input Value</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              className="input-field"
              type="number"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="e.g. 15"
              style={{ width: '120px' }}
              disabled={isAnimating}
            />
            <button
              className="btn btn-primary"
              onClick={handleInsert}
              disabled={isAnimating || nodes.length >= 15}
            >
              <Plus size={16} /> Insert
            </button>
            <button
              className="btn btn-primary"
              onClick={handleSearch}
              disabled={isAnimating || nodes.length === 0}
              style={{ background: 'var(--accent)', boxShadow: '0 0 10px rgba(139, 92, 246, 0.3)' }}
            >
              <Search size={16} /> Search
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

      <div style={{
        position: 'relative',
        width: '100%',
        height: '400px',
        background: 'var(--bg-base)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        overflow: 'hidden'
      }}>
        {nodes.length === 0 && (
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'var(--text-muted)' }}>
            Tree is empty
          </div>
        )}

        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
          {edges.map((edge, i) => {
            const fromNode = nodes.find(n => n.id === edge.from);
            const toNode = nodes.find(n => n.id === edge.to);
            if (!fromNode || !toNode) return null;
            return (
              <line 
                key={i} 
                x1={`${fromNode.x}%`} 
                y1={`${fromNode.y}%`} 
                x2={`${toNode.x}%`} 
                y2={`${toNode.y}%`} 
                stroke="var(--border)" 
                strokeWidth="2" 
              />
            )
          })}
        </svg>

        {nodes.map((node) => {
          const isHighlighted = highlightedNode === node.id;
          return (
            <div key={node.id} style={{
              position: 'absolute',
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: 'translate(-50%, -50%)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: isHighlighted ? 'var(--warning)' : 'var(--bg-surface)',
              color: isHighlighted ? 'white' : 'var(--text-main)',
              border: `2px solid ${isHighlighted ? 'var(--warning)' : 'var(--primary)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '1rem',
              boxShadow: isHighlighted ? '0 0 15px var(--warning)' : 'none',
              transition: 'all 0.3s ease',
              zIndex: 10
            }}>
              {node.id}
            </div>
          );
        })}
      </div>
    </VisualizerContainer>
  );
};

export default BSTVisualizer;
