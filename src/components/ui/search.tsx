import React, { useState, useEffect } from 'react';
import { Search, Hash, User, Code, Database, ArrowRight } from 'lucide-react';
import { Button } from './button';
import { Input } from './input';

interface SearchResult {
  type: 'transaction' | 'block' | 'address' | 'contract';
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  url: string;
}

interface SearchProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const Search: React.FC<SearchProps> = ({
  onSearch,
  placeholder = "Search by transaction hash, block number, address, or contract...",
  className = ""
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);

  // Mock suggestions based on query type
  const generateSuggestions = (searchQuery: string): SearchResult[] => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    const results: SearchResult[] = [];

    // Transaction hash pattern (0x followed by 64 hex characters)
    if (/^0x[a-fA-F0-9]{64}$/.test(searchQuery)) {
      results.push({
        type: 'transaction',
        id: searchQuery,
        title: 'Transaction',
        subtitle: `Hash: ${searchQuery.slice(0, 10)}...${searchQuery.slice(-8)}`,
        icon: <Hash className="w-4 h-4 text-blue-500" />,
        url: `/transaction/${searchQuery}`
      });
    }

    // Block number pattern
    if (/^\d+$/.test(searchQuery)) {
      results.push({
        type: 'block',
        id: searchQuery,
        title: 'Block',
        subtitle: `Block #${parseInt(searchQuery).toLocaleString()}`,
        icon: <Database className="w-4 h-4 text-green-500" />,
        url: `/block/${searchQuery}`
      });
    }

    // Address pattern (0x followed by 40 hex characters)
    if (/^0x[a-fA-F0-9]{40}$/.test(searchQuery)) {
      results.push({
        type: 'address',
        id: searchQuery,
        title: 'Address',
        subtitle: `Account: ${searchQuery.slice(0, 8)}...${searchQuery.slice(-6)}`,
        icon: <User className="w-4 h-4 text-purple-500" />,
        url: `/address/${searchQuery}`
      });
      
      // Also suggest as contract if it might be one
      results.push({
        type: 'contract',
        id: searchQuery,
        title: 'Contract',
        subtitle: `Contract: ${searchQuery.slice(0, 8)}...${searchQuery.slice(-6)}`,
        icon: <Code className="w-4 h-4 text-orange-500" />,
        url: `/contract/${searchQuery}`
      });
    }

    // Partial matches for better UX
    if (query.length >= 3) {
      if (query.startsWith('0x')) {
        if (query.length < 42) {
          results.push({
            type: 'address',
            id: query,
            title: 'Address (Partial)',
            subtitle: 'Complete the address to search',
            icon: <User className="w-4 h-4 text-purple-500" />,
            url: `/address/${query}`
          });
        }
      } else if (/^\d+$/.test(query)) {
        results.push({
          type: 'block',
          id: query,
          title: 'Block',
          subtitle: `Block #${parseInt(query).toLocaleString()}`,
          icon: <Database className="w-4 h-4 text-green-500" />,
          url: `/block/${query}`
        });
      }
    }

    return results.slice(0, 5); // Limit to 5 suggestions
  };

  useEffect(() => {
    const newSuggestions = generateSuggestions(query);
    setSuggestions(newSuggestions);
  }, [query]);

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSuggestionClick = (suggestion: SearchResult) => {
    setQuery(suggestion.id);
    onSearch(suggestion.id);
    setIsFocused(false);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className="pl-10 pr-20"
        />
        <Button
          onClick={handleSearch}
          className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 px-3"
          disabled={!query.trim()}
        >
          Search
        </Button>
      </div>

      {/* Suggestions Dropdown */}
      {isFocused && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <button
              key={`${suggestion.type}-${index}`}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full p-3 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3 text-left border-b border-gray-100 dark:border-gray-700 last:border-b-0"
            >
              {suggestion.icon}
              <div className="flex-1">
                <div className="font-medium text-gray-900 dark:text-gray-100">
                  {suggestion.title}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {suggestion.subtitle}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </button>
          ))}
        </div>
      )}

      {/* Search Tips */}
      {isFocused && query.length > 0 && suggestions.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <div className="font-medium mb-2">Search Tips:</div>
            <ul className="space-y-1 text-xs">
              <li>• Transaction hash: 0x followed by 64 characters</li>
              <li>• Block number: Just the number (e.g., 12345)</li>
              <li>• Address: 0x followed by 40 characters</li>
              <li>• Contract: Same as address format</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
