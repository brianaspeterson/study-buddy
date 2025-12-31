// FrontendLead Company-Specific Questions
// Sourced from https://frontendlead.com and https://discuss.frontendlead.com
// Real interview questions scraped from interview experience threads
// Last updated: December 2025

import { Question } from '../types';

export interface FrontendLeadQuestion {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'javascript' | 'react' | 'system-design' | 'dsa';
  companies: string[];
  source: string;
  leetcodeEquivalent?: string;
  tags: string[];
}

// ===== OpenAI Interview Questions =====
// Source: https://discuss.frontendlead.com/c/interview-experience/5?tags=openai
export const openAIQuestions: FrontendLeadQuestion[] = [
  // REAL INTERVIEW QUESTIONS FROM DISCUSSION BOARD
  {
    id: "fl-openai-streaming",
    title: "ChatGPT Streaming Text Animation",
    description: `Build the animation text that ChatGPT does on the web experience given a stream of data.

**Real Interview Question** - Asked at OpenAI Senior Frontend Technical Phone Screen (9 YOE)

**Requirements:**
- Accept a stream of data (like SSE or ReadableStream)
- Display text character-by-character with typing animation
- Handle streaming chunks that may arrive at different rates
- Support markdown rendering as text streams in
- Handle errors and connection drops gracefully

**Key Concepts:**
- ReadableStream API
- Server-Sent Events (SSE)
- requestAnimationFrame for smooth animation
- Buffer management for partial chunks

**Example:**
\`\`\`javascript
async function streamText(response, container) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    
    const chunk = decoder.decode(value);
    // Animate each character
    for (const char of chunk) {
      container.textContent += char;
      await sleep(20); // Typing delay
    }
  }
}
\`\`\``,
    difficulty: "hard",
    category: "javascript",
    companies: ["openai"],
    source: "FrontendLead Discussion",
    tags: ["streaming", "async", "animation", "verified-question"],
  },
  {
    id: "fl-openai-ordered-responses",
    title: "Ordered Async Response Display",
    description: `Listen and poll to a data streaming API where the response may come in at different times. Show the responses in the correct order we queried even though some data may come in at different times.

**Real Interview Question** - Asked at OpenAI Senior Frontend 2nd Technical Phone Screen

**Requirements:**
- Make multiple API requests that may resolve out of order
- Display results in the original request order, not response order
- Handle loading states for pending items
- Show results as they come in (don't wait for all)

**Example Scenario:**
Request order: [A, B, C]
Response order: [C, A, B]
Display order: [A, B, C] (but show each as it arrives, placeholder for pending)

**Key Concepts:**
- Promise ordering with index tracking
- Placeholder UI for pending items
- Race conditions handling
- AbortController for cleanup`,
    difficulty: "hard",
    category: "javascript",
    companies: ["openai"],
    source: "FrontendLead Discussion",
    tags: ["async", "promises", "race-conditions", "verified-question"],
  },
  {
    id: "fl-openai-events-banking",
    title: "Event-Based Banking System",
    description: `Create a class that accepts an array of 'events' and has functions to perform various tasks. It was basically a banking scenario and you had to add/deduct people's balances.

**Real Interview Question** - Asked at OpenAI Software Engineer Full Stack (11 YOE)

**Requirements:**
- Process an array of banking events (deposit, withdraw, transfer)
- Track account balances
- Handle event ordering/timestamps
- Support queries for balance at any point in time

**Example:**
\`\`\`javascript
const events = [
  { type: 'deposit', account: 'A', amount: 100, timestamp: 1 },
  { type: 'withdraw', account: 'A', amount: 30, timestamp: 2 },
  { type: 'transfer', from: 'A', to: 'B', amount: 20, timestamp: 3 },
];

const bank = new BankingSystem(events);
bank.getBalance('A'); // 50
bank.getBalance('B'); // 20
bank.getBalanceAt('A', 1); // 100 (after first event)
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["openai", "anthropic"],
    source: "FrontendLead Discussion",
    tags: ["classes", "events", "state-management", "verified-question"],
  },
  {
    id: "fl-openai-chatgpt-ui",
    title: "Design ChatGPT Interface",
    description: `System Design: Build an interface similar to ChatGPT.

**Real Interview Question** - Asked at OpenAI Sr SWE Fullstack/Frontend Onsite

**Topics to Address:**
- Message thread component architecture
- Real-time streaming response display
- Input handling with submit states
- Conversation history management
- Code block rendering with syntax highlighting
- Markdown parsing and rendering
- Loading/typing indicators
- Error handling and retry mechanisms
- Mobile responsiveness

**Frontend Architecture:**
- State management for conversations
- Optimistic UI updates
- Virtualization for long threads
- Keyboard shortcuts
- Accessibility considerations`,
    difficulty: "hard",
    category: "system-design",
    companies: ["openai"],
    source: "FrontendLead Discussion",
    tags: ["system-design", "streaming", "real-time", "verified-question"],
  },
  {
    id: "fl-openai-1",
    title: "Flatten Array",
    description: `Implement a function that flattens a nested array to a specified depth.

**Requirements:**
- Accept an array and optional depth parameter (default: 1)
- Flatten to the specified depth level
- Return a new array without modifying the original
- Handle Infinity as depth for complete flattening

**Example:**
\`\`\`javascript
flatten([1, [2, [3, [4]]]], 1); // [1, 2, [3, [4]]]
flatten([1, [2, [3, [4]]]], Infinity); // [1, 2, 3, 4]
\`\`\``,
    difficulty: "easy",
    category: "javascript",
    companies: ["openai", "airbnb", "figma"],
    source: "FrontendLead",
    leetcodeEquivalent: "2625. Flatten Deeply Nested Array",
    tags: ["arrays", "recursion", "must-know"],
  },
  {
    id: "fl-openai-2",
    title: "Throttle",
    description: `Implement a throttle function that ensures a function is called at most once per wait period.

**Requirements:**
- The function should be called immediately on first invocation
- Subsequent calls within the wait period should be ignored
- After the wait period, the next call should execute
- Preserve the correct 'this' context and arguments

**Example:**
\`\`\`javascript
const throttledFn = throttle(() => console.log('Called!'), 100);
// When attached to scroll, will log at most once per 100ms
window.addEventListener('scroll', throttledFn);
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["openai", "airbnb", "figma", "databricks"],
    source: "FrontendLead",
    tags: ["closures", "timers", "utility", "must-know"],
  },
  {
    id: "fl-openai-3",
    title: "Debounce Function",
    description: `Write a debounce function from scratch and describe where you'd use it in a frontend app.

**Requirements:**
- Delay execution until after wait milliseconds of inactivity
- Cancel pending invocations on new calls
- Preserve 'this' context and arguments
- Add a cancel method for cleanup

**Use Cases:**
- Search input autocomplete
- Window resize handlers
- Button click handlers to prevent double-submissions`,
    difficulty: "medium",
    category: "javascript",
    companies: ["openai", "airbnb", "anthropic", "figma", "databricks"],
    source: "FrontendLead",
    leetcodeEquivalent: "2627. Debounce",
    tags: ["closures", "timers", "utility", "must-know"],
  },
  {
    id: "fl-openai-4",
    title: "Event Emitter Class",
    description: `Create a class that accepts an array of 'events' and has functions to subscribe, unsubscribe, and emit events.

**Requirements:**
- \`on(event, listener)\`: Subscribe to an event
- \`off(event, listener)\`: Unsubscribe from an event
- \`emit(event, ...args)\`: Trigger all listeners for an event
- \`once(event, listener)\`: Subscribe but only trigger once

**Real Interview Context:**
Asked at OpenAI for Software Engineer, Full Stack position (11 YOE candidate).`,
    difficulty: "medium",
    category: "javascript",
    companies: ["openai", "anthropic", "figma", "databricks"],
    source: "FrontendLead",
    leetcodeEquivalent: "2694. Event Emitter",
    tags: ["patterns", "classes", "pub-sub", "must-know"],
  },
  {
    id: "fl-openai-5",
    title: "React Component Double Rendering Debug",
    description: `Find and fix why a React component is rendering twice on every update.

**Common Causes:**
- React.StrictMode in development (intentional)
- Missing dependency array in useEffect
- State updates in useEffect causing loops
- Parent re-renders causing child re-renders
- Incorrect key prop usage

**Debugging Steps:**
1. Check for StrictMode in index.js
2. Add console.log to identify render trigger
3. Use React DevTools Profiler
4. Check useEffect dependencies
5. Verify memoization where needed`,
    difficulty: "medium",
    category: "react",
    companies: ["openai", "airbnb", "databricks"],
    source: "FrontendLead",
    tags: ["react", "debugging", "performance", "hooks"],
  },
  {
    id: "fl-openai-6",
    title: "Design Notifications System",
    description: `Design an architecture for a notifications system that can handle millions of real-time updates.

**Requirements to Address:**
- Real-time delivery mechanism (WebSocket vs SSE vs polling)
- Notification types and priorities
- Read/unread state management
- Notification grouping and batching
- Offline support and queueing
- Performance at scale

**System Design Considerations:**
- Client-side state management
- Optimistic updates
- Caching strategy
- Rate limiting
- Push notification integration`,
    difficulty: "hard",
    category: "system-design",
    companies: ["openai", "reddit", "databricks"],
    source: "FrontendLead",
    tags: ["system-design", "real-time", "websockets", "must-know"],
  },
  {
    id: "fl-openai-7",
    title: "Handle CORS Issues",
    description: `Describe how you would securely handle CORS issues in a frontend application.

**Key Topics:**
- Understanding CORS and Same-Origin Policy
- Preflight requests (OPTIONS)
- Credentials and cookies
- Proxy solutions (dev and production)
- Server-side configuration

**Common Solutions:**
\`\`\`javascript
// Vite/webpack proxy for development
export default {
  server: {
    proxy: {
      '/api': {
        target: 'https://api.example.com',
        changeOrigin: true,
      },
    },
  },
};
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["openai", "airbnb"],
    source: "FrontendLead",
    tags: ["security", "http", "browser", "must-know"],
  },
];

// ===== Airbnb Interview Questions =====
// Source: https://discuss.frontendlead.com/c/interview-experience/5?tags=airbnb
export const airbnbQuestions: FrontendLeadQuestion[] = [
  // REAL INTERVIEW QUESTIONS FROM DISCUSSION BOARD
  {
    id: "fl-airbnb-tabs",
    title: "Tab View UI Component",
    description: `TAB VIEW UI - onclick to display relevant content in each TAB.

**Real Interview Question** - Asked at Airbnb Frontend Phone Screen

**Requirements:**
- Create a tabbed interface component
- Show/hide content panels based on active tab
- Handle click events to switch tabs
- Support keyboard navigation (arrow keys, Enter)
- Proper accessibility with ARIA attributes

**Example:**
\`\`\`jsx
<TabView defaultTab="profile">
  <Tab id="profile" label="Profile">
    <ProfileContent />
  </Tab>
  <Tab id="settings" label="Settings">
    <SettingsContent />
  </Tab>
  <Tab id="notifications" label="Notifications">
    <NotificationsContent />
  </Tab>
</TabView>
\`\`\``,
    difficulty: "medium",
    category: "react",
    companies: ["airbnb"],
    source: "FrontendLead Discussion",
    tags: ["components", "accessibility", "verified-question"],
  },
  {
    id: "fl-airbnb-property-class",
    title: "Class with Dynamic Properties and Listeners",
    description: `Create a CLASS that can ADD PROPERTY and use listeners.

**Real Interview Question** - Asked at Airbnb Frontend Phone Screen

**Requirements:**
- Create a class that supports dynamic property addition
- Implement listener/observer pattern for property changes
- Notify listeners when properties are added or modified
- Support removing listeners

**Example:**
\`\`\`javascript
class ObservableObject {
  constructor() {
    this.properties = {};
    this.listeners = {};
  }
  
  addProperty(key, value) {
    this.properties[key] = value;
    this.notify(key, value);
  }
  
  subscribe(key, callback) {
    if (!this.listeners[key]) this.listeners[key] = [];
    this.listeners[key].push(callback);
    return () => this.unsubscribe(key, callback);
  }
  
  notify(key, value) {
    if (this.listeners[key]) {
      this.listeners[key].forEach(cb => cb(value));
    }
  }
}

const obj = new ObservableObject();
obj.subscribe('name', (val) => console.log('Name changed:', val));
obj.addProperty('name', 'John'); // Logs: "Name changed: John"
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["airbnb"],
    source: "FrontendLead Discussion",
    tags: ["classes", "observer-pattern", "verified-question"],
  },
  {
    id: "fl-airbnb-carousel-countdown",
    title: "Image Carousel with Auto-Advance and Countdown",
    description: `Image carousel where each image has a duration before it automatically moves to the next slide. Display the time in a live countdown.

**Real Interview Question** - Asked at Airbnb SSE Frontend Screening

**Requirements:**
- Display images in a carousel
- Each slide has a configurable duration
- Show live countdown timer for current slide
- Auto-advance to next slide when timer expires
- Support manual navigation (prev/next)
- Pause timer on hover (optional)
- Loop back to first slide after last

**Example:**
\`\`\`jsx
const slides = [
  { image: 'slide1.jpg', duration: 5000 },
  { image: 'slide2.jpg', duration: 3000 },
  { image: 'slide3.jpg', duration: 4000 },
];

<ImageCarousel slides={slides} />
// Shows: [Image] [3.2s remaining] [< Prev] [Next >]
\`\`\``,
    difficulty: "hard",
    category: "react",
    companies: ["airbnb"],
    source: "FrontendLead Discussion",
    tags: ["components", "timers", "animation", "verified-question"],
  },
  {
    id: "fl-airbnb-1",
    title: "Promise.all Implementation",
    description: `Implement your own version of Promise.all.

**Requirements:**
- Accept an iterable of promises
- Return a promise that resolves with an array of all resolved values
- Resolve in the same order as input (not completion order)
- Reject immediately if any promise rejects
- Handle non-promise values

**Example:**
\`\`\`javascript
const promises = [
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
];
promiseAll(promises).then(console.log); // [1, 2, 3]
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["airbnb", "openai", "anthropic", "figma", "databricks"],
    source: "FrontendLead",
    leetcodeEquivalent: "2721. Execute Asynchronous Functions in Parallel",
    tags: ["promises", "async", "must-know"],
  },
  {
    id: "fl-airbnb-2",
    title: "Star Rating Component",
    description: `Build an interactive star rating component in React.

**Requirements:**
- Display filled/empty stars based on rating
- Hover preview of rating
- Click to set rating
- Support half-star ratings
- Keyboard accessible
- Readonly mode for display-only

**Props Interface:**
\`\`\`typescript
interface StarRatingProps {
  value: number;
  onChange: (rating: number) => void;
  max?: number;
  allowHalf?: boolean;
  readonly?: boolean;
}
\`\`\``,
    difficulty: "easy",
    category: "react",
    companies: ["airbnb", "databricks"],
    source: "FrontendLead",
    tags: ["components", "forms", "accessibility", "must-know"],
  },
  {
    id: "fl-airbnb-3",
    title: "Autocomplete Component",
    description: `Build an autocomplete/typeahead input component in React.

**Requirements:**
- Debounced API calls as user types
- Keyboard navigation (up/down arrows, Enter, Escape)
- Highlight matching text in suggestions
- Loading and empty states
- Accessible with ARIA attributes
- Handle race conditions

**Technical Considerations:**
- AbortController for canceling requests
- useRef for tracking latest request
- Proper focus management`,
    difficulty: "hard",
    category: "react",
    companies: ["airbnb", "openai", "anthropic", "figma", "databricks", "reddit"],
    source: "FrontendLead",
    tags: ["components", "async", "accessibility", "must-know"],
  },
  {
    id: "fl-airbnb-4",
    title: "StoreData Pattern",
    description: `Implement a data store pattern similar to React Query or SWR.

**Requirements:**
- Cache API responses by key
- Handle loading, error, and data states
- Support refetching and invalidation
- Stale-while-revalidate pattern
- Deduplication of concurrent requests

**Example API:**
\`\`\`javascript
const { data, isLoading, error, refetch } = useData('/api/users', {
  staleTime: 60000,
  refetchOnFocus: true,
});
\`\`\``,
    difficulty: "hard",
    category: "react",
    companies: ["airbnb", "databricks"],
    source: "FrontendLead",
    tags: ["state-management", "caching", "patterns", "advanced"],
  },
  {
    id: "fl-airbnb-5",
    title: "Array Methods Implementation",
    description: `Implement custom versions of common array methods.

**Required Implementations:**
1. Array.prototype.map
2. Array.prototype.filter  
3. Array.prototype.reduce
4. Array.prototype.find

**Example:**
\`\`\`javascript
Array.prototype.myMap = function(callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }
  return result;
};
\`\`\``,
    difficulty: "easy",
    category: "javascript",
    companies: ["airbnb", "figma"],
    source: "FrontendLead",
    tags: ["arrays", "fundamentals", "must-know"],
  },
];

