# When To Use useCallback - A Practical Guide

## The Rule

> **Don't use useCallback in a simple app.**
> **Only optimize when you have a real performance problem.**

---

## This GitHub Search App - Do We Need useCallback?

### ❌ NO - Here's Why

| Factor                          | Your App                         | Need useCallback? |
| ------------------------------- | -------------------------------- | ----------------- |
| **Number of Components**        | 5                                | ❌ No             |
| **Data Flow Complexity**        | Simple (search → debounce → API) | ❌ No             |
| **Re-render Frequency**         | Minimal                          | ❌ No             |
| **Expensive Operations**        | None                             | ❌ No             |
| **Child Component Memoization** | Not using React.memo             | ❌ No             |
| **Function Dependencies**       | Simple, obvious                  | ❌ No             |
| **Performance Issues**          | None visible                     | ❌ No             |

### The Cost of Adding useCallback

```javascript
// ❌ BEFORE: Simple and clear (3 lines)
const handleChange = (e) => {
  onChange(e.target.value);
};

// ❌ AFTER: Complex and unnecessary (6 lines)
const handleChange = useCallback(
  (e) => {
    onChange(e.target.value);
  },
  [onChange],
);
```

**Extra Cost:**

- More code to read and maintain
- More code to debug
- No measurable performance benefit
- Harder for beginners to understand

---

## When useCallback IS Necessary

### Scenario 1: Using React.memo

**Problem:** Child component re-renders even though props didn't change

```jsx
// ❌ WITHOUT useCallback - Child re-renders unnecessarily
const Parent = () => {
  const handleClick = () => console.log("clicked");

  return <Child onClick={handleClick} />;
  // Every render creates NEW function
  // React.memo sees "new prop" → re-renders Child
};

const Child = React.memo(({ onClick }) => (
  <button onClick={onClick}>Click</button>
  // Every parent render = Child re-renders too
  // Even though logic is the same!
));
```

**Solution: Use useCallback**

```jsx
// ✅ WITH useCallback - Child only re-renders when needed
const Parent = () => {
  const handleClick = useCallback(() => {
    console.log("clicked");
  }, []);

  return <Child onClick={handleClick} />;
  // Same function reference every render
  // React.memo sees "same prop" → no re-render
};

const Child = React.memo(({ onClick }) => (
  <button onClick={onClick}>Click</button>
  // Only re-renders when onClick actually changes
));
```

### Scenario 2: Function in useEffect Dependency

**Problem:** Infinite loop because function reference keeps changing

```jsx
// ❌ WITHOUT useCallback - Infinite loop
const Parent = () => {
  const fetchData = () => {
    // Fetch from API
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]); // fetchData changes every render!
  // Triggers effect → effect calls fetchData → component renders
  // → fetchData recreated → triggers effect again
  // INFINITE LOOP!
};
```

**Solution: Use useCallback**

```jsx
// ✅ WITH useCallback - No infinite loop
const Parent = () => {
  const fetchData = useCallback(() => {
    // Fetch from API
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]); // Same function reference every render
  // Triggers effect once on mount
  // Next renders: fetchData is same → no effect trigger
  // Problem solved!
};
```

### Scenario 3: Expensive Operation with Memoization

**Problem:** Expensive function runs on every render

```jsx
// ❌ WITHOUT useCallback - Recalculates every time
const Parent = () => {
  const expensiveSort = (items) => {
    // Very slow sorting algorithm
    return items.sort((a, b) => /* complex logic */);
  };

  const sorted = expensiveSort(data); // Runs on every render!
};
```

**Solution: Use useCallback with useMemo**

```jsx
// ✅ WITH useCallback - Only recalculates when needed
const Parent = () => {
  const expensiveSort = useCallback((items) => {
    return items.sort((a, b) => /* complex logic */);
  }, []);

  const sorted = useMemo(
    () => expensiveSort(data),
    [expensiveSort, data],
  );

  // Only recalculates when data changes
  // Not on every render
};
```

