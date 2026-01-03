const fs = require('fs');
const path = require('path');
const pool = require('../config/db');

async function runMigrations() {
  const migrationsPath = path.join(__dirname, 'migrations');

  if (!fs.existsSync(migrationsPath)) {
    throw new Error(`Migrations folder not found at ${migrationsPath}`);
  }

  const files = fs
    .readdirSync(migrationsPath)
    .filter(f => f.endsWith('.sql'))
    .sort();

  for (const file of files) {
    console.log(`Running migration: ${file}`);
    const sql = fs.readFileSync(
      path.join(migrationsPath, file),
      'utf8'
    );
    await pool.query(sql);
  }

  console.log('✅ All migrations completed');
}

module.exports = runMigrations;
