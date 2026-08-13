'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useEmailStore } from '@/store/emailStore';

export function useSearch() {
  const { setSearchQuery, searchQuery } = useEmailStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearchChange = useCallback(
    (value: string) => {
      setLocalQuery(value);
      
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        setSearchQuery(value);
      }, 300);
    },
    [setSearchQuery]
  );

  const clearSearch = useCallback(() => {
    setLocalQuery('');
    setSearchQuery('');
  }, [setSearchQuery]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  return {
    query: localQuery,
    setQuery: handleSearchChange,
    clearSearch,
  };
}
