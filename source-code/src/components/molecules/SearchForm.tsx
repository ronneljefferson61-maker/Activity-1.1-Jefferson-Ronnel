import React, { useState } from "react";
import { Icon } from "../atoms/Icon";
import { Button } from "../atoms/Button";

interface SearchFormProps {
  onSearch: (query: string, category: string) => void;
  categories: string[];
  placeholder?: string;
  initialQuery?: string;
  initialCategory?: string;
}

export const SearchForm: React.FC<SearchFormProps> = ({
  onSearch,
  categories,
  placeholder = "Search heritage sites...",
  initialQuery = "",
  initialCategory = "all",
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, category);
  };

  const handleClear = () => {
    setQuery("");
    onSearch("", category);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white border border-slate-200 shadow-lg shadow-slate-100/50 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center"
      aria-label="Heritage Site Directory Filter"
    >
      {/* Search Input Container */}
      <div className="relative flex-1">
        <label htmlFor="search-input" className="sr-only">
          Search by site name or location
        </label>
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
          <Icon name="search" size={18} />
        </div>
        <input
          id="search-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-3 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all duration-200"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
            aria-label="Clear search text"
          >
            <Icon name="close" size={16} />
          </button>
        )}
      </div>

      {/* Category Dropdown Container */}
      <div className="relative min-w-[180px]">
        <label htmlFor="category-select" className="sr-only">
          Filter by category
        </label>
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
          <Icon name="compass" size={18} />
        </div>
        <select
          id="category-select"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            onSearch(query, e.target.value);
          }}
          className="w-full pl-10 pr-10 py-3 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all duration-200 appearance-none cursor-pointer"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat.toLowerCase()}>
              {cat}
            </option>
          ))}
        </select>
        {/* Custom Chevron Indicator */}
        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
          <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </div>
      </div>

      {/* Search Submission Button */}
      <Button
        type="submit"
        variant="primary"
        size="md"
        className="w-full md:w-auto h-full"
        leftIcon={<Icon name="search" size={16} />}
      >
        Search
      </Button>
    </form>
  );
};

SearchForm.displayName = "SearchForm";