// ===== Figma Interview Questions =====
// Source: FrontendLead discussion + company-specific patterns
export const figmaQuestions: FrontendLeadQuestion[] = [
  {
    id: "fl-figma-1",
    title: "DOM Tree Traversal",
    description: `Implement functions to traverse and query a DOM-like tree structure.

**Required Functions:**
1. \`getElementById(root, id)\` - find node by id
2. \`getElementsByClassName(root, className)\` - find all nodes with class
3. \`getDepth(root)\` - get max depth of tree

**This is a frontend-specific variation of tree traversal commonly asked at Figma.**

**Example:**
\`\`\`javascript
const tree = {
  id: 'root',
  className: 'container',
  children: [
    { id: 'child1', className: 'item active', children: [] },
    { id: 'child2', className: 'item', children: [
      { id: 'grandchild', className: 'nested', children: [] }
    ]}
  ]
};

getElementById(tree, 'grandchild'); // returns the grandchild node
getElementsByClassName(tree, 'item'); // returns [child1, child2]
getDepth(tree); // returns 3
\`\`\``,
    difficulty: "medium",
    category: "dsa",
    companies: ["figma", "databricks"],
    source: "FrontendLead",
    leetcodeEquivalent: "104. Maximum Depth of Binary Tree",
    tags: ["trees", "dfs", "dom", "must-know"],
  },
  {
    id: "fl-figma-2",
    title: "Undo/Redo System",
    description: `Design and implement an undo/redo system for a document editor.

**Requirements:**
- Support multiple action types (add, delete, modify)
- Efficient memory usage (command pattern vs state snapshots)
- Group related actions
- Clear redo stack on new action

**Implementation Approach:**
\`\`\`typescript
interface Command {
  execute(): void;
  undo(): void;
}

class UndoRedoManager {
  private undoStack: Command[] = [];
  private redoStack: Command[] = [];
  
  execute(command: Command): void;
  undo(): void;
  redo(): void;
}
\`\`\``,
    difficulty: "hard",
    category: "system-design",
    companies: ["figma", "databricks"],
    source: "FrontendLead",
    tags: ["patterns", "command-pattern", "state-management", "advanced"],
  },
  {
    id: "fl-figma-3",
    title: "Layers and Z-Index Management",
    description: `Design a system for managing layers in a design tool.

**Requirements:**
- Add/remove layers
- Reorder layers (bring to front, send to back)
- Group layers
- Handle nested groups
- Efficient render order calculation

**Data Model:**
\`\`\`typescript
interface Layer {
  id: string;
  type: 'shape' | 'text' | 'group';
  zIndex: number;
  children?: Layer[];
  parent?: string;
}
\`\`\``,
    difficulty: "hard",
    category: "system-design",
    companies: ["figma"],
    source: "FrontendLead",
    tags: ["canvas", "data-structures", "trees", "advanced"],
  },
  {
    id: "fl-figma-4",
    title: "Graph Clone",
    description: `Clone a graph represented by nodes with neighbors.

**Requirements:**
- Deep clone the entire graph structure
- Handle cycles (don't infinite loop)
- Preserve neighbor relationships

**Example:**
\`\`\`javascript
// Input: node with neighbors
// Output: deep clone of the entire connected graph
function cloneGraph(node) {
  // Use a Map to track cloned nodes
  const visited = new Map();
  // DFS or BFS to clone
}
\`\`\``,
    difficulty: "medium",
    category: "dsa",
    companies: ["figma", "anthropic"],
    source: "FrontendLead",
    leetcodeEquivalent: "133. Clone Graph",
    tags: ["graphs", "dfs", "hash-map"],
  },
];

