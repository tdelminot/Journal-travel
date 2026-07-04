// src/hooks/useSecureStorage.js
import { useState, useEffect, useCallback } from 'react';
import secureStorage from '../utils/secureStorage';

export const useSecureStorage = (key, initialValue = null) => {
  const [value, setValue] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger la valeur
  const loadValue = useCallback(async () => {
    try {
      setLoading(true);
      const stored = await secureStorage.getItem(key);
      setValue(stored !== null ? stored : initialValue);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  // Sauvegarder la valeur
  const saveValue = useCallback(async (newValue) => {
    try {
      setLoading(true);
      await secureStorage.setItem(key, newValue);
      setValue(newValue);
      setError(null);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, [key]);

  // Supprimer la valeur
  const removeValue = useCallback(async () => {
    try {
      setLoading(true);
      await secureStorage.removeItem(key);
      setValue(initialValue);
      setError(null);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  useEffect(() => {
    loadValue();
  }, [loadValue]);

  return { value, setValue: saveValue, removeValue, loading, error, reload: loadValue };
};

export default useSecureStorage;