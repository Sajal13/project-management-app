'use client';

import React, { useState, useEffect } from 'react';
import { IoSearch } from 'react-icons/io5';
import TextField from './TextField';

interface SearchProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  delay?: number;
}

const Search = ({
  onSearch,
  placeholder = 'Search...',
  delay = 500
}: SearchProps) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(query.trim());
    }, delay);
    return () => clearTimeout(handler);
  }, [query, delay, onSearch]);

  return (
    <div className="relative w-full max-w-xs">
      <IoSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none" />

      {/* Input */}
      <TextField
        id="search"
        type='search'
        name="search"
        placeholder={placeholder}
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="pl-10"
      />
    </div>
  );
};

export default Search;
