import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="content-wrapper">
      <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', marginTop: '5vh', marginBottom: '5vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
          Interactive Data Structures & Algorithms
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
          Explore, visualize, and understand fundamental computer science concepts through interactive visualizations and step-by-step executions.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginTop: '40px', textAlign: 'left' }}>

          {/* Searching */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Searching
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/searching/linear" className="home-link">Linear Search</Link></li>
              <li><Link to="/searching/binary" className="home-link">Binary Search</Link></li>
            </ul>
          </div>

          {/* Sorting */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--accent)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Sorting
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/sorting/bubble" className="home-link">Bubble Sort</Link></li>
              <li><Link to="/sorting/selection" className="home-link">Selection Sort</Link></li>
              <li><Link to="/sorting/insertion" className="home-link">Insertion Sort</Link></li>
              <li><Link to="/sorting/merge" className="home-link">Merge Sort</Link></li>
              <li><Link to="/sorting/counting" className="home-link">Counting Sort</Link></li>
              <li><Link to="/sorting/radix" className="home-link">Radix Sort</Link></li>
            </ul>
          </div>

          {/* Stack & Queue */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--warning)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Stack & Queue
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/stack" className="home-link">Stack</Link></li>
              <li><Link to="/queue/linear" className="home-link">Linear Queue</Link></li>
              <li><Link to="/queue/circular" className="home-link">Circular Queue</Link></li>
            </ul>
          </div>

          {/* Linked Lists */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--success)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Linked Lists
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/linked-list/singly" className="home-link">Singly Linked List</Link></li>
              <li><Link to="/linked-list/doubly" className="home-link">Doubly Linked List</Link></li>
              <li><Link to="/linked-list/circular" className="home-link">Circular Linked List</Link></li>
            </ul>
          </div>

          {/* Hash Functions */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--danger)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Hash Functions
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/hashing/open" className="home-link">Open Hashing (Chaining)</Link></li>
              <li><Link to="/hashing/closed" className="home-link">Closed Hashing (Probing)</Link></li>
            </ul>
          </div>

          {/* Recursion & Polish Notation */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ color: 'var(--accent)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Advanced
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/recursion" className="home-link">Recursion (Fact/Fib)</Link></li>
              <li><Link to="/polish-notation" className="home-link">Polish Notation</Link></li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
