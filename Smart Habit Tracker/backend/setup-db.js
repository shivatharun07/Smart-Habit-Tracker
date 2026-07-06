const { Client } = require('pg');
const path = require('path');

// Update these values if your PostgreSQL server uses different credentials/host/port
const DB_CONFIG = {
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'shivasurya@1925',
  host: process.env.PGHOST || 'localhost',
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
};

const ALLOWED_DB_NAME_RE = /^[a-zA-Z0-9_]+$/;

async function createDatabase(client, dbName) {
  if (!ALLOWED_DB_NAME_RE.test(dbName)) {
    throw new Error(`Invalid database name: ${dbName}`);
  }
  const res = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [dbName]);
  if (res.rowCount === 0) {
    console.log(`Creating database '${dbName}'...`);
    // dbName is validated against allowlist regex above — safe to interpolate
    await client.query(`CREATE DATABASE "${dbName}"`);
  } else {
    console.log(`Database '${dbName}' already exists.`);
  }
}

async function createTables(client) {
  await client.query(`
    DROP TABLE IF EXISTS user_badges CASCADE;
    DROP TABLE IF EXISTS badges CASCADE;
    DROP TABLE IF EXISTS habit_logs CASCADE;
    DROP TABLE IF EXISTS habits CASCADE;
    DROP TABLE IF EXISTS users CASCADE;

    CREATE TABLE IF NOT EXISTS users (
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

    CREATE TABLE IF NOT EXISTS habits (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(100) NOT NULL,
      description TEXT,
      category VARCHAR(50) NOT NULL,
      frequency VARCHAR(20) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS habit_logs (
      id SERIAL PRIMARY KEY,
      habit_id INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
      date DATE NOT NULL,
      status VARCHAR(20) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (habit_id, date)
    );

    CREATE TABLE IF NOT EXISTS badges (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) UNIQUE NOT NULL,
      description TEXT,
      icon_url VARCHAR(255)
    );

    CREATE TABLE IF NOT EXISTS user_badges (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      badge_id INTEGER NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
      awarded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, badge_id)
    );

    INSERT INTO badges (id, name, description, icon_url) VALUES 
    (1, 'Habit Starter', 'You have taken the first step!', 'FiStar'),
    (2, 'Consistency Builder', 'Building the foundation of change.', 'FiActivity'),
    (3, 'Streak Master', 'A master of daily routines.', 'FiShield'),
    (4, 'Habit Warrior', 'Fighting for a better self every day.', 'FiAward'),
    (5, 'Legendary Forger', 'You have forged an unbreakable lifestyle.', 'FiZap')
    ON CONFLICT (id) DO NOTHING;
  `);
}

(async () => {
  const adminClient = new Client({
    ...DB_CONFIG,
    database: 'postgres',
  });

  try {
    await adminClient.connect();
    await createDatabase(adminClient, 'projectdb');
  } finally {
    await adminClient.end();
  }

  const appClient = new Client({
    ...DB_CONFIG,
    database: 'projectdb',
  });

  try {
    await appClient.connect();
    await createTables(appClient);
    console.log('Database and tables are ready.');
  } finally {
    await appClient.end();
  }
})().catch((err) => {
  console.error('Failed to create database/tables:', err.message || err);
  process.exit(1);
});