// ===== Anthropic Interview Questions =====
// Source: https://discuss.frontendlead.com/c/interview-experience/5?tags=anthropic
export const anthropicQuestions: FrontendLeadQuestion[] = [
  // REAL INTERVIEW QUESTIONS FROM DISCUSSION BOARD
  {
    id: "fl-anthropic-inmemory-cache",
    title: "In-Memory Cache with Collision Handling",
    description: `Design an In Memory cache, how to handle clashes in cache?

**Real Interview Question** - Asked at Anthropic Software Engineer (Frontend) Tech Screening (10+ YOE)

**Requirements:**
- Implement an in-memory cache with get/set operations
- Handle key collisions (hash collisions)
- Support TTL (time-to-live) for cache entries
- Implement eviction strategy (LRU, LFU, or size-based)
- Handle concurrent access considerations

**Extension Questions Asked:**
- How would you handle cache invalidation?
- What happens when cache is full?
- How to handle distributed cache scenarios?

**Example:**
\`\`\`javascript
class Cache {
  constructor(options = { maxSize: 100, defaultTTL: 60000 }) {
    this.store = new Map();
    this.maxSize = options.maxSize;
    this.defaultTTL = options.defaultTTL;
  }
  
  set(key, value, ttl = this.defaultTTL) {
    if (this.store.size >= this.maxSize) {
      this.evict();
    }
    this.store.set(key, {
      value,
      expiry: Date.now() + ttl,
      lastAccessed: Date.now()
    });
  }
  
  get(key) {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiry) {
      this.store.delete(key);
      return undefined;
    }
    entry.lastAccessed = Date.now();
    return entry.value;
  }
}
\`\`\``,
    difficulty: "hard",
    category: "javascript",
    companies: ["anthropic"],
    source: "FrontendLead Discussion",
    tags: ["caching", "data-structures", "system-design", "verified-question"],
  },
  {
    id: "fl-anthropic-kv-store",
    title: "In-Memory Key-Value Store with Queries",
    description: `Design an in memory KV store. Support queries. Thinking about how to scale it if the in memory storage is not enough.

**Real Interview Question** - Asked at Anthropic Staff Fullstack Phone Screen (10 YOE)

**Requirements:**
- Basic CRUD operations (get, set, delete)
- Support for queries (range queries, prefix matching)
- Consider scaling beyond single-machine memory
- Handle persistence/durability

**Scaling Discussion Points:**
- Sharding strategies
- Consistent hashing
- Replication for availability
- Write-ahead logging for durability

**Example:**
\`\`\`javascript
class KVStore {
  constructor() {
    this.data = new Map();
    this.indices = new Map(); // For query optimization
  }
  
  set(key, value) { /* ... */ }
  get(key) { /* ... */ }
  delete(key) { /* ... */ }
  
  // Query support
  getByPrefix(prefix) {
    return [...this.data.entries()]
      .filter(([k]) => k.startsWith(prefix))
      .map(([k, v]) => ({ key: k, value: v }));
  }
  
  getRange(startKey, endKey) {
    return [...this.data.entries()]
      .filter(([k]) => k >= startKey && k <= endKey)
      .map(([k, v]) => ({ key: k, value: v }));
  }
}
\`\`\``,
    difficulty: "hard",
    category: "javascript",
    companies: ["anthropic", "databricks"],
    source: "FrontendLead Discussion",
    tags: ["data-structures", "system-design", "scaling", "verified-question"],
  },
  {
    id: "fl-anthropic-codesignal",
    title: "CodeSignal Progressive Assessment",
    description: `Anthropic uses CodeSignal assessments with progressive complexity levels.

**Real Interview Question** - Asked at Anthropic Software Engineer Growth OA (7 YOE)

**Format:**
The assessment consists of multiple parts with increasing difficulty:

**Part 1:** Basic implementation (arrays, strings, objects)
**Part 2:** Add more requirements to Part 1
**Part 3:** Handle edge cases and optimize
**Part 4:** Full system with all features

**Common Patterns:**
- Bank account / transaction systems
- File system implementation
- Database operations
- Event processing systems

**Key Skills Tested:**
- Clean, modular code that's easy to extend
- Handling changing requirements
- Proper abstraction and separation of concerns
- Test-driven development mindset

**Tips:**
- Don't over-engineer initially
- Make your code easy to modify
- Read all levels before starting
- Time management is critical`,
    difficulty: "hard",
    category: "javascript",
    companies: ["anthropic"],
    source: "FrontendLead Discussion",
    tags: ["assessment", "codesignal", "modularity", "verified-question"],
  },
  {
    id: "fl-anthropic-1",
    title: "Progressive Complexity System",
    description: `Build a system that handles progressively complex requirements (like CodeSignal's multi-level problems).

**Example: Bank Account System**
Level 1: Basic deposit/withdraw
Level 2: Add transfer between accounts
Level 3: Add transaction limits and fees
Level 4: Add interest calculation and scheduling

**Key Skills Tested:**
- Modular code design
- Adapting to changing requirements
- Clean architecture principles
- Test-driven development`,
    difficulty: "hard",
    category: "javascript",
    companies: ["anthropic"],
    source: "FrontendLead",
    tags: ["architecture", "modularity", "codesignal", "advanced"],
  },
  {
    id: "fl-anthropic-2",
    title: "File System Implementation",
    description: `Implement a simple file system with directories and files.

**Required Operations:**
- mkdir(path) - create directory
- touch(path) - create file
- ls(path) - list contents
- rm(path) - remove file/directory
- mv(src, dest) - move file/directory
- find(pattern) - search for files

**Example:**
\`\`\`javascript
const fs = new FileSystem();
fs.mkdir('/home/user');
fs.touch('/home/user/file.txt');
fs.ls('/home'); // ['user']
fs.ls('/home/user'); // ['file.txt']
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["anthropic", "databricks"],
    source: "FrontendLead",
    leetcodeEquivalent: "588. Design In-Memory File System",
    tags: ["data-structures", "trees", "strings", "must-know"],
  },
  {
    id: "fl-anthropic-3",
    title: "Key-Value Database with Transactions",
    description: `Implement a simple key-value store with transaction support.

**Required Operations:**
- set(key, value)
- get(key)
- delete(key)
- begin() - start transaction
- commit() - apply transaction
- rollback() - discard transaction
- Support nested transactions

**Example:**
\`\`\`javascript
const db = new Database();
db.set('a', 1);
db.begin();
db.set('a', 2);
db.get('a'); // 2
db.rollback();
db.get('a'); // 1
\`\`\``,
    difficulty: "hard",
    category: "javascript",
    companies: ["anthropic"],
    source: "FrontendLead",
    tags: ["data-structures", "transactions", "stack", "advanced"],
  },
];

