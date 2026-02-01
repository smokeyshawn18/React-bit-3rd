import { useReducer, useState } from "react";

const taskReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return [
        ...state,
        { id: state.length + 1, text: action.payload, completed: false },
      ];
    case "TOGGLE_TASK":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task,
      );
    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);
    default:
      return state;
  }
};

function TaskManager() {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [input, setInput] = useState(""); // Lifted input state
  const [filter, setFilter] = useState("all"); // Lifted filter

  const status = ["all", "active", "completed"]

  // Derived: memoizable stats
  const completedCount = tasks.filter((t) => t.completed).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return filter === "completed" ? task.completed : !task.completed;
  });

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-slate-800 rounded-2xl shadow-xl p-6 space-y-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-white text-center">
          Tasks
          <span className="ml-2 text-sm font-medium text-slate-400">
            ({completedCount}/{tasks.length} done)
          </span>
        </h1>

        {/* Input */}
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="New task..."
            className="flex-1 rounded-lg bg-slate-700 text-white px-4 py-2
                   placeholder-slate-400 outline-none
                   focus:ring-2 focus:ring-sky-500"
          />
          <button
            onClick={() => {
              if (input.trim()) {
                dispatch({ type: "ADD_TASK", payload: input });
                setInput("");
              }
            }}
            className="bg-sky-500 hover:bg-sky-600
                   text-white font-semibold px-4 py-2
                   rounded-lg transition"
          >
            Add
          </button>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-3">
          {status.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition
            ${
              filter === type
                ? "bg-sky-500 text-white"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List */}
        <ul className="space-y-3">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between
                     bg-slate-700 rounded-lg p-3"
            >
              <span>{task.id}</span>
              <span
                className={`flex-1 text-sm ${
                  task.completed ? "line-through text-slate-400" : "text-white"
                }`}
              >
                {task.text}
              </span>

              <div className="flex gap-2 ml-3">
                <button
                  onClick={() =>
                    dispatch({ type: "TOGGLE_TASK", payload: task.id })
                  }
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition
                ${
                  task.completed
                    ? "bg-yellow-500 hover:bg-yellow-600"
                    : "bg-green-500 hover:bg-green-600"
                } text-white`}
                >
                  {task.completed ? "Undo" : "Done"}
                </button>

                <button
                  onClick={() =>
                    dispatch({ type: "DELETE_TASK", payload: task.id })
                  }
                  className="px-3 py-1 text-xs font-semibold rounded-md
                         bg-red-500 hover:bg-red-600
                         text-white transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <p className="text-center text-slate-400 text-sm">No tasks here 👀</p>
        )}
      </div>
    </div>
  );
}

export default TaskManager;
