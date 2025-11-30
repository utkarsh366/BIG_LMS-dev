const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    // If DATABASE_URL is not set, fallback to individual credentials
    ...(process.env.DATABASE_URL ? {} : {
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        database: process.env.DB_NAME,
    }),
    ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false // Enable SSL for production
});

module.exports = {
    query: (text, params) => pool.query(text, params),
};
