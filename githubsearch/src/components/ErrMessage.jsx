// components/ErrorMessage.jsx
import { AlertCircle } from "lucide-react";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="mt-6 bg-red-100 text-red-700 p-4 rounded-lg flex items-center justify-between">
      <div className="flex items-center gap-2">
        <AlertCircle size={20} />
        <span>{message}</span>
      </div>

      {onRetry && (
        <button
          onClick={onRetry}
          className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
