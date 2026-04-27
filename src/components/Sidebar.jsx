import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Search,
  ArrowDownUp,
  Layers,
  AlignJustify,
  Link,
  Hash,
  Repeat,
  Calculator
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/', label: 'Overview', icon: <Home size={20} /> },
  { path: '/comparisons', label: 'Comparisons Data', icon: <AlignJustify size={20} /> },
  { path: '/searching/linear', label: 'Linear Search', icon: <Search size={20} /> },
  { path: '/searching/binary', label: 'Binary Search', icon: <Search size={20} /> },
  { path: '/sorting/bubble', label: 'Bubble Sort', icon: <ArrowDownUp size={20} /> },
  { path: '/sorting/selection', label: 'Selection Sort', icon: <ArrowDownUp size={20} /> },
  { path: '/sorting/insertion', label: 'Insertion Sort', icon: <ArrowDownUp size={20} /> },
  { path: '/sorting/merge', label: 'Merge Sort', icon: <ArrowDownUp size={20} /> },
  { path: '/sorting/counting', label: 'Counting Sort', icon: <ArrowDownUp size={20} /> },
  { path: '/sorting/radix', label: 'Radix Sort', icon: <ArrowDownUp size={20} /> },
  { path: '/sorting/heap', label: 'Heap Sort', icon: <ArrowDownUp size={20} /> },
  { path: '/stack', label: 'Stack Data Structure', icon: <Layers size={20} /> },
  { path: '/queue/linear', label: 'Linear Queue', icon: <AlignJustify size={20} /> },
  { path: '/queue/circular', label: 'Circular Queue', icon: <AlignJustify size={20} /> },
  { path: '/linked-list/singly', label: 'Singly Linked List', icon: <Link size={20} /> },
  { path: '/linked-list/doubly', label: 'Doubly Linked List', icon: <Link size={20} /> },
  { path: '/linked-list/circular', label: 'Circular Linked List', icon: <Link size={20} /> },
  { path: '/linked-list/advanced', label: 'Advanced Operations', icon: <Link size={20} /> },
  { path: '/trees/avl', label: 'AVL Tree (Balancing)', icon: <Layers size={20} /> },
  { path: '/trees/bst', label: 'Binary Search Tree', icon: <Layers size={20} /> },
  { path: '/trees/traversals', label: 'Tree Traversals', icon: <Layers size={20} /> },
  { path: '/hashing/open', label: 'Open Hashing (Chaining)', icon: <Hash size={20} /> },
  { path: '/hashing/closed', label: 'Closed Hashing (Probing)', icon: <Hash size={20} /> },
  { path: '/hashing/concepts', label: 'Load Factor & Rehashing', icon: <Hash size={20} /> },
  { path: '/graphs/bfs', label: 'Breadth-First Search', icon: <Hash size={20} /> },
  { path: '/graphs/dfs', label: 'Depth-First Search', icon: <Hash size={20} /> },
  { path: '/graphs/bellman-ford', label: 'Bellman-Ford', icon: <Hash size={20} /> },
  { path: '/graphs/dijkstra', label: 'Dijkstra\'s Algorithm', icon: <Hash size={20} /> },
  { path: '/graphs/mst', label: 'Minimum Spanning Tree', icon: <Hash size={20} /> },
  { path: '/graphs/topological', label: 'Topological Sort', icon: <Hash size={20} /> },
  { path: '/recursion', label: 'Recursion', icon: <Repeat size={20} /> },
  { path: '/polish-notation', label: 'Polish Notation', icon: <Hash size={20} /> },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="logo">
          <span className="logo-icon"></span>
          FZDashboard
        </h1>
      </div>
      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-footer">
        <p>Interactive Data Structures & Algorithms</p>
      </div>
    </aside>
  );
};

export default Sidebar;
