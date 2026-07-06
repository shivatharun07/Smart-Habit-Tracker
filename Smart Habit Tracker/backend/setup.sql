-- Create database
CREATE DATABASE testdb;

-- Connect to testdb and create tables
\c testdb;

-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  gender VARCHAR(50),
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create habits table
CREATE TABLE habits (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  frequency VARCHAR(20) NOT NULL, -- 'daily', 'weekly', etc.
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create habit logs table (tracks daily completions)
CREATE TABLE habit_logs (
  id SERIAL PRIMARY KEY,
  habit_id INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status VARCHAR(20) NOT NULL, -- 'done', 'skipped', 'pending'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(habit_id, date)
);

-- Create badges table
CREATE TABLE badges (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  icon_url VARCHAR(255)
);

-- Create user badges mapping
CREATE TABLE user_badges (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  badge_id INTEGER NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  awarded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, badge_id)
);

-- Seed initial badges
INSERT INTO badges (id, name, description, icon_url) VALUES 
(1, 'Habit Starter', 'You have taken the first step!', 'FiStar'),
(2, 'Consistency Builder', 'Building the foundation of change.', 'FiActivity'),
(3, 'Streak Master', 'A master of daily routines.', 'FiShield'),
(4, 'Habit Warrior', 'Fighting for a better self every day.', 'FiAward'),
(5, 'Legendary Forger', 'You have forged an unbreakable lifestyle.', 'FiZap')
ON CONFLICT (id) DO NOTHING;