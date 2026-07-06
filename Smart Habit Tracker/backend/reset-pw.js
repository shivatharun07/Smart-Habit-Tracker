const pool = require('./db');
const bcrypt = require('bcrypt');

async function resetPassword() {
  const newPassword = 'shiva123';
  const hash = await bcrypt.hash(newPassword, 10);
  await pool.query('UPDATE users SET password_hash = $1 WHERE username = $2', [hash, 'shiva']);
  console.log('Password reset successfully!');
  console.log('Username: shiva');
  console.log('Password: shiva123');
  process.exit(0);
}

resetPassword().catch(e => { console.error(e); process.exit(1); });
