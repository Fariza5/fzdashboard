import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const mstCode = `// Prim's Minimum Spanning Tree Algorithm
function primMST(graph, startNode) {
  let mst = [];
  let visited = new Set();
  let pq = new PriorityQueue(); // Min-Heap based on edge weight

  // Add all edges from startNode to PQ
  visited.add(startNode);
  for (let edge of graph.getEdges(startNode)) {
    pq.enqueue(edge, edge.weight);
  }

  while (!pq.isEmpty() && visited.size < graph.nodes.length) {
    let edge = pq.dequeue();
    let toNode = edge.target;

    if (!visited.has(toNode)) {
      visited.add(toNode);
      mst.push(edge);

      for (let nextEdge of graph.getEdges(toNode)) {
        if (!visited.has(nextEdge.target)) {
          pq.enqueue(nextEdge, nextEdge.weight);
        }
      }
    }
  }
  return mst;
}`;

const graphData = {
  nodes: [
    { id: 'A', x: 20, y: 50 },
    { id: 'B', x: 40, y: 20 },
    { id: 'C', x: 40, y: 80 },
    { id: 'D', x: 70, y: 20 },
    { id: 'E', x: 70, y: 80 },
    { id: 'F', x: 90, y: 50 }
  ],
  edges: [
    { source: 'A', target: 'B', weight: 4 },
    { source: 'A', target: 'C', weight: 4 },
    { source: 'B', target: 'C', weight: 2 },
    { source: 'B', target: 'D', weight: 3 },
    { source: 'C', target: 'E', weight: 2 },
    { source: 'C', target: 'D', weight: 4 },
    { source: 'D', target: 'E', weight: 3 },
    { source: 'D', target: 'F', weight: 3 },
    { source: 'E', target: 'F', weight: 3 }
  ]
};

const MSTVisualizer = () => {
  const [visited, setVisited] = useState([]);
  const [mstEdges, setMstEdges] = useState([]);
  const [activeEdge, setActiveEdge] = useState(null);
  const [message, setMessage] = useState("Click Play to start Prim's Algorithm from Node A.");
  const [isAnimating, setIsAnimating] = useState(false);

  const reset = () => {
    setVisited([]);
    setMstEdges([]);
    setActiveEdge(null);
    setMessage("Click Play to start Prim's Algorithm from Node A.");
    setIsAnimating(false);
  };

  const getEdgesFromNode = (nodeId) => {
    return graphData.edges.filter(e => e.source === nodeId || e.target === nodeId).map(e => ({
      source: nodeId,
      target: e.source === nodeId ? e.target : e.source,
      weight: e.weight,
      originalEdge: e
    }));
  };

  const startAnimation = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    let vis = new Set(['A']);
    setVisited(['A']);
    let mst = [];
    setMstEdges([]);
    
    // Available edges to consider (frontier)
    let edgesToConsider = getEdgesFromNode('A');

    setMessage("Starting algorithm from Node A.");
    await new Promise(r => setTimeout(r, 1500));

    while (vis.size < graphData.nodes.length && edgesToConsider.length > 0) {
      // Find minimum weight edge in the frontier
      edgesToConsider.sort((a, b) => a.weight - b.weight);
      
      let minEdge = null;
      let minIndex = -1;
      
      for (let i = 0; i < edgesToConsider.length; i++) {
        if (!vis.has(edgesToConsider[i].target)) {
          minEdge = edgesToConsider[i];
          minIndex = i;
          break;
        }
      }

      if (!minEdge) break;

      setActiveEdge(minEdge.originalEdge);
      setMessage(`Selected edge ${minEdge.source} - ${minEdge.target} with minimum weight ${minEdge.weight}`);
      await new Promise(r => setTimeout(r, 1500));

      // Remove the chosen edge
      edgesToConsider.splice(minIndex, 1);
      
      // Add target to visited
      vis.add(minEdge.target);
      setVisited(Array.from(vis));
      
      // Add to MST
      mst.push(minEdge.originalEdge);
      setMstEdges([...mst]);
      
      setMessage(`Added Node ${minEdge.target} to the Minimum Spanning Tree.`);
      await new Promise(r => setTimeout(r, 1000));
      
      // Add new edges from the newly visited node to the frontier
      const newEdges = getEdgesFromNode(minEdge.target);
      for (let e of newEdges) {
        if (!vis.has(e.target)) {
          edgesToConsider.push(e);
        }
      }
      setActiveEdge(null);
    }

    setMessage("Prim's Algorithm Complete! Minimum Spanning Tree found.");
    setIsAnimating(false);
  };

  return (
    <VisualizerContainer
      title="Minimum Spanning Tree (Prim's Algorithm)"
      description="Prim's algorithm is a greedy algorithm that finds a minimum spanning tree for a weighted undirected graph. This means it finds a subset of the edges that forms a tree that includes every vertex, where the total weight of all the edges in the tree is minimized."
      timeComplexity={{ best: "O(E log V)", average: "O(E log V)", worst: "O(E log V)" }}
      code={mstCode}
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
          {graphData.edges.map((edge, i) => {
            const source = graphData.nodes.find(n => n.id === edge.source);
            const target = graphData.nodes.find(n => n.id === edge.target);
            
            const isMstEdge = mstEdges.some(e => 
              (e.source === edge.source && e.target === edge.target) || 
              (e.source === edge.target && e.target === edge.source)
            );
            
            const isActive = activeEdge && ((activeEdge.source === edge.source && activeEdge.target === edge.target) || (activeEdge.source === edge.target && activeEdge.target === edge.source));
            
            return (
              <g key={i}>
                <line 
                  x1={`${source.x}%`} 
                  y1={`${source.y}%`} 
                  x2={`${target.x}%`} 
                  y2={`${target.y}%`} 
                  stroke={isActive ? 'var(--warning)' : isMstEdge ? 'var(--success)' : 'var(--border)'} 
                  strokeWidth={isActive || isMstEdge ? "4" : "2"} 
                  opacity={isMstEdge || isActive ? 1 : 0.3}
                  style={{ transition: 'all 0.3s' }}
                />
                <text 
                  x={`${(source.x + target.x) / 2}%`} 
                  y={`${(source.y + target.y) / 2 - 2}%`} 
                  fill={isActive ? 'var(--warning)' : isMstEdge ? 'var(--success)' : 'var(--text-main)'}
                  fontSize="14"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {edge.weight}
                </text>
              </g>
            );
          })}
        </svg>

        {graphData.nodes.map(node => {
          const isVisited = visited.includes(node.id);
          
          return (
            <div key={node.id} style={{
              position: 'absolute',
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: 'translate(-50%, -50%)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: isVisited ? 'var(--success)' : 'var(--bg-surface)',
              color: isVisited ? 'white' : 'var(--text-main)',
              border: `2px solid ${isVisited ? 'var(--success)' : 'var(--border)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '1rem',
              boxShadow: isVisited ? '0 0 15px rgba(16, 185, 129, 0.4)' : 'none',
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

export default MSTVisualizer;
