import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const dijkstraCode = `// Dijkstra's Shortest Path Algorithm
function dijkstra(graph, startNode) {
  let distances = {};
  let visited = new Set();
  let pq = new PriorityQueue(); // Min-Heap

  // Initialize distances
  for (let node in graph) {
    distances[node] = Infinity;
  }
  distances[startNode] = 0;
  pq.enqueue(startNode, 0);

  while (!pq.isEmpty()) {
    let { node: currNode, priority: currDist } = pq.dequeue();

    if (visited.has(currNode)) continue;
    visited.add(currNode);

    // Check neighbors
    for (let neighbor in graph[currNode]) {
      let weight = graph[currNode][neighbor];
      let newDist = currDist + weight;

      if (newDist < distances[neighbor]) {
        distances[neighbor] = newDist;
        pq.enqueue(neighbor, newDist);
      }
    }
  }
  return distances;
}`;

const graphData = {
  nodes: [
    { id: 'A', x: 20, y: 50 },
    { id: 'B', x: 40, y: 20 },
    { id: 'C', x: 40, y: 80 },
    { id: 'D', x: 70, y: 30 },
    { id: 'E', x: 70, y: 70 },
    { id: 'F', x: 90, y: 50 }
  ],
  edges: [
    { source: 'A', target: 'B', weight: 4 },
    { source: 'A', target: 'C', weight: 2 },
    { source: 'B', target: 'C', weight: 5 },
    { source: 'B', target: 'D', weight: 10 },
    { source: 'C', target: 'E', weight: 3 },
    { source: 'E', target: 'D', weight: 4 },
    { source: 'D', target: 'F', weight: 11 },
    { source: 'E', target: 'F', weight: 8 }
  ]
};

const DijkstraVisualizer = () => {
  const [distances, setDistances] = useState({ A: 0, B: '∞', C: '∞', D: '∞', E: '∞', F: '∞' });
  const [visited, setVisited] = useState([]);
  const [activeEdge, setActiveEdge] = useState(null);
  const [currentNode, setCurrentNode] = useState(null);
  const [message, setMessage] = useState("Click Play to start Dijkstra's algorithm from Node A.");
  const [isAnimating, setIsAnimating] = useState(false);

  const reset = () => {
    setDistances({ A: 0, B: '∞', C: '∞', D: '∞', E: '∞', F: '∞' });
    setVisited([]);
    setActiveEdge(null);
    setCurrentNode(null);
    setMessage("Click Play to start Dijkstra's algorithm from Node A.");
    setIsAnimating(false);
  };

  const getNeighbors = (nodeId) => {
    return graphData.edges.filter(e => e.source === nodeId || e.target === nodeId).map(e => ({
      neighbor: e.source === nodeId ? e.target : e.source,
      weight: e.weight,
      edge: e
    }));
  };

  const startAnimation = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    let dists = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity };
    setDistances({ A: 0, B: '∞', C: '∞', D: '∞', E: '∞', F: '∞' });
    let vis = new Set();

    setMessage("Starting algorithm. Node A distance is 0, others are ∞.");
    await new Promise(r => setTimeout(r, 1500));

    for (let i = 0; i < 6; i++) {
      // Find unvisited node with min distance
      let minDist = Infinity;
      let minNode = null;
      for (let node of graphData.nodes) {
        if (!vis.has(node.id) && dists[node.id] < minDist) {
          minDist = dists[node.id];
          minNode = node.id;
        }
      }

      if (minNode === null) break;

      setCurrentNode(minNode);
      setMessage(`Selected Node ${minNode} (Smallest distance: ${minDist})`);
      await new Promise(r => setTimeout(r, 1500));

      vis.add(minNode);
      setVisited(Array.from(vis));

      const neighbors = getNeighbors(minNode);
      for (let { neighbor, weight, edge } of neighbors) {
        if (vis.has(neighbor)) continue;

        setActiveEdge(edge);
        setMessage(`Checking edge ${minNode} - ${neighbor} (Weight: ${weight})`);
        await new Promise(r => setTimeout(r, 1500));

        let newDist = dists[minNode] + weight;
        if (newDist < dists[neighbor]) {
          setMessage(`Updating distance for ${neighbor}: ${newDist} < ${dists[neighbor] === Infinity ? '∞' : dists[neighbor]}`);
          dists[neighbor] = newDist;
          
          setDistances(prev => ({
            ...prev,
            [neighbor]: newDist
          }));
          await new Promise(r => setTimeout(r, 1500));
        } else {
          setMessage(`No update for ${neighbor}: ${newDist} >= ${dists[neighbor]}`);
          await new Promise(r => setTimeout(r, 1000));
        }
        setActiveEdge(null);
      }
    }

    setCurrentNode(null);
    setMessage("Dijkstra's Algorithm Complete! Shortest paths from A are found.");
    setIsAnimating(false);
  };

  return (
    <VisualizerContainer
      title="Dijkstra's Shortest Path Algorithm"
      description="Dijkstra's algorithm finds the shortest paths from a source node to all other nodes in a graph with non-negative edge weights. It uses a greedy approach, continually selecting the unvisited node with the smallest known distance."
      timeComplexity={{ best: "O((V+E) log V)", average: "O((V+E) log V)", worst: "O((V+E) log V)" }}
      code={dijkstraCode}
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

      <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', padding: '10px', marginBottom: '20px' }}>
        {Object.entries(distances).map(([node, dist]) => (
          <div key={node} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '10px 15px',
            background: visited.includes(node) ? 'var(--primary)' : 'var(--bg-surface)',
            color: visited.includes(node) ? 'white' : 'var(--text-main)',
            borderRadius: '8px',
            border: '1px solid var(--border)',
            minWidth: '60px'
          }}>
            <strong style={{ fontSize: '1.2rem' }}>{node}</strong>
            <span style={{ fontSize: '1.1rem', marginTop: '5px' }}>{dist}</span>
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
          {graphData.edges.map((edge, i) => {
            const source = graphData.nodes.find(n => n.id === edge.source);
            const target = graphData.nodes.find(n => n.id === edge.target);
            const isActive = activeEdge && ((activeEdge.source === edge.source && activeEdge.target === edge.target) || (activeEdge.source === edge.target && activeEdge.target === edge.source));
            
            return (
              <g key={i}>
                <line 
                  x1={`${source.x}%`} 
                  y1={`${source.y}%`} 
                  x2={`${target.x}%`} 
                  y2={`${target.y}%`} 
                  stroke={isActive ? 'var(--warning)' : 'var(--text-muted)'} 
                  strokeWidth={isActive ? "4" : "2"} 
                  opacity={isActive ? 1 : 0.4}
                  style={{ transition: 'all 0.3s' }}
                />
                <text 
                  x={`${(source.x + target.x) / 2}%`} 
                  y={`${(source.y + target.y) / 2 - 2}%`} 
                  fill={isActive ? 'var(--warning)' : 'var(--text-main)'}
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
          const isCurrent = currentNode === node.id;
          
          return (
            <div key={node.id} style={{
              position: 'absolute',
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: 'translate(-50%, -50%)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: isCurrent ? 'var(--warning)' : isVisited ? 'var(--success)' : 'var(--bg-surface)',
              color: (isVisited || isCurrent) ? 'white' : 'var(--text-main)',
              border: `2px solid ${isCurrent ? 'var(--warning)' : isVisited ? 'var(--success)' : 'var(--border)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '1rem',
              boxShadow: isCurrent ? '0 0 15px var(--warning)' : 'none',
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

export default DijkstraVisualizer;
