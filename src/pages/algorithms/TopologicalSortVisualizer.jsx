import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const topoCode = `// Topological Sort (Kahn's Algorithm - BFS based)
function topologicalSort(graph) {
  let inDegree = {};
  for (let node of graph.nodes) inDegree[node] = 0;
  
  // Calculate in-degrees
  for (let u in graph.adjacencyList) {
    for (let v of graph.adjacencyList[u]) {
      inDegree[v]++;
    }
  }

  let queue = [];
  // Add nodes with 0 in-degree
  for (let node in inDegree) {
    if (inDegree[node] === 0) queue.push(node);
  }

  let topoOrder = [];
  while (queue.length > 0) {
    let curr = queue.shift();
    topoOrder.push(curr);

    for (let neighbor of graph.adjacencyList[curr] || []) {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);
      }
    }
  }

  if (topoOrder.length !== graph.nodes.length) {
    throw new Error("Graph contains a cycle!");
  }
  return topoOrder;
}`;

// A DAG for Topological Sort
const graphData = {
  nodes: [
    { id: '1', x: 20, y: 50 },
    { id: '2', x: 40, y: 20 },
    { id: '3', x: 40, y: 80 },
    { id: '4', x: 70, y: 50 },
    { id: '5', x: 90, y: 20 },
    { id: '6', x: 90, y: 80 }
  ],
  edges: [
    { source: '1', target: '2' },
    { source: '1', target: '3' },
    { source: '2', target: '4' },
    { source: '3', target: '4' },
    { source: '4', target: '5' },
    { source: '4', target: '6' }
  ]
};

const TopologicalSortVisualizer = () => {
  const [inDegrees, setInDegrees] = useState({ '1': 0, '2': 1, '3': 1, '4': 2, '5': 1, '6': 1 });
  const [queue, setQueue] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [currentNode, setCurrentNode] = useState(null);
  const [message, setMessage] = useState("Click Play to start Topological Sort (Kahn's Algorithm).");
  const [isAnimating, setIsAnimating] = useState(false);

  const reset = () => {
    setInDegrees({ '1': 0, '2': 1, '3': 1, '4': 2, '5': 1, '6': 1 });
    setQueue([]);
    setSorted([]);
    setCurrentNode(null);
    setMessage("Click Play to start Topological Sort (Kahn's Algorithm).");
    setIsAnimating(false);
  };

  const getNeighbors = (nodeId) => {
    return graphData.edges.filter(e => e.source === nodeId).map(e => e.target);
  };

  const startAnimation = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    let currentInDegrees = { '1': 0, '2': 1, '3': 1, '4': 2, '5': 1, '6': 1 };
    setInDegrees({...currentInDegrees});
    setSorted([]);
    
    let q = ['1']; // Node 1 has in-degree 0
    setQueue([...q]);
    
    setMessage("Calculated In-Degrees. Node '1' has In-Degree 0, adding to Queue.");
    await new Promise(r => setTimeout(r, 1500));

    let order = [];

    while (q.length > 0) {
      let curr = q.shift();
      setCurrentNode(curr);
      setQueue([...q]);
      
      setMessage(`Dequeued ${curr}. Adding to Sorted Order.`);
      order.push(curr);
      setSorted([...order]);
      await new Promise(r => setTimeout(r, 1500));

      const neighbors = getNeighbors(curr);
      for (let neighbor of neighbors) {
        currentInDegrees[neighbor]--;
        setInDegrees({...currentInDegrees});
        setMessage(`Removed edge ${curr} -> ${neighbor}. Decremented ${neighbor}'s in-degree to ${currentInDegrees[neighbor]}.`);
        await new Promise(r => setTimeout(r, 1500));

        if (currentInDegrees[neighbor] === 0) {
          q.push(neighbor);
          setQueue([...q]);
          setMessage(`${neighbor}'s in-degree is 0. Adding to Queue.`);
          await new Promise(r => setTimeout(r, 1500));
        }
      }
      setCurrentNode(null);
    }

    setMessage(`Topological Sort Complete! Order: ${order.join(' → ')}`);
    setIsAnimating(false);
  };

  return (
    <VisualizerContainer
      title="Topological Sort"
      description="Topological Sorting is a linear ordering of vertices such that for every directed edge U → V, vertex U comes before V. It is widely used in task scheduling, resolving dependencies, and finding build orders."
      timeComplexity={{ best: "O(V + E)", average: "O(V + E)", worst: "O(V + E)" }}
      code={topoCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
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

      <div style={{ display: 'flex', gap: '40px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {/* Queue Display */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h4 style={{ marginBottom: '10px', color: 'var(--warning)' }}>Queue (In-Degree 0)</h4>
          <div style={{ display: 'flex', gap: '10px', minHeight: '50px', background: 'var(--bg-surface)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
            {queue.map((node, i) => (
              <div key={i} style={{ width: '40px', height: '40px', background: 'var(--warning)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', fontWeight: 'bold' }}>
                {node}
              </div>
            ))}
          </div>
        </div>

        {/* Sorted Result */}
        <div style={{ flex: 2, minWidth: '300px' }}>
          <h4 style={{ marginBottom: '10px', color: 'var(--success)' }}>Sorted Order</h4>
          <div style={{ display: 'flex', gap: '10px', minHeight: '50px', background: 'var(--bg-surface)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
            {sorted.map((node, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--success)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', fontWeight: 'bold' }}>
                  {node}
                </div>
                {i < sorted.length - 1 && <span style={{ marginLeft: '10px', color: 'var(--text-muted)' }}>→</span>}
              </div>
            ))}
          </div>
        </div>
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
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="25" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="var(--border)" />
            </marker>
            <marker id="arrowhead-faded" markerWidth="10" markerHeight="7" refX="25" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="var(--border)" opacity="0.2" />
            </marker>
          </defs>
          
          {graphData.edges.map((edge, i) => {
            const source = graphData.nodes.find(n => n.id === edge.source);
            const target = graphData.nodes.find(n => n.id === edge.target);
            
            // Edge is faded if its source is already in the sorted array
            const isFaded = sorted.includes(edge.source);
            
            return (
              <line 
                key={i} 
                x1={`${source.x}%`} 
                y1={`${source.y}%`} 
                x2={`${target.x}%`} 
                y2={`${target.y}%`} 
                stroke="var(--border)" 
                strokeWidth="2" 
                opacity={isFaded ? 0.2 : 1}
                markerEnd={`url(#${isFaded ? 'arrowhead-faded' : 'arrowhead'})`}
                style={{ transition: 'opacity 0.5s' }}
              />
            );
          })}
        </svg>

        {graphData.nodes.map(node => {
          const isSorted = sorted.includes(node.id);
          const isCurrent = currentNode === node.id;
          
          return (
            <div key={node.id} style={{
              position: 'absolute',
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: 'translate(-50%, -50%)',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: isCurrent ? 'var(--warning)' : isSorted ? 'var(--success)' : 'var(--bg-surface)',
              color: (isSorted || isCurrent) ? 'white' : 'var(--text-main)',
              border: `2px solid ${isCurrent ? 'var(--warning)' : isSorted ? 'var(--success)' : 'var(--border)'}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isCurrent ? '0 0 15px var(--warning)' : 'none',
              transition: 'all 0.3s ease',
              zIndex: 10
            }}>
              <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{node.id}</span>
              <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>In: {inDegrees[node.id]}</span>
            </div>
          );
        })}
      </div>
    </VisualizerContainer>
  );
};

export default TopologicalSortVisualizer;
