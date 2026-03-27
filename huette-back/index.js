require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/activities_db',
});

// Initialize Database Table
const initDB = async () => {
    const createTableQuery = `
    CREATE TABLE IF NOT EXISTS entries (
      id SERIAL PRIMARY KEY,
      date VARCHAR(10) NOT NULL,
      duration VARCHAR(5) NOT NULL,
      description TEXT,
      helper TEXT[] DEFAULT '{}'
    );
  `;
    try {
        await pool.query(createTableQuery);
        console.log('✅ Database table "entries" is ready.');
    } catch (err) {
        console.error('❌ Error creating table:', err);
    }
};
initDB();

// --- API ROUTES ---

// 1. GET: Fetch all activities
app.get('/api/v1/entries', async (req, res) => {
  try {
    // We convert the string 'date' to a real date type to ensure 
    // "01.12.2023" comes after "02.01.2023" correctly.
    const query = `
      SELECT * FROM entries 
      ORDER BY to_date(date, 'DD.MM.YYYY') DESC, id DESC
    `;
    
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error fetching activities' });
  }
});

// 2. POST: Create a new activity
app.post('/api/v1/entries', async (req, res) => {
    try {
        const { date, duration, description, helper } = req.body;

        const newEntry = await pool.query(
            'INSERT INTO entries (date, duration, description, helper) VALUES ($1, $2, $3, $4) RETURNING *',
            [date, duration, description, helper]
        );

        res.status(201).json(newEntry.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error creating activity' });
    }
});

// 3. PUT: Update an existing activity
app.put('/api/v1/entries/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { date, duration, description, helper } = req.body;

        const updateEntry = await pool.query(
            'UPDATE entries SET date = $1, duration = $2, description = $3, helper = $4 WHERE id = $5 RETURNING *',
            [date, duration, description, helper, id]
        );

        if (updateEntry.rows.length === 0) {
            return res.status(404).json({ error: 'Activity not found' });
        }

        res.json(updateEntry.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error updating activity' });
    }
});

// 4. DELETE: Remove an activity
app.delete('/api/v1/entries/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const deleteEntry = await pool.query(
            'DELETE FROM entries WHERE id = $1 RETURNING *',
            [id]
        );

        if (deleteEntry.rows.length === 0) {
            return res.status(404).json({ error: 'Activity not found' });
        }

        res.json({ message: 'Activity deleted successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error deleting activity' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});