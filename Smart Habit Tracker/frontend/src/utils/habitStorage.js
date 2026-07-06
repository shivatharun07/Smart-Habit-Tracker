export const getHabits = () => {
  const habits = localStorage.getItem('habits');
  return habits ? JSON.parse(habits) : [];
};

export const saveHabits = (habits) => {
  localStorage.setItem('habits', JSON.stringify(habits));
};

export const addHabit = (habit) => {
  const habits = getHabits();
  habits.push(habit);
  saveHabits(habits);
};

export const deleteHabit = (id) => {
  const habits = getHabits().filter(h => h.id !== id);
  saveHabits(habits);
};

export const updateHabit = (id, updatedHabit) => {
  const habits = getHabits().map(h => h.id === id ? updatedHabit : h);
  saveHabits(habits);
};

export const getHabitById = (id) => {
  return getHabits().find(h => h.id === id);
};
