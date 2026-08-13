import { useState, useCallback } from "react";
import { URL } from "../api/types";
import { shortenUrl, deleteUrl } from "../api";

export interface UseURLShortenerState {
  urls: URL[];
  isLoading: boolean;
  error: string | null;
  addUrl: (longUrl: string) => Promise<void>;
  removeUrl: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useURLShortener = (): UseURLShortenerState => {
  const [urls, setUrls] = useState<URL[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const addUrl = useCallback(async (longUrl: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const newUrl = await shortenUrl(longUrl);
      setUrls((prev) => [...prev, newUrl]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to shorten URL";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removeUrl = useCallback(async (id: string) => {
    try {
      await deleteUrl(id);
      setUrls((prev) => prev.filter((url) => url.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to delete URL";
      setError(message);
    }
  }, []);

  return { urls, isLoading, error, addUrl, removeUrl, clearError };
};
