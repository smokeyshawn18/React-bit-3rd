import { Search } from "lucide-react";

const SearchBar = ({ value, onChange }) => {
  const handleChange = (e) => {
    onChange(e.target.value);
    console.log("1. Key Pressed:", e.target.value, Date.now());
  };
  return (
    <div className="relative max-w-md mx-auto">
      <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
      <input
        type="text"
        placeholder="Type GitHub username..."
        value={value}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2
                   focus:ring-2 focus:ring-blue-500 outline-none"
      />
    </div>
  );
};

export default SearchBar;
