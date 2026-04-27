export const theoryData = {
  LinearSearchVisualizer: {
    spaceComplexity: "O(1)",
    useCases: ["Small unsorted datasets", "When array is constantly being modified", "Hardware with memory constraints"],
    theory: "Linear Search sequentially checks each element of the list until a match is found or the whole list has been searched. It is simple but inefficient for large datasets."
  },
  BinarySearchVisualizer: {
    spaceComplexity: "O(1) (Iterative)",
    useCases: ["Dictionaries or phone books", "In-memory sorted database lookup", "Finding boundaries or ranges in ordered arrays"],
    theory: "Binary Search is a divide-and-conquer algorithm that halves the search space at each step. It requires the input array to be strictly sorted. The algorithm compares the target with the middle element; if it's smaller, it searches the left half, otherwise the right half."
  },
  BubbleSortVisualizer: {
    spaceComplexity: "O(1)",
    useCases: ["Educational purposes", "When array is almost sorted (adaptive bubble sort)", "Systems with extremely strict memory limits"],
    theory: "Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. This 'bubbles' the largest elements to the end. It's generally slow and only recommended for small or nearly sorted datasets."
  },
  SelectionSortVisualizer: {
    spaceComplexity: "O(1)",
    useCases: ["When memory write operations are expensive (it minimizes swaps)", "Small size arrays"],
    theory: "Selection Sort works by repeatedly finding the minimum element from the unsorted part and putting it at the beginning. It maintains two subarrays: the sorted part at the front and the unsorted part at the back."
  },
  InsertionSortVisualizer: {
    spaceComplexity: "O(1)",
    useCases: ["Small datasets", "Online algorithms (sorting as data is received)", "Almost sorted data"],
    theory: "Insertion Sort builds the final sorted array one item at a time. It takes each element from the unsorted list and inserts it into its correct position within the sorted portion of the list, similar to sorting playing cards in your hands."
  },
  MergeSortVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["Large datasets", "External sorting (linked lists or files)", "When stable sorting is required"],
    theory: "Merge Sort is a highly efficient, stable sorting algorithm based on the divide-and-conquer paradigm. It divides the array into halves, recursively sorts them, and then merges the two sorted halves back together."
  },
  CountingSortVisualizer: {
    spaceComplexity: "O(k) where k is the range of inputs",
    useCases: ["When elements are integers with a small range", "Subroutine in Radix Sort"],
    theory: "Counting Sort is an integer sorting algorithm that operates by counting the number of objects that possess distinct key values. It calculates prefix sums to determine the positions of each key value in the output sequence."
  },
  RadixSortVisualizer: {
    spaceComplexity: "O(n + k)",
    useCases: ["When numbers have a fixed number of digits", "Large lists of integers or strings"],
    theory: "Radix Sort avoids comparison by creating and distributing elements into buckets according to their radix (base). It sorts elements digit-by-digit, starting from the least significant digit (LSD) or most significant digit (MSD), usually employing Counting Sort as a subroutine."
  },
  StackVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["Function call management (Call Stack)", "Undo/Redo operations", "Expression evaluation and syntax parsing"],
    theory: "A Stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle. Elements can only be pushed onto the top of the stack and popped off the top. It serves as a restricted version of an array or linked list."
  },
  QueueVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["Job scheduling (e.g., printer queues)", "Breadth-First Search (BFS)", "Handling asynchronous requests"],
    theory: "A Queue follows the First-In-First-Out (FIFO) principle. Elements are added to the rear (enqueue) and removed from the front (dequeue), making it ideal for tasks processed in the exact order they arrive."
  },
  CircularQueueVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["CPU Scheduling (Round Robin)", "Traffic light management", "Memory management buffers (Ring Buffers)"],
    theory: "A Circular Queue connects the last position back to the first, overcoming the limitation of a linear queue where empty spaces at the front cannot be reused once elements are dequeued. It maximizes memory utilization in fixed-size buffers."
  },
  SinglyLinkedListVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["Dynamic memory allocation", "Implementing Stacks and Queues", "Forward traversal requirements"],
    theory: "A Singly Linked List is a linear structure where each element (node) contains a data part and a reference (pointer) to the next node in the sequence. Unlike arrays, elements are not stored contiguously, allowing dynamic size adjustments."
  },
  DoublyLinkedListVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["Browser history (forward/backward)", "Music playlists", "LRU Cache implementations"],
    theory: "A Doubly Linked List extends the singly linked list by assigning each node an extra pointer that points to the previous node. This bidirectional traversal makes deletion and insertion easier but requires extra memory per node."
  },
  CircularLinkedListVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["Multi-player games (turn switching)", "Time-shifting applications", "Advanced scheduling algorithms"],
    theory: "In a Circular Linked List, the final node's next pointer points back to the first node instead of null, creating a loop. This is useful for continuous loop traversal without a defined end."
  },
  OpenHashingVisualizer: {
    spaceComplexity: "O(n + m) (m = table size)",
    useCases: ["When table load factor is very high", "When deletion frequency is high", "Memory-constrained environments needing flexible arrays"],
    theory: "Open Hashing (Separate Chaining) resolves collisions by allowing multiple elements to hash to the same bucket. Each bucket holds a linked list (or another structure) of all entries mapping to that index, keeping the structure robust against high collision rates."
  },
  ClosedHashingVisualizer: {
    spaceComplexity: "O(m) (m = table size)",
    useCases: ["High performance cache systems", "When memory strictness prohibits linked lists", "Hash implementations inside language internals"],
    theory: "Closed Hashing (Open Addressing) resolves collisions by probing for the next available slot within the array itself. Common probing techniques include linear probing, quadratic probing, and double hashing. It is highly cache friendly."
  },
  RecursionVisualizer: {
    spaceComplexity: "O(n) (due to call stack depth)",
    useCases: ["Tree and graph traversals (DFS)", "Solving puzzle games (Sudoku, Hanoi)", "Mathematical computations (Factorial)"],
    theory: "Recursion involves a function calling itself to break a complex problem down into simpler sub-problems. It always requires a 'base case' to terminate the recursive chain; otherwise, it results in a stack overflow."
  },
  PolishNotationVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["Hardware calculators (HP calculators)", "Compiler syntax tree generation", "Fast math expression evaluation"],
    theory: "Polish Notation (Prefix) and Reverse Polish Notation (Postfix) are ways of writing mathematical expressions without parentheses. RPN is naturally evaluated using a Stack, as operands are pushed and operators trigger evaluation of the top elements."
  },
  HeapSortVisualizer: {
    spaceComplexity: "O(1)",
    useCases: ["Systems concerned with security and predictability (guaranteed O(n log n))", "Priority Queues implementations", "Embedded systems with strict memory bounds (due to O(1) space)"],
    theory: "Heap Sort relies on a Binary Heap data structure. First, the unsorted array is transformed into a Max-Heap. Once the largest item is at the root, it is replaced with the last item of the heap, and the heap size is reduced by 1. The max-heapify operation is then applied to the root to restore the heap property. This is repeated until the heap is empty."
  },
  BFSVisualizer: {
    spaceComplexity: "O(V)",
    useCases: ["Shortest path and minimum spanning tree for unweighted graph", "Peer to peer networks", "Crawlers in search engines", "Social Networking Websites"],
    theory: "Breadth-First Search (BFS) is an algorithm for traversing or searching tree or graph data structures. It starts at the tree root (or some arbitrary node of a graph) and explores all of the neighbor nodes at the present depth prior to moving on to the nodes at the next depth level. It uses a Queue to keep track of the next location to visit."
  },
  DFSVisualizer: {
    spaceComplexity: "O(V) (due to call stack or explicit stack)",
    useCases: ["Finding connected components", "Topological sorting", "Solving puzzles like mazes where you have to make a decision and backtrack", "Path finding"],
    theory: "Depth-First Search (DFS) explores as far as possible along each branch before backtracking. It usually uses a Stack data structure natively via function recursion calls or explicitly. DFS uses a visited array to keep track of already visited nodes to avoid infinite loops."
  },
  BellmanFordVisualizer: {
    spaceComplexity: "O(V)",
    useCases: ["Routing protocols like RIP (Routing Information Protocol)", "Finding shortest paths when edges can have negative weights", "Identifying negative weight cycles in financial arbitrage systems"],
    theory: "Bellman-Ford computes shortest paths from a single source vertex to all of the other vertices in a weighted digraph. While slower than Dijkstra's algorithm, it is more versatile as it is capable of handling graphs in which some edge weights are negative numbers. It relies on the principle of relaxation."
  },
  AVLTreeVisualizer: {
    spaceComplexity: "O(n)",
    useCases: ["Database indexing structures", "Fast memory allocation strategies", "Sets and dictionaries implementations where logarithmic time complexity for lookups, insertions, and deletions is required"],
    theory: "An AVL tree is a self-balancing binary search tree. In an AVL tree, the heights of the two child subtrees of any node differ by at most one. If at any time they differ by more than one, rebalancing is done to restore this property directly via rotations (LL, RR, LR, RL)."
  }
};
