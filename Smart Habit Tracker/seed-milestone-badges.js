const pool = require('./backend/db');

async function seedMilestoneBadges() {
  const badges = [
    { id: 6, name: 'Triple Threat', description: 'Maintained a 3-day streak on any habit.', icon_url: 'FiZap' },
    { id: 7, name: 'Seven-Fold', description: 'Maintained a 7-day streak on any habit.', icon_url: 'FiActivity' },
    { id: 8, name: 'Unstoppable', description: 'Maintained a 30-day streak on any habit.', icon_url: 'FiShield' }
  ];

  try {
    for (const badge of badges) {
      await pool.query(
        'INSERT INTO badges (id, name, description, icon_url) VALUES ($1, $2, $3, $4) ON CONFLICT (id) DO NOTHING',
        [badge.id, badge.name, badge.description, badge.icon_url]
      );
    }
    console.log('Milestone badges seeded successfully.');
  } catch (err) {
    console.error('Error seeding badges:', err);
  } finally {
    process.exit();
  }
}

seedMilestoneBadges();
