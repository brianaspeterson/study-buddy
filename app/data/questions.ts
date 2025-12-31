import { Question, Solution } from "../types";
import {
  getAllAppQuestions,
  allGFEQuestions,
  questionStats,
} from "./greatfrontend-questions";
import {
  getAllFLAppQuestions,
  allFrontendLeadQuestions,
  flQuestionStats,
} from "./frontendlead-questions";

// Re-export question stats for use in the app
export {
  allGFEQuestions,
  questionStats,
  allFrontendLeadQuestions,
  flQuestionStats,
};

// Get all questions converted to app format
const gfeQuestionsConverted = getAllAppQuestions();
const flQuestionsConverted = getAllFLAppQuestions();

export const questions: Question[] = [
  // === JAVASCRIPT FUNDAMENTALS ===
  {
    id: "js-debounce",
    title: "Implement Debounce",
    description: `Implement a \`debounce\` function that delays invoking the provided function until after \`wait\` milliseconds have elapsed since the last time it was invoked.

**Requirements:**
- The debounced function should delay execution until after \`wait\` ms of inactivity
- It should pass all arguments to the original function
- It should maintain the correct \`this\` context
- Bonus: Add a \`cancel\` method to cancel pending invocations

**Example:**
\`\`\`javascript
const debouncedFn = debounce(() => console.log('Called!'), 300);
debouncedFn(); // Will be called after 300ms of no calls
debouncedFn(); // Resets the timer
debouncedFn(); // Resets the timer again
// Only one "Called!" after 300ms from last call
\`\`\``,
    category: "javascript",
    difficulty: "medium",
    estimatedTime: 15,
    sources: ["GreatFrontEnd", "FrontendLead", "LeetCode"],
    sourceUrls: {
      GreatFrontEnd:
        "https://www.greatfrontend.com/questions/javascript/debounce",
      FrontendLead: "https://frontendlead.com/coding-questions",
    },
    companies: ["openai", "anthropic", "airbnb", "figma", "databricks"],
    tags: ["closures", "timers", "utility", "must-know"],
    starterCode: `function debounce(func, wait) {
  // Your implementation here
}`,
    testCases: [
      {
        input: "typeof debounce(() => {}, 100)",
        expectedOutput: '"function"',
        description: "debounce returns a function",
      },
      {
        input: "typeof debounce(() => {}, 100)()",
        expectedOutput: "undefined",
        description: "debounced function can be called",
      },
      {
        input:
          "(function() { let result = []; const fn = debounce((x) => result.push(x), 0); fn(1); fn(2); fn(3); return result.length; })()",
        expectedOutput: "0",
        description: "debounce delays execution (result is empty immediately)",
      },
    ],
    hints: [
      "Use setTimeout to delay execution",
      "Store the timeout ID so you can clear it",
      "Use clearTimeout to cancel pending calls",
      "Use .apply() or spread operator to pass arguments",
    ],
  },
  {
    id: "js-throttle",
    title: "Implement Throttle",
    description: `Implement a \`throttle\` function that ensures the provided function is called at most once per \`wait\` milliseconds.

**Requirements:**
- The function should be called immediately on first invocation
- Subsequent calls within the wait period should be ignored
- After the wait period, the next call should execute
- Bonus: Support leading and trailing edge options

**Example:**
\`\`\`javascript
const throttledFn = throttle(() => console.log('Scrolling!'), 100);
// When attached to scroll, will log at most once per 100ms
window.addEventListener('scroll', throttledFn);
\`\`\``,
    category: "javascript",
    difficulty: "medium",
    estimatedTime: 15,
    sources: ["GreatFrontEnd", "FrontendLead"],
    sourceUrls: {
      GreatFrontEnd:
        "https://www.greatfrontend.com/questions/javascript/throttle",
      FrontendLead: "https://frontendlead.com/coding-questions",
    },
    companies: ["openai", "airbnb", "figma", "databricks"],
    tags: ["closures", "timers", "utility", "must-know"],
    starterCode: `function throttle(func, wait) {
  // Your implementation here
}`,
    testCases: [
      {
        input: "typeof throttle(() => {}, 100)",
        expectedOutput: '"function"',
        description: "throttle returns a function",
      },
      {
        input:
          "(function() { let count = 0; const fn = throttle(() => count++, 1000); fn(); return count; })()",
        expectedOutput: "1",
        description: "throttle executes immediately on first call",
      },
      {
        input:
          "(function() { let count = 0; const fn = throttle(() => count++, 1000); fn(); fn(); fn(); return count; })()",
        expectedOutput: "1",
        description: "throttle ignores subsequent calls within wait period",
      },
    ],
    hints: [
      "Track the last time the function was called",
      "Compare Date.now() with lastCallTime + wait",
      "Consider using a flag to track if waiting",
    ],
  },
  {
    id: "js-promise-all",
    title: "Implement Promise.all",
    description: `Implement your own version of \`Promise.all\`.

**Requirements:**
- Accept an iterable of promises
- Return a promise that resolves with an array of all resolved values
- Resolve in the same order as input (not completion order)
- Reject immediately if any promise rejects
- Handle non-promise values (should be treated as resolved)

**Example:**
\`\`\`javascript
const promises = [
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
];
promiseAll(promises).then(console.log); // [1, 2, 3]
\`\`\``,
    category: "javascript",
    difficulty: "medium",
    estimatedTime: 20,
    sources: ["GreatFrontEnd", "LeetCode", "FrontendLead"],
    sourceUrls: {
      GreatFrontEnd:
        "https://www.greatfrontend.com/questions/javascript/promise-all",
      LeetCode: "https://leetcode.com/problems/promise-pool/",
      FrontendLead: "https://frontendlead.com/coding-questions",
    },
    companies: [
      "openai",
      "anthropic",
      "airbnb",
      "figma",
      "databricks",
      "reddit",
    ],
    tags: ["promises", "async", "must-know"],
    starterCode: `function promiseAll(promises) {
  // Your implementation here
}`,
    testCases: [
      {
        input: "promiseAll([]) instanceof Promise",
        expectedOutput: "true",
        description: "promiseAll returns a Promise",
      },
      {
        input: "promiseAll([1, 2, 3]).then(r => JSON.stringify(r))",
        expectedOutput: '"[1,2,3]"',
        description: "handles non-promise values",
      },
      {
        input:
          "promiseAll([Promise.resolve(1), Promise.resolve(2)]).then(r => JSON.stringify(r))",
        expectedOutput: '"[1,2]"',
        description: "resolves array of promises in order",
      },
    ],
    hints: [
      "Return a new Promise that wraps everything",
      "Track resolved count to know when all are done",
      "Use Promise.resolve() to handle non-promise values",
      "Store results in correct index position",
    ],
  },
  {
    id: "js-deep-clone",
    title: "Deep Clone Object",
    description: `Implement a function to deep clone a JavaScript object.

**Requirements:**
- Handle nested objects and arrays
- Handle Date objects
- Handle RegExp objects
- Handle circular references (bonus)
- Don't use JSON.parse/stringify

**Example:**
\`\`\`javascript
const obj = { a: 1, b: { c: 2, d: [3, 4] } };
const cloned = deepClone(obj);
cloned.b.c = 100;
console.log(obj.b.c); // Still 2
\`\`\``,
    category: "javascript",
    difficulty: "medium",
    estimatedTime: 25,
    sources: ["GreatFrontEnd", "FrontendLead"],
    sourceUrls: {
      GreatFrontEnd:
        "https://www.greatfrontend.com/questions/javascript/deep-clone",
      FrontendLead: "https://frontendlead.com/coding-questions",
    },
    companies: ["airbnb", "figma", "databricks"],
    tags: ["recursion", "objects", "must-know"],
    starterCode: `function deepClone(obj) {
  // Your implementation here
}`,
    testCases: [
      {
        input: "JSON.stringify(deepClone({a: 1, b: 2}))",
        expectedOutput: '{"a":1,"b":2}',
        description: "clones simple object",
      },
      {
        input:
          "(function() { const orig = {a: {b: 1}}; const clone = deepClone(orig); clone.a.b = 99; return orig.a.b; })()",
        expectedOutput: "1",
        description:
          "creates a deep copy (nested changes don't affect original)",
      },
      {
        input: "JSON.stringify(deepClone([1, [2, 3]]))",
        expectedOutput: "[1,[2,3]]",
        description: "clones nested arrays",
      },
    ],
    hints: [
      "Use recursion to handle nested structures",
      "Check typeof and Array.isArray()",
      "Use WeakMap to track circular references",
      "Handle special objects like Date, RegExp separately",
    ],
  },
  {
    id: "js-flatten-array",
    title: "Flatten Array",
    description: `Implement a function to flatten a nested array to a specified depth.

**Requirements:**
- Accept an array and optional depth parameter (default: 1)
- Flatten to the specified depth level
- Return a new array without modifying the original
- Handle Infinity as depth for complete flattening

**Example:**
\`\`\`javascript
flatten([1, [2, [3, [4]]]], 1); // [1, 2, [3, [4]]]
flatten([1, [2, [3, [4]]]], 2); // [1, 2, 3, [4]]
flatten([1, [2, [3, [4]]]], Infinity); // [1, 2, 3, 4]
\`\`\``,
    category: "javascript",
    difficulty: "easy",
    estimatedTime: 15,
    sources: ["GreatFrontEnd", "LeetCode"],
    sourceUrls: {
      GreatFrontEnd:
        "https://www.greatfrontend.com/questions/javascript/flatten",
      LeetCode: "https://leetcode.com/problems/flatten-deeply-nested-array/",
    },
    companies: ["airbnb", "figma"],
    tags: ["arrays", "recursion", "must-know"],
    starterCode: `function flatten(arr, depth = 1) {
  // Your implementation here
}`,
    testCases: [
      {
        input: "JSON.stringify(flatten([1, [2, 3]]))",
        expectedOutput: "[1,2,3]",
        description: "flattens one level by default",
      },
      {
        input: "JSON.stringify(flatten([1, [2, [3, [4]]]], 1))",
        expectedOutput: "[1,2,[3,[4]]]",
        description: "flattens to depth 1",
      },
      {
        input: "JSON.stringify(flatten([1, [2, [3, [4]]]], Infinity))",
        expectedOutput: "[1,2,3,4]",
        description: "flattens completely with Infinity depth",
      },
    ],
    hints: [
      "Use recursion with depth counter",
      "Spread operator can help concatenate arrays",
      "Check if element is array and depth > 0",
    ],
  },
  {
    id: "js-event-emitter",
    title: "Event Emitter",
    description: `Implement a simple EventEmitter class that allows subscribing to events and emitting them.

**Requirements:**
- \`on(event, listener)\`: Subscribe to an event
- \`off(event, listener)\`: Unsubscribe from an event
- \`emit(event, ...args)\`: Trigger all listeners for an event
- \`once(event, listener)\`: Subscribe to an event, but only trigger once

**Example:**
\`\`\`javascript
const emitter = new EventEmitter();
const callback = (data) => console.log(data);
emitter.on('message', callback);
emitter.emit('message', 'Hello!'); // Logs: Hello!
emitter.off('message', callback);
emitter.emit('message', 'World!'); // Nothing logged
\`\`\``,
    category: "javascript",
    difficulty: "medium",
    estimatedTime: 20,
    sources: ["GreatFrontEnd", "FrontendLead"],
    sourceUrls: {
      GreatFrontEnd:
        "https://www.greatfrontend.com/questions/javascript/event-emitter",
      FrontendLead: "https://frontendlead.com/coding-questions",
    },
    companies: ["openai", "anthropic", "figma", "databricks"],
    tags: ["patterns", "classes", "must-know"],
    starterCode: `class EventEmitter {
  constructor() {
    // Your implementation here
  }
  
  on(event, listener) {
    // Your implementation here
  }
  
  off(event, listener) {
    // Your implementation here
  }
  
  emit(event, ...args) {
    // Your implementation here
  }
  
  once(event, listener) {
    // Your implementation here
  }
}`,
    testCases: [
      {
        input:
          "(function() { const e = new EventEmitter(); let x = 0; e.on('inc', () => x++); e.emit('inc'); return x; })()",
        expectedOutput: "1",
        description: "on() registers a listener that fires on emit()",
      },
      {
        input:
          "(function() { const e = new EventEmitter(); let x = 0; const fn = () => x++; e.on('inc', fn); e.off('inc', fn); e.emit('inc'); return x; })()",
        expectedOutput: "0",
        description: "off() removes a listener",
      },
      {
        input:
          "(function() { const e = new EventEmitter(); let x = 0; e.once('inc', () => x++); e.emit('inc'); e.emit('inc'); return x; })()",
        expectedOutput: "1",
        description: "once() listener only fires once",
      },
    ],
    hints: [
      "Use a Map or object to store event -> listeners",
      "Each event can have multiple listeners (use array)",
      "For once(), wrap listener to remove itself after first call",
    ],
  },
  {
    id: "js-bind",
    title: "Implement Function.prototype.bind",
    description: `Implement your own version of \`Function.prototype.bind\`.

**Requirements:**
- Return a new function with \`this\` bound to the provided context
- Support partial application (pre-filled arguments)
- The bound function should work with new operator (bonus)

**Example:**
\`\`\`javascript
const obj = { x: 42 };
function getX() { return this.x; }
const boundGetX = getX.myBind(obj);
console.log(boundGetX()); // 42

function add(a, b) { return a + b; }
const add5 = add.myBind(null, 5);
console.log(add5(10)); // 15
\`\`\``,
    category: "javascript",
    difficulty: "medium",
    estimatedTime: 20,
    sources: ["GreatFrontEnd", "FrontendLead"],
    sourceUrls: {
      GreatFrontEnd:
        "https://www.greatfrontend.com/questions/javascript/function-bind",
      FrontendLead: "https://frontendlead.com/coding-questions",
    },
    companies: ["airbnb", "figma"],
    tags: ["functions", "this", "must-know"],
    starterCode: `Function.prototype.myBind = function(context, ...args) {
  // Your implementation here
}`,
    hints: [
      "Store reference to original function (this)",
      "Return a new function that calls apply/call",
      "Concatenate pre-filled args with new args",
    ],
  },
  {
    id: "js-lru-cache",
    title: "LRU Cache",
    description: `Implement a Least Recently Used (LRU) cache with O(1) operations.

**Requirements:**
- \`get(key)\`: Return value if exists, -1 otherwise. Marks as recently used.
- \`put(key, value)\`: Insert or update value. Evict least recently used if at capacity.
- Both operations must be O(1) time complexity.

**Example:**
\`\`\`javascript
const cache = new LRUCache(2);
cache.put(1, 'a');
cache.put(2, 'b');
cache.get(1);      // Returns 'a'
cache.put(3, 'c'); // Evicts key 2
cache.get(2);      // Returns -1
\`\`\``,
    category: "javascript",
    difficulty: "hard",
    estimatedTime: 30,
    sources: ["LeetCode", "GreatFrontEnd"],
    sourceUrls: {
      LeetCode: "https://leetcode.com/problems/lru-cache/",
      GreatFrontEnd:
        "https://www.greatfrontend.com/questions/javascript/lru-cache",
    },
    companies: ["openai", "anthropic", "airbnb", "figma", "databricks"],
    tags: ["data-structures", "must-know"],
    starterCode: `class LRUCache {
  constructor(capacity) {
    // Your implementation here
  }
  
  get(key) {
    // Your implementation here
  }
  
  put(key, value) {
    // Your implementation here
  }
}`,
    hints: [
      "Use Map for O(1) lookup (maintains insertion order in JS)",
      "Delete and re-insert to move to end (most recent)",
      "Use map.keys().next().value to get oldest key",
    ],
  },

  // === REACT UI COMPONENTS ===
  {
    id: "react-accordion",
    title: "Build an Accordion Component",
    description: `Build an accessible accordion component in React.

**Requirements:**
- Accept an array of items with title and content
- Only one item expanded at a time (single-select mode)
- Bonus: Support multi-select mode via prop
- Proper accessibility (ARIA attributes, keyboard navigation)
- Smooth expand/collapse animation

**Props:**
\`\`\`typescript
interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpanded?: string[];
}
\`\`\``,
    category: "react",
    difficulty: "medium",
    estimatedTime: 25,
    sources: ["GreatFrontEnd", "FrontendLead"],
    companies: ["openai", "airbnb", "figma", "databricks"],
    tags: ["components", "accessibility", "must-know"],
    starterCode: `import { useState } from 'react';

function Accordion({ items, allowMultiple = false }) {
  // Your implementation here
  
  return (
    <div className="accordion">
      {/* Render accordion items */}
    </div>
  );
}`,
    hints: [
      "Track expanded items in state (Set or array)",
      "Use aria-expanded and aria-controls",
      "Handle keyboard events (Enter, Space)",
      "Use CSS transitions for smooth animation",
    ],
  },
  {
    id: "react-tabs",
    title: "Build a Tabs Component",
    description: `Build an accessible tabs component in React.

**Requirements:**
- Tab navigation with content panels
- Keyboard navigation (arrow keys, Home, End)
- Proper ARIA roles and attributes
- Support for disabled tabs
- Controlled and uncontrolled modes

**Example Usage:**
\`\`\`jsx
<Tabs defaultTab="tab1">
  <TabList>
    <Tab id="tab1">Profile</Tab>
    <Tab id="tab2">Settings</Tab>
    <Tab id="tab3" disabled>Admin</Tab>
  </TabList>
  <TabPanels>
    <TabPanel id="tab1">Profile content</TabPanel>
    <TabPanel id="tab2">Settings content</TabPanel>
    <TabPanel id="tab3">Admin content</TabPanel>
  </TabPanels>
</Tabs>
\`\`\``,
    category: "react",
    difficulty: "medium",
    estimatedTime: 30,
    sources: ["GreatFrontEnd", "FrontendLead"],
    companies: ["openai", "airbnb", "figma", "databricks"],
    tags: ["components", "accessibility", "compound-components", "must-know"],
    starterCode: `import { useState, createContext, useContext } from 'react';

const TabsContext = createContext(null);

function Tabs({ children, defaultTab }) {
  // Your implementation here
}

function TabList({ children }) {
  // Your implementation here
}

function Tab({ id, children, disabled }) {
  // Your implementation here
}

function TabPanels({ children }) {
  // Your implementation here
}

function TabPanel({ id, children }) {
  // Your implementation here
}`,
    hints: [
      "Use Context to share state between components",
      'role="tablist", role="tab", role="tabpanel"',
      "aria-selected for active tab",
      "tabIndex management for keyboard nav",
    ],
  },
  {
    id: "react-modal",
    title: "Build a Modal Component",
    description: `Build an accessible modal/dialog component in React.

**Requirements:**
- Portal rendering (outside DOM hierarchy)
- Focus trap while open
- Close on Escape key
- Close on backdrop click (optional)
- Proper ARIA attributes
- Prevent body scroll when open

**Example Usage:**
\`\`\`jsx
<Modal isOpen={showModal} onClose={() => setShowModal(false)}>
  <Modal.Header>Confirm Action</Modal.Header>
  <Modal.Body>Are you sure you want to proceed?</Modal.Body>
  <Modal.Footer>
    <Button onClick={handleConfirm}>Confirm</Button>
    <Button onClick={() => setShowModal(false)}>Cancel</Button>
  </Modal.Footer>
</Modal>
\`\`\``,
    category: "react",
    difficulty: "medium",
    estimatedTime: 30,
    sources: ["GreatFrontEnd", "FrontendLead"],
    companies: ["openai", "airbnb", "figma", "databricks"],
    tags: ["components", "accessibility", "portals", "must-know"],
    starterCode: `import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose, children }) {
  // Your implementation here
}

Modal.Header = function ModalHeader({ children }) {
  // Your implementation here
};

Modal.Body = function ModalBody({ children }) {
  // Your implementation here
};

Modal.Footer = function ModalFooter({ children }) {
  // Your implementation here
};`,
    hints: [
      "Use createPortal to render in document.body",
      "useEffect for Escape key listener",
      "Store previously focused element to restore on close",
      'Use aria-modal="true" and role="dialog"',
    ],
  },
  {
    id: "react-autocomplete",
    title: "Build an Autocomplete Component",
    description: `Build an autocomplete/typeahead input component in React.

**Requirements:**
- Debounced API calls as user types
- Keyboard navigation (up/down arrows, Enter, Escape)
- Highlight matching text in suggestions
- Loading and empty states
- Accessible with ARIA attributes

**Props:**
\`\`\`typescript
interface AutocompleteProps {
  fetchSuggestions: (query: string) => Promise<string[]>;
  onSelect: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
}
\`\`\``,
    category: "react",
    difficulty: "hard",
    estimatedTime: 40,
    sources: ["GreatFrontEnd", "FrontendLead"],
    companies: [
      "openai",
      "anthropic",
      "airbnb",
      "figma",
      "databricks",
      "reddit",
    ],
    tags: ["components", "async", "accessibility", "must-know"],
    starterCode: `import { useState, useEffect, useRef } from 'react';

function Autocomplete({ fetchSuggestions, onSelect, placeholder, debounceMs = 300 }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  
  // Your implementation here
  
  return (
    <div className="autocomplete">
      {/* Input and suggestions dropdown */}
    </div>
  );
}`,
    hints: [
      "Debounce the fetch call, not the input update",
      "Cancel pending requests when new query comes in",
      "Use aria-activedescendant for highlighted option",
      "Handle click outside to close dropdown",
    ],
  },
  {
    id: "react-star-rating",
    title: "Build a Star Rating Component",
    description: `Build an interactive star rating component in React.

**Requirements:**
- Display filled/empty stars based on rating
- Hover preview of rating
- Click to set rating
- Support half-star ratings (bonus)
- Keyboard accessible (arrow keys)
- Readonly mode for display-only

**Example Usage:**
\`\`\`jsx
<StarRating 
  value={3.5} 
  onChange={(rating) => setRating(rating)}
  max={5}
  allowHalf={true}
/>
\`\`\``,
    category: "react",
    difficulty: "easy",
    estimatedTime: 20,
    sources: ["GreatFrontEnd", "FrontendLead"],
    companies: ["airbnb", "databricks"],
    tags: ["components", "forms", "must-know"],
    starterCode: `import { useState } from 'react';

function StarRating({ value, onChange, max = 5, readonly = false }) {
  const [hoverValue, setHoverValue] = useState(null);
  
  // Your implementation here
  
  return (
    <div className="star-rating" role="radiogroup">
      {/* Render stars */}
    </div>
  );
}`,
    hints: [
      "Use onMouseEnter/Leave for hover state",
      "Display hoverValue when present, else value",
      "For half stars, check position within star element",
      'Use role="radio" and aria-checked for a11y',
    ],
  },
  {
    id: "react-infinite-scroll",
    title: "Build Infinite Scroll",
    description: `Implement an infinite scroll component that loads more items as the user scrolls.

**Requirements:**
- Detect when user is near bottom of content
- Trigger load more callback
- Show loading indicator
- Handle errors gracefully
- Optimize with IntersectionObserver

**Example Usage:**
\`\`\`jsx
<InfiniteScroll
  items={posts}
  hasMore={hasNextPage}
  isLoading={isLoading}
  onLoadMore={fetchNextPage}
  renderItem={(post) => <PostCard post={post} />}
/>
\`\`\``,
    category: "react",
    difficulty: "medium",
    estimatedTime: 25,
    sources: ["GreatFrontEnd", "FrontendLead"],
    companies: ["reddit", "airbnb", "databricks"],
    tags: ["performance", "components", "must-know"],
    starterCode: `import { useEffect, useRef, useCallback } from 'react';

function InfiniteScroll({ items, hasMore, isLoading, onLoadMore, renderItem }) {
  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);
  
  // Your implementation here
  
  return (
    <div className="infinite-scroll">
      {/* Render items and load more trigger */}
    </div>
  );
}`,
    hints: [
      "Use IntersectionObserver for efficiency",
      "Observe a sentinel element at the bottom",
      "Clean up observer on unmount",
      "Add threshold option for earlier loading",
    ],
  },
  {
    id: "react-use-debounce",
    title: "Implement useDebounce Hook",
    description: `Create a custom React hook for debouncing values.

**Requirements:**
- Accept a value and delay in milliseconds
- Return the debounced value
- Update only after delay has passed since last change
- Clean up timeouts properly

**Example Usage:**
\`\`\`jsx
function SearchComponent() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);
  
  useEffect(() => {
    if (debouncedQuery) {
      fetchSearchResults(debouncedQuery);
    }
  }, [debouncedQuery]);
  
  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}
\`\`\``,
    category: "react",
    difficulty: "easy",
    estimatedTime: 10,
    sources: ["GreatFrontEnd"],
    companies: ["openai", "airbnb", "figma", "databricks"],
    tags: ["hooks", "utility", "must-know"],
    starterCode: `import { useState, useEffect } from 'react';

function useDebounce(value, delay) {
  // Your implementation here
}`,
    hints: [
      "Store debounced value in state",
      "useEffect with timeout to update",
      "Clear timeout in cleanup function",
      "Trigger effect when value or delay changes",
    ],
  },

  // === DSA PATTERNS ===
  {
    id: "dsa-two-sum",
    title: "Two Sum",
    description: `Given an array of integers and a target, return indices of two numbers that add up to the target.

**Requirements:**
- Each input has exactly one solution
- Can't use the same element twice
- Return indices in any order
- Optimize for O(n) time complexity

**Example:**
\`\`\`javascript
twoSum([2, 7, 11, 15], 9); // [0, 1] because 2 + 7 = 9
twoSum([3, 2, 4], 6);      // [1, 2] because 2 + 4 = 6
\`\`\``,
    category: "dsa",
    difficulty: "easy",
    estimatedTime: 10,
    sources: ["LeetCode"],
    sourceUrls: {
      LeetCode: "https://leetcode.com/problems/two-sum/",
    },
    companies: [
      "openai",
      "anthropic",
      "airbnb",
      "figma",
      "databricks",
      "reddit",
    ],
    tags: ["arrays", "hash-map", "must-know"],
    starterCode: `function twoSum(nums, target) {
  // Your implementation here
}`,
    hints: [
      "Use a hash map to store seen numbers",
      "For each number, check if target - num exists",
      "Store the index as the value in the map",
    ],
  },
  {
    id: "dsa-valid-parentheses",
    title: "Valid Parentheses",
    description: `Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

**Requirements:**
- Open brackets must be closed by same type
- Open brackets must be closed in correct order
- Every close bracket has a corresponding open bracket

**Example:**
\`\`\`javascript
isValid("()");     // true
isValid("()[]{}"); // true
isValid("(]");     // false
isValid("([)]");   // false
isValid("{[]}");   // true
\`\`\``,
    category: "dsa",
    difficulty: "easy",
    estimatedTime: 15,
    sources: ["LeetCode"],
    companies: ["openai", "anthropic", "airbnb", "figma", "databricks"],
    tags: ["stack", "strings", "must-know"],
    starterCode: `function isValid(s) {
  // Your implementation here
}`,
    hints: [
      "Use a stack to track open brackets",
      "When you see a close bracket, pop and check match",
      "Create a mapping of close -> open brackets",
    ],
  },
  {
    id: "dsa-max-subarray",
    title: "Maximum Subarray (Kadane's Algorithm)",
    description: `Find the contiguous subarray with the largest sum.

**Requirements:**
- Return the maximum sum (not the subarray itself)
- Handle arrays with all negative numbers
- Optimize for O(n) time, O(1) space

**Example:**
\`\`\`javascript
maxSubArray([-2,1,-3,4,-1,2,1,-5,4]); // 6 ([4,-1,2,1])
maxSubArray([1]);                      // 1
maxSubArray([5,4,-1,7,8]);            // 23
\`\`\``,
    category: "dsa",
    difficulty: "medium",
    estimatedTime: 15,
    sources: ["LeetCode"],
    companies: ["anthropic", "databricks"],
    tags: ["arrays", "dynamic-programming", "must-know"],
    starterCode: `function maxSubArray(nums) {
  // Your implementation here
}`,
    hints: [
      "Track current sum and max sum",
      "Reset current sum to 0 when it goes negative",
      "Actually, reset to current element, not 0",
    ],
  },
  {
    id: "dsa-merge-intervals",
    title: "Merge Intervals",
    description: `Given an array of intervals, merge all overlapping intervals.

**Requirements:**
- Return array of non-overlapping intervals
- Intervals may not be sorted initially
- Handle edge cases (empty, single interval)

**Example:**
\`\`\`javascript
merge([[1,3],[2,6],[8,10],[15,18]]); // [[1,6],[8,10],[15,18]]
merge([[1,4],[4,5]]);                 // [[1,5]]
\`\`\``,
    category: "dsa",
    difficulty: "medium",
    estimatedTime: 20,
    sources: ["LeetCode"],
    companies: ["anthropic", "figma", "databricks"],
    tags: ["arrays", "sorting", "intervals"],
    starterCode: `function merge(intervals) {
  // Your implementation here
}`,
    hints: [
      "Sort intervals by start time first",
      "Compare current interval end with next start",
      "Merge by updating the end to max of both ends",
    ],
  },
  {
    id: "dsa-binary-tree-level-order",
    title: "Binary Tree Level Order Traversal",
    description: `Given a binary tree, return the level order traversal of its nodes' values (BFS).

**Requirements:**
- Return values grouped by level
- Each level is a separate array
- Left to right order within each level

**Example:**
\`\`\`javascript
//     3
//    / \\
//   9  20
//     /  \\
//    15   7

levelOrder(root); // [[3], [9, 20], [15, 7]]
\`\`\``,
    category: "dsa",
    difficulty: "medium",
    estimatedTime: 20,
    sources: ["LeetCode"],
    companies: ["openai", "figma", "databricks"],
    tags: ["trees", "bfs", "must-know"],
    starterCode: `function levelOrder(root) {
  // Your implementation here
}`,
    hints: [
      "Use a queue for BFS",
      "Track level size at start of each level",
      "Process all nodes at current level before moving on",
    ],
  },
  {
    id: "dsa-dom-traversal",
    title: "DOM Tree Traversal",
    description: `Implement functions to traverse and query a DOM-like tree structure.

This is a frontend-specific variation of tree traversal commonly asked at companies like Figma.

**Requirements:**
- Implement \`getElementById(root, id)\` - find node by id
- Implement \`getElementsByClassName(root, className)\` - find all nodes with class
- Implement \`getDepth(root)\` - get max depth of tree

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
    category: "dsa",
    difficulty: "medium",
    estimatedTime: 25,
    sources: ["FrontendLead", "GreatFrontEnd"],
    companies: ["figma", "databricks"],
    tags: ["trees", "dfs", "dom", "must-know"],
    starterCode: `function getElementById(root, id) {
  // Your implementation here
}

function getElementsByClassName(root, className) {
  // Your implementation here
}

function getDepth(root) {
  // Your implementation here
}`,
    hints: [
      "Use DFS (recursion) for traversal",
      "className can contain multiple classes",
      "For getElementsByClassName, collect results in array",
      "getDepth: max of children depths + 1",
    ],
  },

  // === SYSTEM DESIGN ===
  {
    id: "sd-news-feed",
    title: "Design a News Feed System",
    description: `Design the frontend architecture for a social media news feed (like Facebook or Twitter).

**Requirements to Address:**
- How to structure the feed component hierarchy
- Infinite scroll with virtualization
- Real-time updates (new posts appearing)
- Optimistic updates for likes/comments
- Caching and pagination strategy
- Handling mixed media (text, images, videos)

**Use the RADIO Framework:**
- **R**equirements clarification
- **A**rchitecture (high-level design)
- **D**ata model (API contracts, state shape)
- **I**nterface (component API design)
- **O**ptimizations (performance, UX)`,
    category: "system-design",
    difficulty: "hard",
    estimatedTime: 45,
    sources: ["GreatFrontEnd", "HelloInterview", "Educative"],
    companies: ["reddit", "databricks", "airbnb"],
    tags: ["system-design", "performance", "real-time", "must-know"],
    hints: [
      "Start by clarifying: How many posts? Real-time requirement?",
      "Consider virtualization for long lists",
      "Think about cache invalidation strategies",
      "Discuss optimistic UI updates",
    ],
  },
  {
    id: "sd-autocomplete",
    title: "Design an Autocomplete System",
    description: `Design the frontend architecture for a search autocomplete system (like Google search).

**Requirements to Address:**
- Debouncing user input
- Caching previous searches
- Keyboard navigation
- Handling slow networks
- Highlighting matched text
- Recent searches

**Use the RADIO Framework:**
- **R**equirements clarification
- **A**rchitecture (high-level design)
- **D**ata model (API contracts, state shape)
- **I**nterface (component API design)
- **O**ptimizations (performance, UX)`,
    category: "system-design",
    difficulty: "medium",
    estimatedTime: 35,
    sources: ["GreatFrontEnd", "HelloInterview", "Educative"],
    companies: ["openai", "anthropic", "airbnb", "figma", "databricks"],
    tags: ["system-design", "performance", "caching", "must-know"],
    hints: [
      "Consider trie-based caching on client",
      "Debounce but also consider cancelation",
      "Think about accessibility throughout",
      "Discuss prefetching strategies",
    ],
  },
  {
    id: "sd-chat-app",
    title: "Design a Chat Application",
    description: `Design the frontend architecture for a real-time chat application (like Slack or Discord).

**Requirements to Address:**
- Real-time message delivery (WebSocket vs polling)
- Message threading and replies
- Read receipts and typing indicators
- Offline support and message queuing
- Rich media messages
- Notifications

**Use the RADIO Framework:**
- **R**equirements clarification
- **A**rchitecture (high-level design)
- **D**ata model (API contracts, state shape)
- **I**nterface (component API design)
- **O**ptimizations (performance, UX)`,
    category: "system-design",
    difficulty: "hard",
    estimatedTime: 45,
    sources: ["GreatFrontEnd", "HelloInterview", "Educative"],
    companies: ["openai", "anthropic", "reddit", "databricks"],
    tags: ["system-design", "real-time", "websockets", "must-know"],
    hints: [
      "WebSocket for real-time, with reconnection logic",
      "Consider message ordering and conflict resolution",
      "Think about state sync when coming online",
      "Discuss push notification integration",
    ],
  },
  {
    id: "sd-figma-clone",
    title: "Design a Collaborative Design Tool",
    description: `Design the frontend architecture for a collaborative design tool (like Figma).

**Requirements to Address:**
- Canvas rendering (WebGL vs SVG vs Canvas)
- Real-time collaboration (CRDT or OT)
- Layer management and z-index
- Undo/redo across collaborators
- Component instances and overrides
- Performance with thousands of objects

**Use the RADIO Framework:**
- **R**equirements clarification
- **A**rchitecture (high-level design)
- **D**ata model (API contracts, state shape)
- **I**nterface (component API design)
- **O**ptimizations (performance, UX)`,
    category: "system-design",
    difficulty: "hard",
    estimatedTime: 60,
    sources: ["HelloInterview"],
    companies: ["figma", "databricks"],
    tags: ["system-design", "canvas", "collaboration", "advanced"],
    hints: [
      "Figma uses WebGL for performance",
      "Research CRDTs for conflict resolution",
      "Think about spatial indexing for hit testing",
      "Consider component tree vs flat list tradeoffs",
    ],
  },
];

export const solutions: Solution[] = [
  {
    id: "sol-debounce",
    questionId: "js-debounce",
    approach: "Closure with setTimeout",
    language: "javascript",
    code: `function debounce(func, wait) {
  let timeoutId = null;
  
  function debounced(...args) {
    // Clear any pending timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    // Set up new timeout
    timeoutId = setTimeout(() => {
      func.apply(this, args);
      timeoutId = null;
    }, wait);
  }
  
  // Add cancel method
  debounced.cancel = function() {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };
  
  return debounced;
}`,
    explanation: `**Key Concepts:**

1. **Closure**: The \`timeoutId\` variable is captured in a closure, persisting between calls.

2. **Clearing previous timeout**: Each new call clears any pending timeout, resetting the wait period.

3. **Preserving context**: Using \`func.apply(this, args)\` ensures the original \`this\` context and arguments are passed correctly.

4. **Cancel method**: Adding a \`cancel\` method is a common extension that allows canceling pending invocations.

**Time Complexity:** O(1)
**Space Complexity:** O(1)

**Common Follow-ups:**
- How would you add "immediate" option (invoke on leading edge)?
- How does this differ from throttle?`,
  },
  {
    id: "sol-promise-all",
    questionId: "js-promise-all",
    approach: "Counter with result array",
    language: "javascript",
    code: `function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let resolvedCount = 0;
    const promiseArray = Array.from(promises);
    
    if (promiseArray.length === 0) {
      resolve([]);
      return;
    }
    
    promiseArray.forEach((promise, index) => {
      // Handle non-promise values
      Promise.resolve(promise)
        .then((value) => {
          results[index] = value; // Maintain order
          resolvedCount++;
          
          if (resolvedCount === promiseArray.length) {
            resolve(results);
          }
        })
        .catch((error) => {
          reject(error); // Reject immediately on first error
        });
    });
  });
}`,
    explanation: `**Key Concepts:**

1. **Result ordering**: We store results at the same index as the input, not in completion order.

2. **Counter pattern**: Track how many promises have resolved to know when all are done.

3. **Handling non-promises**: \`Promise.resolve(value)\` wraps non-promise values.

4. **Immediate rejection**: As soon as any promise rejects, we reject the whole thing.

**Edge Cases:**
- Empty array should resolve to []
- Non-promise values in the array
- All promises rejecting

**Time Complexity:** O(n) where n is number of promises
**Space Complexity:** O(n) for results array`,
  },
];

// Combined questions: original curated + GFE scraped + FrontendLead company-specific
export const allQuestions: Question[] = [
  ...questions,
  ...gfeQuestionsConverted,
  ...flQuestionsConverted,
];

// Helper to get questions by category
export function getQuestionsByCategory(
  category: Question["category"]
): Question[] {
  return allQuestions.filter((q) => q.category === category);
}

// Helper to get questions by difficulty
export function getQuestionsByDifficulty(
  difficulty: Question["difficulty"]
): Question[] {
  return allQuestions.filter((q) => q.difficulty === difficulty);
}

// Helper to get questions by company
export function getQuestionsByCompany(companyId: string): Question[] {
  return allQuestions.filter((q) => q.companies.includes(companyId));
}

// Get total question count
export const totalQuestionCount = allQuestions.length;
