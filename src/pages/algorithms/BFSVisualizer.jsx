import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const bfsCode = `async function BFS(graph, startNode) {
  let visited = new Set();
  let queue = [startNode];
  visited.add(startNode);

  while (queue.length > 0) {
    let node = queue.shift(); // Dequeue
    // Process node...
    
    for (let neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor); // Enqueue
      }
    }
  }
}`;

// A fixed graph for visualization and learning purposes
const graphMap = {
  0: [1, 2],
  1: [0, 3, 4],
  2: [0, 5, 6],
  3: [1],
  4: [1],
  5: [2],
  6: [2]
};

const nodePositions = {
  0: { top: '10%', left: '50%' },
  1: { top: '35%', left: '30%' },
  2: { top: '35%', left: '70%' },
  3: { top: '65%', left: '15%' },
  4: { top: '65%', left: '45%' },
  5: { top: '65%', left: '55%' },
  6: { top: '65%', left: '85%' },
};

const BFSVisualizer = () => {
  const [visitedNodes, setVisitedNodes] = useState(new Set());
  const [queueArr, setQueueArr] = useState([]);
  const [currentNode, setCurrentNode] = useState(null);
  const [message, setMessage] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const reset = () => {
    setVisitedNodes(new Set());
    setQueueArr([]);
    setCurrentNode(null);
    setMessage("");
    setIsSearching(false);
  };

  const startBFS = async () => {
    if (isSearching) return;
    setIsSearching(true);
    reset();
    setMessage("Starting Breadth-First Search from Node 0");

    let visited = new Set();
    let queue = [0];

    visited.add(0);
    setVisitedNodes(new Set(visited));
    setQueueArr([...queue]);
    await new Promise(r => setTimeout(r, 800));

    while (queue.length > 0) {
      let node = queue.shift();
      setCurrentNode(node);
      setQueueArr([...queue]);
      setMessage(`Dequeuing and visiting Node ${node}`);
      await new Promise(r => setTimeout(r, 800));

      let neighbors = graphMap[node];
      for (let neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);

          setVisitedNodes(new Set(visited));
          setQueueArr([...queue]);
          setMessage(`Found unvisited neighbor ${neighbor}, enqueueing...`);
          await new Promise(r => setTimeout(r, 600));
        }
      }
    }

    setCurrentNode(null);
    setMessage("BFS Completed!");
    setIsSearching(false);
  };

  const renderEdges = () => {
    return (
      <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        {/* Helper function to draw lines based on positions above */}
        {Object.keys(graphMap).map((node) => {
          return graphMap[node].map((neighbor) => {
            // Avoid drawing double lines (only draw if node < neighbor)
            if (parseInt(node) < neighbor) {
              return (
                <line
                  key={`${node}-${neighbor}`}
                  x1={nodePositions[node].left}
                  y1={nodePositions[node].top}
                  x2={nodePositions[neighbor].left}
                  y2={nodePositions[neighbor].top}
                  stroke="var(--border)"
                  strokeWidth="3"
                />
              );
            }
            return null;
          });
        })}
      </svg>
    );
  };

  return (
    <VisualizerContainer
      title="Breadth-First Search (BFS)"
      description="BFS is a traversing algorithm where you should start traversing from a selected node (source or starting node) and traverse the graph layerwise thus exploring the neighbour nodes (nodes which are directly connected to source node)."
      timeComplexity={{ best: "O(V + E)", average: "O(V + E)", worst: "O(V + E)" }}
      code={bfsCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Controls</label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              className="btn btn-primary"
              onClick={startBFS}
              disabled={isSearching}
            >
              <Play size={16} /> Start BFS
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={isSearching}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '10px', color: 'var(--text-main)', fontWeight: 500 }}>
        {message}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
        <div style={{ padding: '10px 20px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--bg-panel)' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginRight: '10px' }}>Queue: </span>
          <span style={{ fontWeight: 'bold' }}>{queueArr.length === 0 ? "Empty" : queueArr.join(', ')}</span>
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
        {renderEdges()}
        {Object.keys(nodePositions).map((node) => {
          let n = parseInt(node);
          const isCurrent = currentNode === n;
          const isVisited = visitedNodes.has(n);

          let style = { background: 'var(--bg-panel)', borderColor: 'var(--border)', color: 'var(--text-main)' };

          if (isCurrent) {
            style = { background: 'var(--warning)', borderColor: 'var(--warning)', color: '#000', transform: 'scale(1.2)' };
          } else if (isVisited) {
            style = { background: 'var(--success)', borderColor: 'var(--success)', color: '#fff' };
          } else if (queueArr.includes(n)) {
            style = { background: 'var(--primary)', borderColor: 'var(--primary)', color: '#fff' };
          }

          return (
            <div
              key={n}
              style={{
                position: 'absolute',
                top: nodePositions[node].top,
                left: nodePositions[node].left,
                width: '40px',
                height: '40px',
                marginLeft: '-20px',
                marginTop: '-20px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                border: '2px solid',
                zIndex: 10,
                transition: 'all 0.4s ease',
                ...style
              }}
            >
              {n}
            </div>
          );
        })}
      </div>
    </VisualizerContainer>
  );
};

export default BFSVisualizer;
