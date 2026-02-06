# useCallback Implementation Guide - GitHub Search App

## 📘 What is useCallback?

`useCallback` is a React hook that **memoizes a function** - it remembers the function and only creates a new version when dependencies change.

### Problem It Solves

Without `useCallback`:

```jsx
const App = () => {
  const [search, setSearch] = useState("");

  const handleSearch = (value) => {
    setSearch(value);
  };

  // Every time App re-renders, handleSearch is a NEW function
  // Even if the logic is identical!
  return <SearchBar onChange={handleSearch} />;
};
```

**Why is this a problem?**

- SearchBar receives a new `onChange` prop (different reference)
- Even with `React.memo`, SearchBar re-renders because props changed
- Function creation is wasted work
- Can cause unnecessary renders in large apps

**With useCallback:**

```jsx
const handleSearch = useCallback((value) => {
  setSearch(value);
}, []); // Function is created once and reused

// searchBar only re-renders if dependencies truly change
return <SearchBar onChange={handleSearch} />;
```

---

## 🔧 Implementation in Your App

### 1. **App.jsx - Search Handler**

```jsx
import { useCallback } from "react";

const App = () => {
  const [search, setSearch] = useState("");

  // useCallback: Memoize the search handler
  const handleSearch = useCallback((value) => {
    setSearch(value);
    console.log("1. Key Pressed:", value, Date.now());
  }, []); // Empty dependency array = function never changes

  return <SearchBar value={search} onChange={handleSearch} />;
};
```

**Why `[]` dependency array?**

