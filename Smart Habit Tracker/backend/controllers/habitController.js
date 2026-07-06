const pool = require('../db');

// Helper to normalize PostgreSQL DATE fields to 'YYYY-MM-DD' strings
function formatDate(d) {
  if (!d) return null;
  const dt = new Date(d);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Helper functions for streaks
function calculateCurrentStreak(logs) {
  if (!logs || logs.length === 0) return 0;

  // Logs are already normalized YYYY-MM-DD strings
  const sortedLogs = [...logs].sort((a, b) => b.date.localeCompare(a.date));
  let streak = 0;
  
  const now = new Date();
  const today = formatDate(now);
  
  const yesterdayDate = new Date(now);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = formatDate(yesterdayDate);

  let expectedDateStr = today;

  if (sortedLogs[0].date === today) {
    expectedDateStr = today;
  } else if (sortedLogs[0].date === yesterday) {
    expectedDateStr = yesterday;
  } else {
    return 0; // Streak broken
  }

  const dateCursor = new Date(expectedDateStr);

  for (let i = 0; i < sortedLogs.length; i++) {
    const currentExpected = formatDate(dateCursor);
    if (sortedLogs[i].date === currentExpected && sortedLogs[i].status === 'done') {
      streak++;
      dateCursor.setDate(dateCursor.getDate() - 1);
    } else if (sortedLogs[i].date === currentExpected) {
       // Logged but not done (e.g. skipped)
       break;
    } else {
      // Gap in logs
      break;
    }
  }

  return streak;
}

function calculateLongestStreak(logs) {
  if (!logs || logs.length === 0) return 0;

  let maxStreak = 0;
  let currentStreak = 0;
  let lastDateStr = null;

  // Sort ascending for longest streak calculation
  const sortedLogs = [...logs].sort((a, b) => a.date.localeCompare(b.date));

  for (let i = 0; i < sortedLogs.length; i++) {
    const log = sortedLogs[i];
    if (log.status === 'done') {
      if (lastDateStr === null) {
        currentStreak = 1;
      } else {
        const logDate = new Date(log.date);
        const prevDate = new Date(lastDateStr);
        
        const dayDiff = Math.round((logDate - prevDate) / (1000 * 60 * 60 * 24));
        if (dayDiff === 1) {
          currentStreak++;
        } else if (dayDiff > 1) {
          currentStreak = 1;
        }
      }
      lastDateStr = log.date;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 0;
      lastDateStr = null;
    }
  }

  return maxStreak;
}

// Gamification helper
async function checkLevelUp(userId) {
  const result = await pool.query('SELECT xp, level FROM users WHERE id = $1', [userId]);
  if (result.rows.length > 0) {
    const { xp, level } = result.rows[0];
    const nextLevelXP = level * 100; // Formula for next level
    if (xp >= nextLevelXP) {
      const newLevel = level + 1;
      await pool.query('UPDATE users SET level = $1 WHERE id = $2', [newLevel, userId]);
      
      // Award badge if one corresponds to the level just finished
      const badgeQuery = await pool.query('SELECT id, name FROM badges WHERE id = $1', [level]);
      let awardedBadge = null;
      if (badgeQuery.rows.length > 0) {
        const badgeId = badgeQuery.rows[0].id;
        // Insert into user_badges
        await pool.query(
          'INSERT INTO user_badges (user_id, badge_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [userId, badgeId]
        );
        awardedBadge = badgeQuery.rows[0].name;
      }
      
      return { leveledUp: true, newLevel, awardedBadge };
    }
  }
  return { leveledUp: false };
}

const getHabits = async (req, res) => {
  const userId = req.user.userId;
  try {
    const result = await pool.query('SELECT * FROM habits WHERE user_id = $1 ORDER BY id', [userId]);
    const habits = result.rows;

    const habitsWithData = await Promise.all(
      habits.map(async (habit) => {
        const logsResult = await pool.query(
          'SELECT * FROM habit_logs WHERE habit_id = $1 ORDER BY date DESC',
          [habit.id]
        );
        
        const normalizedLogs = logsResult.rows.map(l => ({ ...l, date: formatDate(l.date) }));
        const currentStreak = calculateCurrentStreak(normalizedLogs);
        const longestStreak = calculateLongestStreak(normalizedLogs);

        return {
          ...habit,
          logs: normalizedLogs,
          currentStreak,
          longestStreak
        };
      })
    );

    res.json(habitsWithData);
  } catch (err) {
    console.error('Error fetching habits:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createHabit = async (req, res) => {
  const userId = req.user.userId;
  const { name, description, category, frequency } = req.body;

  if (!name || !category || !frequency) {
    return res.status(400).json({ error: 'Name, category, and frequency are required' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO habits (user_id, name, description, category, frequency, created_at) VALUES ($1, $2, $3, $4, $5, NOW()) RETURNING *',
      [userId, name, description || '', category, frequency]
    );
    res.status(201).json({ ...result.rows[0], logs: [], currentStreak: 0, longestStreak: 0 });
  } catch (err) {
    console.error('Error creating habit:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getHabitById = async (req, res) => {
  const userId = req.user.userId;
  const { id } = req.params;

  try {
    const habitResult = await pool.query('SELECT * FROM habits WHERE id = $1 AND user_id = $2', [id, userId]);
    
    if (habitResult.rows.length === 0) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    const logsResult = await pool.query(
      'SELECT * FROM habit_logs WHERE habit_id = $1 ORDER BY date DESC',
      [id]
    );

    const habit = habitResult.rows[0];
    const normalizedLogs = logsResult.rows.map(l => ({ ...l, date: formatDate(l.date) }));
    const currentStreak = calculateCurrentStreak(normalizedLogs);
    const longestStreak = calculateLongestStreak(normalizedLogs);

    res.json({
      ...habit,
      logs: normalizedLogs,
      currentStreak,
      longestStreak
    });
  } catch (err) {
    console.error('Error fetching habit:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const logHabit = async (req, res) => {
  const userId = req.user.userId;
  const { id } = req.params;
  const { date, status } = req.body;

  if (!date || !status) {
    return res.status(400).json({ error: 'Date and status are required' });
  }

  try {
    // Verify habit belongs to user
    const habitCheck = await pool.query('SELECT id FROM habits WHERE id = $1 AND user_id = $2', [id, userId]);
    if (habitCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    const existingLog = await pool.query(
      'SELECT * FROM habit_logs WHERE habit_id = $1 AND date = $2',
      [id, date]
    );

    let result;
    if (existingLog.rows.length > 0) {
      // Update existing log
      result = await pool.query(
        'UPDATE habit_logs SET status = $1 WHERE habit_id = $2 AND date = $3 RETURNING *',
        [status, id, date]
      );
    } else {
      // Insert new log
      result = await pool.query(
        'INSERT INTO habit_logs (habit_id, date, status) VALUES ($1, $2, $3) RETURNING *',
        [id, date, status]
      );
      
      // Gamification: Give XP for completing habit
      if (status === 'done') {
        const xpReward = 10;
        await pool.query('UPDATE users SET xp = xp + $1 WHERE id = $2', [xpReward, userId]);
        const levelUpStatus = await checkLevelUp(userId);
        
        // Milestone Badges: Check current streak
        const logsResult = await pool.query(
          'SELECT * FROM habit_logs WHERE habit_id = $1 ORDER BY date DESC',
          [id]
        );
        const normalizedLogs = logsResult.rows.map(l => ({ ...l, date: formatDate(l.date) }));
        const currentStreak = calculateCurrentStreak(normalizedLogs);
        
        let newBadge = null;
        if (currentStreak === 3) {
          await pool.query('INSERT INTO user_badges (user_id, badge_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, 6]);
          newBadge = 'Triple Threat';
        } else if (currentStreak === 7) {
          await pool.query('INSERT INTO user_badges (user_id, badge_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, 7]);
          newBadge = 'Seven-Fold';
        } else if (currentStreak === 30) {
          await pool.query('INSERT INTO user_badges (user_id, badge_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [userId, 8]);
          newBadge = 'Unstoppable';
        }

        result.rows[0].gamification = {
          xpEarned: xpReward,
          ...levelUpStatus,
          newBadge: newBadge || levelUpStatus.awardedBadge
        };
      }
    }
    // Normalize the date field before responding
    result.rows[0].date = formatDate(result.rows[0].date);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error logging habit:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteHabit = async (req, res) => {
  const userId = req.user.userId;
  const { id } = req.params;

  try {
    // Check ownership
    const habitCheck = await pool.query('SELECT id FROM habits WHERE id = $1 AND user_id = $2', [id, userId]);
    if (habitCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    // Delete logs first (handled by ON DELETE CASCADE, but can be explicit)
    // await pool.query('DELETE FROM habit_logs WHERE habit_id = $1', [id]);
    
    // Delete habit
    await pool.query('DELETE FROM habits WHERE id = $1', [id]);
    
    res.json({ message: 'Habit deleted successfully' });
  } catch (err) {
    console.error('Error deleting habit:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getHabits, createHabit, getHabitById, logHabit, deleteHabit };
