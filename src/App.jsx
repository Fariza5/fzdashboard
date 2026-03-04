import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import LinearSearchVisualizer from './pages/algorithms/LinearSearchVisualizer';
import BinarySearchVisualizer from './pages/algorithms/BinarySearchVisualizer';
import BubbleSortVisualizer from './pages/algorithms/BubbleSortVisualizer';
import SelectionSortVisualizer from './pages/algorithms/SelectionSortVisualizer';
import InsertionSortVisualizer from './pages/algorithms/InsertionSortVisualizer';
import MergeSortVisualizer from './pages/algorithms/MergeSortVisualizer';
import CountingSortVisualizer from './pages/algorithms/CountingSortVisualizer';
import RadixSortVisualizer from './pages/algorithms/RadixSortVisualizer';
import StackVisualizer from './pages/algorithms/StackVisualizer';
import QueueVisualizer from './pages/algorithms/QueueVisualizer';
import CircularQueueVisualizer from './pages/algorithms/CircularQueueVisualizer';
import SinglyLinkedListVisualizer from './pages/algorithms/SinglyLinkedListVisualizer';
import DoublyLinkedListVisualizer from './pages/algorithms/DoublyLinkedListVisualizer';
import CircularLinkedListVisualizer from './pages/algorithms/CircularLinkedListVisualizer';
import OpenHashingVisualizer from './pages/algorithms/OpenHashingVisualizer';
import ClosedHashingVisualizer from './pages/algorithms/ClosedHashingVisualizer';
import RecursionVisualizer from './pages/algorithms/RecursionVisualizer';
import PolishNotationVisualizer from './pages/algorithms/PolishNotationVisualizer';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/searching/linear" element={<LinearSearchVisualizer />} />
          <Route path="/searching/binary" element={<BinarySearchVisualizer />} />

          <Route path="/sorting/bubble" element={<BubbleSortVisualizer />} />
          <Route path="/sorting/selection" element={<SelectionSortVisualizer />} />
          <Route path="/sorting/insertion" element={<InsertionSortVisualizer />} />
          <Route path="/sorting/merge" element={<MergeSortVisualizer />} />
          <Route path="/sorting/counting" element={<CountingSortVisualizer />} />
          <Route path="/sorting/radix" element={<RadixSortVisualizer />} />

          <Route path="/stack" element={<StackVisualizer />} />
          <Route path="/queue/linear" element={<QueueVisualizer />} />
          <Route path="/queue/circular" element={<CircularQueueVisualizer />} />
          <Route path="/linked-list/singly" element={<SinglyLinkedListVisualizer />} />
          <Route path="/linked-list/doubly" element={<DoublyLinkedListVisualizer />} />
          <Route path="/linked-list/circular" element={<CircularLinkedListVisualizer />} />

          <Route path="/hashing/open" element={<OpenHashingVisualizer />} />
          <Route path="/hashing/closed" element={<ClosedHashingVisualizer />} />

          <Route path="/recursion" element={<RecursionVisualizer />} />
          <Route path="/polish-notation" element={<PolishNotationVisualizer />} />

          {/* We will add algorithm routes here later */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