// ===== Databricks Interview Questions =====
// Source: https://discuss.frontendlead.com/c/interview-experience/5?tags=databricks
export const databricksQuestions: FrontendLeadQuestion[] = [
  // REAL INTERVIEW QUESTIONS FROM DISCUSSION BOARD
  {
    id: "fl-databricks-spotify-playlist",
    title: "Design Spotify Playlist Manager",
    description: `Design a music playlist similar to Spotify. The app should allow users to manage (view/create/update) their playlist. They can order items around.

**Real Interview Question** - Asked at Databricks Web Engineer System Design Onsite (10+ YOE)

**Requirements:**
- CRUD operations for playlists
- Drag-and-drop reordering of songs
- Search and add songs to playlist
- Display song metadata (title, artist, duration)
- Handle large playlists efficiently

**Frontend Architecture:**
- Component hierarchy design
- State management approach
- Optimistic updates for reordering
- Virtual scrolling for large lists
- API contract design

**Follow-up: Collaborative Editing**
Design a music playlist that allows multiple people to edit synchronously.
- Real-time sync (WebSocket/CRDT)
- Conflict resolution
- Presence indicators
- Undo/redo across users`,
    difficulty: "hard",
    category: "system-design",
    companies: ["databricks"],
    source: "FrontendLead Discussion",
    tags: ["system-design", "collaboration", "drag-drop", "verified-question"],
  },
  {
    id: "fl-databricks-typeahead",
    title: "Typeahead/Autocomplete Widget",
    description: `Design a type-ahead/autocomplete component. Given a fetch call, explain corner cases.

**Real Interview Question** - Asked at Databricks Frontend Virtual Onsite

**Requirements:**
- Debounced API calls as user types
- Handle race conditions (stale responses)
- Keyboard navigation (up/down, Enter, Escape)
- Highlight matching text
- Loading and empty states
- Error handling

**Corner Cases to Discuss:**
- User types faster than API responds
- Network failures mid-typing
- Empty results handling
- Very long suggestion lists
- Special characters in search
- Accessibility (screen readers)

**Example Implementation:**
\`\`\`javascript
function useTypeahead(fetchFn, debounceMs = 300) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef(null);
  
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    
    // Cancel previous request
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();
    
    const timeout = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await fetchFn(query, abortRef.current.signal);
        setResults(data);
      } catch (e) {
        if (e.name !== 'AbortError') console.error(e);
      } finally {
        setLoading(false);
      }
    }, debounceMs);
    
    return () => clearTimeout(timeout);
  }, [query]);
  
  return { query, setQuery, results, loading };
}
\`\`\``,
    difficulty: "medium",
    category: "react",
    companies: ["databricks", "airbnb", "openai"],
    source: "FrontendLead Discussion",
    tags: ["components", "async", "debounce", "verified-question"],
  },
  {
    id: "fl-databricks-comment-list",
    title: "Comment List with Vanilla JS and CSS",
    description: `Write a comment list using CSS and vanilla JS.

**Real Interview Question** - Asked at Databricks Frontend Tech Screen (Senior)

**Requirements:**
- Render a list of comments from data
- Style with CSS (indentation for nested comments)
- Vanilla JavaScript only (no frameworks)
- Handle nested/threaded comments
- Add expand/collapse for long threads

**JavaScript closures questions were also asked.**

**Example Structure:**
\`\`\`javascript
const comments = [
  { id: 1, text: 'First comment', author: 'User1', replies: [
    { id: 2, text: 'Reply to first', author: 'User2', replies: [] }
  ]},
  { id: 3, text: 'Second comment', author: 'User3', replies: [] }
];

function renderComments(comments, container, depth = 0) {
  comments.forEach(comment => {
    const el = document.createElement('div');
    el.className = 'comment';
    el.style.marginLeft = depth * 20 + 'px';
    el.innerHTML = \`
      <strong>\${comment.author}</strong>
      <p>\${comment.text}</p>
    \`;
    container.appendChild(el);
    
    if (comment.replies.length) {
      renderComments(comment.replies, container, depth + 1);
    }
  });
}
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["databricks", "reddit"],
    source: "FrontendLead Discussion",
    tags: ["vanilla-js", "dom", "css", "verified-question"],
  },
  {
    id: "fl-databricks-kv-store-oo",
    title: "OO/API Design: Key-Value Store",
    description: `OO/API design: K/V store with a bunch of follow-ups.

**Real Interview Question** - Asked at Databricks Frontend Phone Interview

**Base Requirements:**
- get(key): Retrieve value
- set(key, value): Store value
- delete(key): Remove key
- has(key): Check existence

**Follow-up Extensions:**
1. Add TTL support for entries
2. Add namespace support (multi-tenant)
3. Implement transactions (begin/commit/rollback)
4. Add pub/sub for key changes
5. Support batch operations
6. Add persistence (WAL + Snapshots)

**Example with Extensions:**
\`\`\`javascript
class KVStore {
  constructor() {
    this.data = new Map();
    this.ttl = new Map();
    this.subscribers = new Map();
  }
  
  set(key, value, options = {}) {
    this.data.set(key, value);
    if (options.ttl) {
      this.ttl.set(key, Date.now() + options.ttl);
    }
    this.notify(key, value);
  }
  
  get(key) {
    if (this.isExpired(key)) {
      this.delete(key);
      return undefined;
    }
    return this.data.get(key);
  }
  
  subscribe(key, callback) {
    if (!this.subscribers.has(key)) {
      this.subscribers.set(key, new Set());
    }
    this.subscribers.get(key).add(callback);
    return () => this.subscribers.get(key).delete(callback);
  }
}
\`\`\``,
    difficulty: "hard",
    category: "javascript",
    companies: ["databricks", "anthropic"],
    source: "FrontendLead Discussion",
    tags: ["oop", "api-design", "data-structures", "verified-question"],
  },
  {
    id: "fl-databricks-1",
    title: "Async Data Fetching with Caching",
    description: `Implement a data fetching utility with built-in caching.

**Requirements:**
- Cache responses with configurable TTL
- Dedup concurrent requests for same key
- Support cache invalidation
- Handle errors gracefully
- TypeScript-friendly API

**Example:**
\`\`\`typescript
const fetchWithCache = createCachedFetch({
  ttl: 60000, // 1 minute
});

// These should share the same request
const [user1, user2] = await Promise.all([
  fetchWithCache('/api/user/1'),
  fetchWithCache('/api/user/1'),
]);
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["databricks", "airbnb"],
    source: "FrontendLead",
    tags: ["async", "caching", "patterns", "must-know"],
  },
  {
    id: "fl-databricks-2",
    title: "Figma to React Implementation",
    description: `Given a Figma design mockup, implement it as a React component.

**Evaluation Criteria:**
- Pixel-perfect accuracy
- Responsive design
- Component structure
- CSS organization
- Accessibility
- Edge cases handling

**Common Patterns:**
- Use CSS Grid/Flexbox appropriately
- Extract reusable components
- Handle text overflow
- Consider loading states`,
    difficulty: "medium",
    category: "react",
    companies: ["databricks", "figma"],
    source: "FrontendLead",
    tags: ["css", "components", "implementation", "must-know"],
  },
  {
    id: "fl-databricks-3",
    title: "Build System Optimization",
    description: `Analyze and optimize a frontend build system.

**Topics to Address:**
- Bundle size analysis
- Code splitting strategies
- Tree shaking effectiveness
- Dependency optimization
- Build time improvements

**Tools & Techniques:**
- Webpack Bundle Analyzer
- Dynamic imports
- Lazy loading
- Module federation
- Cache optimization`,
    difficulty: "hard",
    category: "system-design",
    companies: ["databricks"],
    source: "FrontendLead",
    tags: ["performance", "build-tools", "optimization", "advanced"],
  },
];

// ===== Reddit Interview Questions =====
// Source: https://discuss.frontendlead.com/c/interview-experience/5?tags=reddit
export const redditQuestions: FrontendLeadQuestion[] = [
  // REAL INTERVIEW QUESTIONS FROM DISCUSSION BOARD
  {
    id: "fl-reddit-comments-vanilla",
    title: "Comment Replies UI with Vanilla JavaScript",
    description: `Create UI around Comment Replies using Vanilla Javascript. Could use React if you are not too comfortable with Vanilla Javascript.

**Real Interview Question** - Asked at Reddit Senior Frontend Engineer Tech Screening

**Requirements:**
1. Do some Object Manipulation of the data obtained from server
2. Render comments with proper nesting
3. Handle reply functionality
4. Style appropriately with CSS

**Key Skills Tested:**
- DOM manipulation without frameworks
- Data transformation (flat to tree structure)
- Event delegation
- CSS for nested structures

**Example Data Transform:**
\`\`\`javascript
// Server returns flat array with parent references
const flatComments = [
  { id: 1, text: 'Comment 1', parentId: null },
  { id: 2, text: 'Reply to 1', parentId: 1 },
  { id: 3, text: 'Comment 2', parentId: null },
  { id: 4, text: 'Reply to reply', parentId: 2 },
];

// Transform to nested structure
function buildTree(comments) {
  const map = new Map();
  const roots = [];
  
  comments.forEach(c => map.set(c.id, { ...c, replies: [] }));
  
  comments.forEach(c => {
    if (c.parentId) {
      map.get(c.parentId).replies.push(map.get(c.id));
    } else {
      roots.push(map.get(c.id));
    }
  });
  
  return roots;
}
\`\`\``,
    difficulty: "medium",
    category: "javascript",
    companies: ["reddit", "databricks"],
    source: "FrontendLead Discussion",
    tags: ["vanilla-js", "dom", "data-transformation", "verified-question"],
  },
  {
    id: "fl-reddit-nested-comments-react",
    title: "Nested Comments with React",
    description: `Given the JSON data of comments, create a react app that renders them in the correct order and with correct nesting.

**Real Interview Question** - Asked at Reddit Senior Frontend Engineer Tech Screen

**The interviewer noted:** "The problem was really fun to solve and uniquely presented compared to other screenings."

**Requirements:**
- Parse comment JSON with parent-child relationships
- Render nested comments with proper indentation
- Maintain correct ordering (chronological or by votes)
- Support collapsing/expanding threads
- Handle deeply nested comments gracefully

**Component Structure:**
\`\`\`jsx
function Comment({ comment, depth = 0 }) {
  const [collapsed, setCollapsed] = useState(false);
  
  return (
    <div className="comment" style={{ marginLeft: depth * 20 }}>
      <div className="comment-header">
        <span className="author">{comment.author}</span>
        <span className="time">{formatTime(comment.timestamp)}</span>
        <button onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? '[+]' : '[-]'}
        </button>
      </div>
      
      {!collapsed && (
        <>
          <div className="comment-body">{comment.text}</div>
          <div className="comment-actions">
            <button>Reply</button>
            <button>Upvote</button>
          </div>
          {comment.replies?.map(reply => (
            <Comment key={reply.id} comment={reply} depth={depth + 1} />
          ))}
        </>
      )}
    </div>
  );
}
\`\`\``,
    difficulty: "medium",
    category: "react",
    companies: ["reddit"],
    source: "FrontendLead Discussion",
    tags: ["components", "recursion", "trees", "verified-question"],
  },
  {
    id: "fl-reddit-1",
    title: "Infinite Scroll Feed",
    description: `Implement an infinite scroll component for a social media feed.

**Requirements:**
- Load more content as user scrolls
- Efficient rendering (virtualization for large lists)
- Handle loading/error states
- Maintain scroll position on navigation
- Work with keyboard navigation

**Implementation Approach:**
\`\`\`javascript
const InfiniteScroll = ({
  items,
  hasMore,
  loadMore,
  renderItem,
  threshold = 100,
}) => {
  // Use IntersectionObserver for efficiency
  // Implement virtual scrolling for large lists
};
\`\`\``,
    difficulty: "medium",
    category: "react",
    companies: ["reddit", "airbnb", "databricks"],
    source: "FrontendLead",
    tags: ["performance", "components", "virtualization", "must-know"],
  },
  {
    id: "fl-reddit-2",
    title: "Real-time Comments System",
    description: `Design the frontend for a real-time comments system.

**Requirements:**
- Nested/threaded comments
- Real-time updates (new comments appear live)
- Optimistic updates for posting
- Collapse/expand threads
- Vote system with animations
- Report/moderate actions

**Technical Considerations:**
- WebSocket for real-time
- Optimistic UI patterns
- State normalization
- Efficient re-renders`,
    difficulty: "hard",
    category: "system-design",
    companies: ["reddit", "databricks"],
    source: "FrontendLead",
    tags: ["real-time", "system-design", "trees", "must-know"],
  },
  {
    id: "fl-reddit-3",
    title: "State Management at Scale",
    description: `Design a state management solution for a large application.

**Requirements:**
- Handle global and local state
- Support async actions
- DevTools integration
- Persistence
- Optimized re-renders

**Compare Approaches:**
- Redux + RTK
- Zustand
- Jotai/Recoil
- React Context + useReducer
- TanStack Query for server state`,
    difficulty: "hard",
    category: "system-design",
    companies: ["reddit", "anthropic"],
    source: "FrontendLead",
    tags: ["state-management", "architecture", "advanced"],
  },
];

