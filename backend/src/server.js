const app = require('./app');
const pool = require('./config/db');
const runMigrations = require('./database/runMigrations');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await pool.query('SELECT 1');
    await runMigrations();

    app.get('/api/health', async (req, res) => {
      res.status(200).json({
        status: 'ok',
        database: 'connected'
      });
    });

    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ Startup failed:', err);
    process.exit(1);
  }
}

startServer();
