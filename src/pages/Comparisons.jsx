import React from 'react';
import { Layers, Activity, GitBranch } from 'lucide-react';
import Quiz from '../components/Quiz';

const Comparisons = () => {
  return (
    <div className="content-wrapper">
      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', background: 'linear-gradient(to right, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
          Algorithms Comparison
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
          Compare performance, complexity, and use-case characteristics of various data structures and algorithms at a glance.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '32px', marginBottom: '40px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--primary)', marginBottom: '24px' }}>
          <Activity size={24} /> Sorting Algorithms
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '16px' }}>Algorithm</th>
                <th style={{ padding: '16px' }}>Best Time</th>
                <th style={{ padding: '16px' }}>Average Time</th>
                <th style={{ padding: '16px' }}>Worst Time</th>
                <th style={{ padding: '16px' }}>Space Complexity</th>
                <th style={{ padding: '16px' }}>Stable?</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Bubble Sort</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(n)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n²)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n²)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(1)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>Yes</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Selection Sort</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n²)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n²)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n²)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(1)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>No</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Insertion Sort</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(n)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n²)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n²)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(1)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>Yes</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Merge Sort</td>
                <td style={{ padding: '16px', color: 'var(--warning)' }}>O(n log n)</td>
                <td style={{ padding: '16px', color: 'var(--warning)' }}>O(n log n)</td>
                <td style={{ padding: '16px', color: 'var(--warning)' }}>O(n log n)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>Yes</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Heap Sort</td>
                <td style={{ padding: '16px', color: 'var(--warning)' }}>O(n log n)</td>
                <td style={{ padding: '16px', color: 'var(--warning)' }}>O(n log n)</td>
                <td style={{ padding: '16px', color: 'var(--warning)' }}>O(n log n)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(1)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>No</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Counting Sort</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(n+k)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(n+k)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(n+k)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(k)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>Yes</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Radix Sort</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(nk)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(nk)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(nk)</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(n+k)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>Yes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '32px', marginBottom: '40px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--accent)', marginBottom: '24px' }}>
          <GitBranch size={24} /> Graph Algorithms
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '16px' }}>Algorithm</th>
                <th style={{ padding: '16px' }}>Time Complexity</th>
                <th style={{ padding: '16px' }}>Space Complexity</th>
                <th style={{ padding: '16px' }}>Weights Supported</th>
                <th style={{ padding: '16px' }}>Primary Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Breadth-First Search (BFS)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(V + E)</td>
                <td style={{ padding: '16px', color: 'var(--warning)' }}>O(V)</td>
                <td style={{ padding: '16px' }}>Unweighted</td>
                <td style={{ padding: '16px' }}>Shortest path in unweighted graphs, traversing level by level</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Depth-First Search (DFS)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(V + E)</td>
                <td style={{ padding: '16px', color: 'var(--warning)' }}>O(V)</td>
                <td style={{ padding: '16px' }}>Unweighted</td>
                <td style={{ padding: '16px' }}>Topological sort, cycle detection, exhausting all paths</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>Bellman-Ford</td>
                <td style={{ padding: '16px', color: 'var(--danger)' }}>O(V × E)</td>
                <td style={{ padding: '16px', color: 'var(--success)' }}>O(V)</td>
                <td style={{ padding: '16px' }}>Positive & Negative</td>
                <td style={{ padding: '16px' }}>Finding shortest paths when graphs have negative edge weights</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <Quiz />
      </div>

    </div>
  );
};

export default Comparisons;