// ===== Common LeetCode Questions for Frontend =====
// These are frequently asked alongside company-specific questions
export const leetcodeFrontendQuestions: FrontendLeadQuestion[] = [
  {
    id: "fl-lc-1",
    title: "Two Sum",
    description: `Given an array of integers and a target, return indices of two numbers that add up to the target.

**Requirements:**
- Each input has exactly one solution
- Can't use the same element twice
- Return indices in any order

**Example:**
\`\`\`javascript
twoSum([2, 7, 11, 15], 9); // [0, 1]
\`\`\``,
    difficulty: "easy",
    category: "dsa",
    companies: ["openai", "anthropic", "airbnb", "figma", "databricks", "reddit"],
    source: "LeetCode",
    leetcodeEquivalent: "1. Two Sum",
    tags: ["arrays", "hash-map", "must-know"],
  },
  {
    id: "fl-lc-2",
    title: "Valid Parentheses",
    description: `Determine if the input string with brackets is valid.

**Example:**
\`\`\`javascript
isValid("()[]{}"); // true
isValid("([)]"); // false
isValid("{[]}"); // true
\`\`\``,
    difficulty: "easy",
    category: "dsa",
    companies: ["openai", "anthropic", "airbnb", "figma", "databricks"],
    source: "LeetCode",
    leetcodeEquivalent: "20. Valid Parentheses",
    tags: ["stack", "strings", "must-know"],
  },
  {
    id: "fl-lc-3",
    title: "LRU Cache",
    description: `Implement a Least Recently Used (LRU) cache with O(1) operations.

**Requirements:**
- get(key): Return value if exists, -1 otherwise
- put(key, value): Insert or update, evict LRU if at capacity
- Both operations must be O(1)`,
    difficulty: "medium",
    category: "dsa",
    companies: ["openai", "anthropic", "airbnb", "figma", "databricks"],
    source: "LeetCode",
    leetcodeEquivalent: "146. LRU Cache",
    tags: ["data-structures", "hash-map", "linked-list", "must-know"],
  },
  {
    id: "fl-lc-4",
    title: "Merge Intervals",
    description: `Given an array of intervals, merge all overlapping intervals.

**Example:**
\`\`\`javascript
merge([[1,3],[2,6],[8,10],[15,18]]); // [[1,6],[8,10],[15,18]]
\`\`\``,
    difficulty: "medium",
    category: "dsa",
    companies: ["anthropic", "figma", "databricks"],
    source: "LeetCode",
    leetcodeEquivalent: "56. Merge Intervals",
    tags: ["arrays", "sorting", "intervals"],
  },
  {
    id: "fl-lc-5",
    title: "Binary Tree Level Order Traversal",
    description: `Return the level order traversal of a binary tree's nodes' values (BFS).

**Example:**
\`\`\`javascript
//     3
//    / \\
//   9  20
//     /  \\
//    15   7
levelOrder(root); // [[3], [9, 20], [15, 7]]
\`\`\``,
    difficulty: "medium",
    category: "dsa",
    companies: ["openai", "figma", "databricks"],
    source: "LeetCode",
    leetcodeEquivalent: "102. Binary Tree Level Order Traversal",
    tags: ["trees", "bfs", "must-know"],
  },
];

