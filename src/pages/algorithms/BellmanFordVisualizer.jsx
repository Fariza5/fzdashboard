import React, { useState } from 'react';
import VisualizerContainer from '../../components/VisualizerContainer';
import { Play, RotateCcw } from 'lucide-react';

const bellmanFordCode = `async function BellmanFord(graph, V, source) {
  let dist = new Array(V).fill(Infinity);
  dist[source] = 0;

  // Relax all edges |V| - 1 times
  for (let i = 0; i < V - 1; i++) {
    for (let {u, v, w} of graph.edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
      }
    }
  }

  // Check for negative-weight cycles
  for (let {u, v, w} of graph.edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      console.log("Graph contains negative weight cycle");
      return;
    }
  }
  return dist;
}`;

// Edges list [u, v, w]
const edges = [
  { u: 0, v: 1, w: -1 },
  { u: 0, v: 2, w: 4 },
  { u: 1, v: 2, w: 3 },
  { u: 1, v: 3, w: 2 },
  { u: 1, v: 4, w: 2 },
  { u: 3, v: 2, w: 5 },
  { u: 3, v: 1, w: 1 },
  { u: 4, v: 3, w: -3 }
];

const numVertices = 5;

const nodePositions = {
  0: { top: '50%', left: '10%' },
  1: { top: '20%', left: '40%' },
  2: { top: '80%', left: '40%' },
  3: { top: '20%', left: '80%' },
  4: { top: '80%', left: '80%' },
};

const BellmanFordVisualizer = () => {
  const [distances, setDistances] = useState(Array(numVertices).fill('∞'));
  const [currentEdge, setCurrentEdge] = useState(null);
  const [message, setMessage] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const reset = () => {
    setDistances(Array(numVertices).fill('∞'));
    setCurrentEdge(null);
    setMessage("");
    setIsSearching(false);
  };

  const startBellmanFord = async () => {
    if (isSearching) return;
    setIsSearching(true);
    reset();
    setMessage("Starting Bellman-Ford from Node 0");

    let dist = Array(numVertices).fill(Infinity);
    dist[0] = 0;

    setDistances(dist.map(d => d === Infinity ? '∞' : d));
    await new Promise(r => setTimeout(r, 800));

    // Relax edges V - 1 times
    for (let i = 0; i < numVertices - 1; i++) {
      setMessage(`Iteration ${i + 1} of ${numVertices - 1} - Relaxing all edges...`);
      await new Promise(r => setTimeout(r, 800));

      for (let j = 0; j < edges.length; j++) {
        const { u, v, w } = edges[j];
        setCurrentEdge(j);

        // Show current edge check
        let msg = `Checking edge ${u} -> ${v} (Weight: ${w}).\n`;
        if (dist[u] !== Infinity) {
          msg += `Can we improve dist[${v}] (${dist[v] === Infinity ? '∞' : dist[v]}) through node ${u} (${dist[u]} + ${w} = ${dist[u] + w})?`;
        } else {
          msg += `Node ${u} holds ∞. Skipped.`;
        }
        setMessage(msg);
        await new Promise(r => setTimeout(r, 800));

        if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          setDistances(dist.map(d => d === Infinity ? '∞' : d));
          setMessage(`Relaxed! dist[${v}] is now ${dist[v]}.`);
          await new Promise(r => setTimeout(r, 800));
        }
      }
    }

    setCurrentEdge(null);
    setMessage("Checking for negative weight cycles...");
    await new Promise(r => setTimeout(r, 800));

    let cycleFound = false;
    for (let j = 0; j < edges.length; j++) {
      const { u, v, w } = edges[j];
      setCurrentEdge(j);
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        cycleFound = true;
        break;
      }
      await new Promise(r => setTimeout(r, 200));
    }

    setCurrentEdge(null);
    if (cycleFound) {
      setMessage("Graph contains a negative weight cycle!");
    } else {
      setMessage("Bellman-Ford Completed! Shortest paths found.");
    }
    setIsSearching(false);
  };

  const renderEdges = () => {
    return (
      <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        {edges.map((edge, index) => {
          const { u, v, w } = edge;
          const isCurrent = currentEdge === index;
          const strokeColor = isCurrent ? "var(--warning)" : "var(--border)";
          const strokeWidth = isCurrent ? "4" : "2";

          // Simple calculation for label position and arrowhead mapping
          let x1 = parseFloat(nodePositions[u].left);
          let y1 = parseFloat(nodePositions[u].top);
          let x2 = parseFloat(nodePositions[v].left);
          let y2 = parseFloat(nodePositions[v].top);
          let mx = (x1 + x2) / 2;
          let my = (y1 + y2) / 2;

          return (
            <g key={index}>
              <defs>
                <marker id={`arrow-${index}`} markerWidth="10" markerHeight="10" refX="25" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L9,3 z" fill={strokeColor} />
                </marker>
              </defs>
              <line
                x1={`${x1}%`}
                y1={`${y1}%`}
                x2={`${x2}%`}
                y2={`${y2}%`}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                markerEnd={`url(#arrow-${index})`}
              />
              <text x={`${mx}%`} y={`${my}%`} fill={strokeColor} fontSize="14" fontWeight="bold" dy="-5" dx="5">
                {w}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <VisualizerContainer
      title="Bellman-Ford Algorithm"
      description="Bellman-Ford is a single-source shortest path algorithm that can handle graphs with negative edge weights. It iteratively relaxes edges, guaranteeing the shortest path after |V|-1 iterations if no negative weight cycle exists."
      timeComplexity={{ best: "O(E)", average: "O(V×E)", worst: "O(V×E)" }}
      code={bellmanFordCode}
    >
      <div className="controls" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Controls</label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              className="btn btn-primary"
              onClick={startBellmanFord}
              disabled={isSearching}
            >
              <Play size={16} /> Start Algorithm
            </button>
            <button className="btn btn-outline" onClick={reset} disabled={isSearching}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: '30px', marginBottom: '10px', color: 'var(--text-main)', fontWeight: 500, whiteSpace: 'pre-wrap' }}>
        {message}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
        <div style={{ padding: '10px 20px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--bg-panel)' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginRight: '10px' }}>Distances (from 0): </span>
          <span style={{ fontWeight: 'bold' }}>
            {distances.map((d, i) => `[${i}]: ${d}`).join(' | ')}
          </span>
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
          let dist = distances[n];

          let style = { background: 'var(--bg-panel)', borderColor: 'var(--border)', color: 'var(--text-main)' };

          if (dist !== '∞' && Number(dist) < Infinity) {
            style = { background: 'var(--success)', borderColor: 'var(--success)', color: '#fff' };
          }
          if (n === 0) {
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

export default BellmanFordVisualizer;
