import React, { createContext, useState, useEffect, useContext } from 'react';
import { getHabits, createHabit, logHabit, deleteHabit } from '../services/api';
import { AuthContext } from './AuthContext';

export const HabitContext = createContext();

export const HabitProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      loadHabits();
    } else {
      setHabits([]);
    }
  }, [user]);

  const loadHabits = async () => {
    setLoading(true);
    try {
      const data = await getHabits();
      setHabits(data);
      setError('');
    } catch (err) {
      setError('Failed to load habits');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addHabit = async (habitData) => {
    try {
      const newHabit = await createHabit(habitData);
      setHabits((prev) => [...prev, newHabit]);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || 'Failed to add habit' };
    }
  };

  const markHabitDone = async (habitId, date, status = 'done') => {
    try {
      const logResponse = await logHabit(habitId, { date, status });
      // Reload habits to get updated streaks, or update locally (reloading is simpler for streaks)
      await loadHabits();
      return { success: true, data: logResponse };
    } catch (err) {
      console.error('Error logging habit', err);
      return { success: false };
    }
  };

  const removeHabit = async (habitId) => {
    try {
      await deleteHabit(habitId);
      setHabits((prev) => prev.filter((h) => h.id !== habitId));
      return { success: true };
    } catch (err) {
      console.error('Error deleting habit', err);
      return { success: false };
    }
  };

  return (
    <HabitContext.Provider value={{ habits, loading, error, loadHabits, addHabit, markHabitDone, removeHabit }}>
      {children}
    </HabitContext.Provider>
  );
};