// Combine all FrontendLead questions
export const allFrontendLeadQuestions: FrontendLeadQuestion[] = [
  ...openAIQuestions,
  ...airbnbQuestions,
  ...figmaQuestions,
  ...anthropicQuestions,
  ...databricksQuestions,
  ...redditQuestions,
  ...leetcodeFrontendQuestions,
];

// Statistics
export const flQuestionStats = {
  total: allFrontendLeadQuestions.length,
  byCompany: {
    openai: allFrontendLeadQuestions.filter(q => q.companies.includes('openai')).length,
    airbnb: allFrontendLeadQuestions.filter(q => q.companies.includes('airbnb')).length,
    figma: allFrontendLeadQuestions.filter(q => q.companies.includes('figma')).length,
    anthropic: allFrontendLeadQuestions.filter(q => q.companies.includes('anthropic')).length,
    databricks: allFrontendLeadQuestions.filter(q => q.companies.includes('databricks')).length,
    reddit: allFrontendLeadQuestions.filter(q => q.companies.includes('reddit')).length,
  },
  byDifficulty: {
    easy: allFrontendLeadQuestions.filter(q => q.difficulty === 'easy').length,
    medium: allFrontendLeadQuestions.filter(q => q.difficulty === 'medium').length,
    hard: allFrontendLeadQuestions.filter(q => q.difficulty === 'hard').length,
  },
};

// Convert to app Question format
export function convertFLToAppQuestion(flQuestion: FrontendLeadQuestion): Question {
  return {
    id: flQuestion.id,
    title: flQuestion.title,
    description: flQuestion.description,
    category: flQuestion.category,
    difficulty: flQuestion.difficulty,
    estimatedTime: flQuestion.difficulty === 'easy' ? 15 : flQuestion.difficulty === 'medium' ? 30 : 45,
    sources: [flQuestion.source, flQuestion.leetcodeEquivalent].filter(Boolean) as string[],
    companies: flQuestion.companies,
    tags: flQuestion.tags,
  };
}

// Get all questions as app-compatible format
export function getAllFLAppQuestions(): Question[] {
  return allFrontendLeadQuestions.map(convertFLToAppQuestion);
}

// Get questions by company
export function getFLQuestionsByCompany(companyId: string): FrontendLeadQuestion[] {
  return allFrontendLeadQuestions.filter(q => q.companies.includes(companyId));
}

