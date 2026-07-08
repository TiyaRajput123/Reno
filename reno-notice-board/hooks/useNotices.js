import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for fetching and managing notices.
 * Supports search, category/priority filtering, and pagination.
 */
export function useNotices() {
  const [notices, setNotices] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [page, setPage] = useState(1);

  const fetchNotices = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (category) params.set('category', category);
      if (priority) params.set('priority', priority);
      params.set('page', page.toString());
      params.set('limit', '12');

      const res = await fetch(`/api/notices?${params.toString()}`);

      if (!res.ok) {
        throw new Error('Failed to fetch notices');
      }

      const data = await res.json();
      setNotices(data.notices);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [search, category, priority, page]);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [search, category, priority]);

  const hasFilters = search.trim() !== '' || category !== '' || priority !== '';

  return {
    notices,
    pagination,
    isLoading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    priority,
    setPriority,
    page,
    setPage,
    refetch: fetchNotices,
    hasFilters,
  };
}
