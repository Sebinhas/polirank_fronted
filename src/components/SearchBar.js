import React from 'react';
import { Search } from 'lucide-react';

export const SearchBar = ({ value, onChange, placeholder = 'Buscar...', className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-black/20 pl-12 pr-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50 transition-all"
        data-testid="search-input"
      />
    </div>
  );
};

export default SearchBar;