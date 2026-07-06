export const formatDateLocal = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getTodayDate = () => {
  return formatDateLocal(new Date());
};

export const getYesterdayDate = () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return formatDateLocal(yesterday);
};

export const calculateStreak = (logs) => {
  if (!logs || logs.length === 0) return 0;
  
  const sortedLogs = [...logs].sort((a, b) => new Date(b.date) - new Date(a.date));
  let streak = 0;
  const today = getTodayDate();
  
  for (let i = 0; i < sortedLogs.length; i++) {
    const log = sortedLogs[i];
    const expectedDate = new Date();
    expectedDate.setDate(expectedDate.getDate() - i);
    const expected = formatDateLocal(expectedDate);
    
    if (log.date === expected && log.status === 'done') {
      streak++;
    } else if (log.date === today && i === 0) {
      continue;
    } else {
      break;
    }
  }
  
  return streak;
};

export const markHabitDone = (habit) => {
  const today = getTodayDate();
  const yesterday = getYesterdayDate();
  
  const existingLog = habit.logs.find(log => log.date === today);
  if (existingLog) {
    return { ...habit, message: 'Already marked today' };
  }
  
  const yesterdayLog = habit.logs.find(log => log.date === yesterday);
  let newStreak = 1;
  
  if (yesterdayLog && yesterdayLog.status === 'done') {
    newStreak = habit.currentStreak + 1;
  }
  
  const newLogs = [...habit.logs, { date: today, status: 'done' }];
  const longestStreak = Math.max(habit.longestStreak, newStreak);
  
  return {
    ...habit,
    logs: newLogs,
    currentStreak: newStreak,
    longestStreak
  };
};

export const getCompletionPercentage = (habit) => {
  if (!habit.logs || habit.logs.length === 0) return 0;
  
  const startDate = new Date(habit.created_at || new Date());
  const today = new Date();
  const daysPassed = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
  
  const completedDays = habit.logs.filter(log => log.status === 'done').length;
  return Math.round((completedDays / daysPassed) * 100);
};

export const getLast14Days = (habit) => {
  const days = [];
  for (let i = 13; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = formatDateLocal(date);
    
    const log = habit.logs.find(l => l.date === dateStr);
    const isFuture = new Date(dateStr) > new Date();
    
    days.push({
      date: dateStr,
      status: isFuture ? 'future' : (log ? log.status : 'missed')
    });
  }
  return days;
};