---

## Decision Tree: Do You Need useCallback?

```
Does your component use React.memo on children?
├─ YES → Do callbacks need memoization?
│   ├─ YES → Use useCallback ✅
│   └─ NO → Don't use useCallback
└─ NO → Go to next question

Does your function go in a useEffect dependency array?
├─ YES → Use useCallback ✅
└─ NO → Go to next question

Is there a measurable performance issue?
├─ YES → Profile and optimize
│   ├─ Caused by function recreation? → Use useCallback ✅
│   └─ Caused by something else? → Optimize differently
└─ NO → Don't use useCallback ✅ (YAGNI principle)
```

---

## Your App - The Right Decision

### Current Code (Original - Recommended)

```jsx
// ✅ BEST FOR THIS APP: Simple and clear

import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrMessage";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useGithubUser } from "./hooks/useGithubUser";

const App = () => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 600);
  const { user, loading, error } = useGithubUser(debouncedSearch);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-6">
        GitHub User Search
      </h1>

      <SearchBar value={search} onChange={setSearch} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {user && <UserCard user={user} />}
    </div>
  );
};

export default App;
```

### Why This is Perfect:

| Aspect              | Why                                    |
| ------------------- | -------------------------------------- |
| **Readability**     | Easy to understand at a glance         |
| **Maintainability** | No extra hooks to track                |
| **Performance**     | Already optimized by debouncing        |
| **Simplicity**      | No premature optimization              |
| **Learning Value**  | Shows core concepts without complexity |

---

## YAGNI Principle

**YAGNI = "You Aren't Gonna Need It"**

Don't add code for a problem you don't have.

```javascript
// ❌ WRONG: Optimizing too early
// What if someone searches a lot and the UI gets slow?
// (It won't, but just in case...)
const handleChange = useCallback(
  (e) => {
    onChange(e.target.value);
  },
  [onChange],
);

// ✅ RIGHT: Wait until there's a real problem
const handleChange = (e) => {
  onChange(e.target.value);
};

// If later: "Users report slowness when searching"
// THEN: Add useCallback and measure the improvement
```

---

## Performance Testing - Prove You Don't Need It

### How to Check If Your App Has Performance Issues:

1. **Open DevTools** → Performance tab
2. **Record** while searching
3. **Stop** after a few searches
4. **Look at** CPU usage and frame rate

**What you'll see:**

- ✅ Steady 60 FPS (or 120 on high refresh displays)
- ✅ Low CPU usage
- ✅ No jank or lag
- ✅ Your debouncing prevents API spam

**Conclusion:** Your app doesn't need useCallback optimization!

---

## Teaching Your Students

### The Right Message:

> "useCallback is an advanced optimization tool. It's not needed in simple apps like this one. Learn to build working apps first, then optimize if needed. Always measure before optimizing!"

### What They Should Learn First:

1. How to write basic components
2. How useState works
3. How useEffect works
4. How to fetch data
5. How to handle errors
6. **THEN** worry about optimization

### When They're Ready for useCallback:

- They've built several apps
- They've hit real performance problems
- They understand React.memo
- They want to optimize with data to back it up

---

## Key Takeaway

**Don't use useCallback in your GitHub Search app.**

Your app is:

- ✅ Simple enough to not need it
- ✅ Already optimized (debouncing)
- ✅ Doesn't have performance issues
- ✅ Cleaner without it

**Save useCallback for when you actually need it.**

---

## Summary

| Situation                                    | Use useCallback? |
| -------------------------------------------- | ---------------- |
| Simple app like yours                        | ❌ No            |
| App with React.memo children                 | ✅ Yes           |
| Function in useEffect dependencies           | ✅ Yes           |
| Performance problem from function recreation | ✅ Yes           |
| No performance issues                        | ❌ No            |
| Learning React basics                        | ❌ No            |
| Advanced optimization needed                 | ✅ Yes           |

**Your GitHub Search App:** Keep it simple. **Don't use useCallback.** 🎯