- `setSearch` is a stable setter (doesn't change)
- The function logic never needs to change
- Only create it once, reuse forever

---

### 2. **App.jsx - Retry Handler**

```jsx
// useCallback for retry - allows error handler to call it
const handleRetry = useCallback(() => {
  // Force re-fetch by resetting and re-triggering
  setSearch("");
  setTimeout(() => setSearch(debouncedSearch), 100);
}, [debouncedSearch]); // Recreate if debouncedSearch changes

return (
  {error && <ErrorMessage message={error} onRetry={handleRetry} />}
);
```

**Why `[debouncedSearch]` dependency array?**

- When user searches for "john" then gets error
- They click retry - we need the latest `debouncedSearch` value
- If debouncedSearch changes, create a new function that knows about it

**How retry works:**

1. User searches "john" → Error appears
2. User clicks "Retry" button
3. handleRetry clears search: `setSearch("")`
4. After 100ms, sets search back to "john"
5. useGithubUser effect triggers again with fresh attempt

---

### 3. **SearchBar.jsx - Input Handler**

```jsx
import { useCallback } from "react";

const SearchBar = ({ value, onChange }) => {
  const handleChange = useCallback(
    (e) => {
      onChange(e.target.value);
      console.log("1. Key Pressed:", e.target.value, Date.now());
    },
    [onChange],
  ); // Recreate if onChange prop changes

  return (
    <input
      value={value}
      onChange={handleChange}
      placeholder="Type GitHub username..."
    />
  );
};
```

**Why `[onChange]` dependency array?**

- onChange is passed from parent
- If parent changes it, this component should too
- Usually onChange is memoized from App, so it won't change

---

### 4. **ErrorMessage.jsx - Retry Wrapper**

```jsx
import { useCallback } from "react";

const ErrorMessage = ({ message, onRetry }) => {
  const handleRetry = useCallback(() => {
    if (onRetry) {
      onRetry();
    }
  }, [onRetry]);

  return <button onClick={handleRetry}>Retry</button>;
};
```

**Why wrap onRetry?**

- Prevents new function reference on every parent re-render
- Combined with React.memo, prevents unnecessary child re-renders

---

## 🎯 React.memo - Prevent Re-renders

**Problem:** Even with useCallback, components still re-render

```jsx
<SearchBar value={search} onChange={handleSearch} />
// SearchBar re-renders if search changes, even if function is memoized!
```

**Solution: React.memo**

```jsx
const SearchBar = ({ value, onChange }) => {
  // ...component code
};

export default React.memo(SearchBar);
```

**What React.memo does:**

- Compares previous props to current props
- If props are identical, skip re-render
- If props changed, re-render

**Applied to all components:**

```jsx
// SearchBar.jsx
export default React.memo(SearchBar);

// UserCard.jsx
export default React.memo(UserCard);

// ErrorMessage.jsx
export default React.memo(ErrorMessage);

// Loader.jsx
export default React.memo(Loader);
```

---

## 📊 Performance Impact

### Before useCallback + React.memo

```
App re-renders
  ├─ handleSearch = NEW function reference
  ├─ SearchBar receives new onChange prop
  ├─ SearchBar RE-RENDERS ❌
  ├─ handleRetry = NEW function reference
  ├─ ErrorMessage receives new onRetry prop
  ├─ ErrorMessage RE-RENDERS ❌
  └─ Loader RE-RENDERS ❌
```

### After useCallback + React.memo

```
App re-renders
  ├─ handleSearch = SAME function reference (memoized)
  ├─ SearchBar props unchanged
  ├─ SearchBar SKIPS RE-RENDER ✅
  ├─ handleRetry = SAME function reference (memoized)
  ├─ ErrorMessage props unchanged
  ├─ ErrorMessage SKIPS RE-RENDER ✅
  └─ Loader SKIPS RE-RENDER ✅
```

---

## 🔄 Complete Data Flow with useCallback

```
User Types "john"
    ↓
SearchBar onChange fires
    ↓
handleChange (memoized) runs
    ↓
onChange(value) calls memoized function from App
    ↓
App.handleSearch (memoized) runs
    ↓
setSearch("john") updates state
    ↓
App re-renders
    ├─ handleSearch = SAME reference (useCallback)
    ├─ SearchBar props same → SKIP RE-RENDER
    └─ debouncedSearch eventually updates
        ↓
useGithubUser effect triggers
    ↓
API request made
    ↓
setUser updates state
    ↓
App re-renders
    ├─ UserCard gets new user prop
    ├─ UserCard RE-RENDERS (has new data)
    └─ SearchBar/Loader/ErrorMessage skip render
```

---

## ⚠️ When to Use useCallback

### ✅ DO use useCallback when:

1. **Function is passed as a prop to memoized component**

   ```jsx
   <MemoizedChild callback={memoizedCallback} />
   ```

2. **Function is a dependency in other hooks**

   ```jsx
   useEffect(() => {
     // code using the function
   }, [memoizedCallback]);
   ```

3. **Event handler in frequently re-rendering component**
   ```jsx
   const handleClick = useCallback(() => {
     // expensive operation
   }, []);
   ```

### ❌ DON'T use useCallback when:

1. **No parent re-renders to prevent**

   ```jsx
   // If component never re-renders, useCallback adds overhead
   ```

2. **Function is only used in event handlers**

   ```jsx
   const handleClick = () => {}; // Just define directly
   ```

3. **Performance isn't an issue**
   ```jsx
   // Premature optimization - measure first!
   ```

---

## 🧪 Testing the Optimization

Add this to App.jsx to see re-renders:

```jsx
import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    console.log("App rendered!");
  });

  // ...rest of component
};
```

Open browser console and search. Without memo, you'll see:

- "App rendered!" on every search input

With memo + useCallback:

- "App rendered!" still shows (App always renders)
- But child components skip rendering

---

## 📝 Code Summary

### Files Modified:

#### 1. App.jsx

```javascript
import { useCallback } from "react"; // ← Added

const App = () => {
  // Search handler
  const handleSearch = useCallback((value) => {
    setSearch(value);
    console.log("1. Key Pressed:", value, Date.now());
  }, []);

  // Retry handler
  const handleRetry = useCallback(() => {
    setSearch("");
    setTimeout(() => setSearch(debouncedSearch), 100);
  }, [debouncedSearch]);

  return (
    <div>
      <SearchBar value={search} onChange={handleSearch} />
      {error && <ErrorMessage message={error} onRetry={handleRetry} />}
    </div>
  );
};
```

#### 2. SearchBar.jsx

```javascript
import { useCallback } from "react"; // ← Added
import React from "react"; // ← Added

const SearchBar = ({ value, onChange }) => {
  const handleChange = useCallback((e) => {
    onChange(e.target.value);
    console.log("1. Key Pressed:", e.target.value, Date.now());
  }, [onChange]);

  return <input {...} />;
};

export default React.memo(SearchBar); // ← Changed
```

#### 3. UserCard.jsx

```javascript
import React from "react"; // ← Added

const UserCard = ({ user }) => {
  return <div {...} />;
};

export default React.memo(UserCard); // ← Changed
```

#### 4. ErrorMessage.jsx

```javascript
import React, { useCallback } from "react"; // ← Changed

const ErrorMessage = ({ message, onRetry }) => {
  const handleRetry = useCallback(() => {
    if (onRetry) onRetry();
  }, [onRetry]);

  return <div onClick={handleRetry} {...} />;
};

export default React.memo(ErrorMessage); // ← Changed
```

#### 5. Loader.jsx

```javascript
import React from "react"; // ← Added

const Loader = () => {
  return <div {...} />;
};

export default React.memo(Loader); // ← Changed
```

---

## 🎓 Key Concepts

### useCallback Signature

```javascript
const memoizedCallback = useCallback(
  (arg) => {
    // function body
  },
  [dependencies], // when to recreate
);
```

### Dependency Array Rules

| Array          | When Recreate     | Example               |
| -------------- | ----------------- | --------------------- |
| `[]`           | Never             | Constants, setters    |
| `[dep1]`       | When dep1 changes | External values       |
| `[dep1, dep2]` | When any changes  | Multiple dependencies |

### React.memo Signature

```javascript
const MemoizedComponent = React.memo(Component);
// Only re-render if props changed
```

---

## 🚀 Performance Optimization Summary

```
┌─────────────────────────────────────────────┐
│   OPTIMIZATION LAYERS                       │
├─────────────────────────────────────────────┤
│ 1. useCallback - Memoize functions          │
│ 2. React.memo - Memoize components          │
│ 3. Dependency arrays - Control recreation   │
│ 4. Callbacks passed to children - Prevent   │
│    re-renders when functions are stable    │
└─────────────────────────────────────────────┘
```

---

## 💡 Pro Tips

### 1. Measure Before Optimizing

```jsx
// Use React DevTools Profiler
// Check if optimization actually helps
```

### 2. useCallback + useRef for Previous Value

```jsx
const prevValueRef = useRef();
const callback = useCallback(() => {
  console.log(prevValueRef.current);
}, []);
```

### 3. useCallback with Objects

```jsx
// Objects are always "new" even if values same
const config = { name: "john" };
const callback = useCallback(() => {
  use(config);
}, [JSON.stringify(config)]); // Use serialized form
```

### 4. Combine with useMemo for Expensive Objects

```jsx
const config = useMemo(() => ({ name: "john" }), []);
const callback = useCallback(() => {
  use(config);
}, [config]);
```

---

## ✨ Benefits Achieved

✅ **Fewer re-renders** - Child components skip rendering if props unchanged
✅ **Stable references** - Same function reference prevents "changed" detection
✅ **Better performance** - Especially in large component trees
✅ **Clearer intent** - Shows which props/callbacks are important
✅ **Retry functionality** - Added ability to retry failed searches

Your GitHub Search app now has **professional-grade performance optimization**!
