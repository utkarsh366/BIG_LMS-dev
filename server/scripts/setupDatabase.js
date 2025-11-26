const { Client } = require('pg');
require('dotenv').config();

const { DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME } = process.env;

const createDbClient = new Client({
    user: DB_USER,
    password: DB_PASSWORD,
    host: DB_HOST,
    port: DB_PORT,
    database: 'postgres', // Connect to default DB first
});

const createTables = async (dbName) => {
    const client = new Client({
        user: DB_USER,
        password: DB_PASSWORD,
        host: DB_HOST,
        port: DB_PORT,
        database: dbName,
    });

    try {
        await client.connect();
        console.log(`Connected to database: ${dbName}`);

        // Create Users Table
        await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) CHECK (role IN ('admin', 'user')) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log('Users table created/verified.');

        // Create Courses Table
        await client.query(`
      CREATE TABLE IF NOT EXISTS courses (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        description TEXT,
        scorm_path VARCHAR(255),
        created_by INTEGER REFERENCES users(id),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log('Courses table created/verified.');

        // Create Enrollments Table
        await client.query(`
      CREATE TABLE IF NOT EXISTS enrollments (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        course_id INTEGER REFERENCES courses(id),
        progress INTEGER DEFAULT 0,
        assigned_by INTEGER REFERENCES users(id),
        assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, course_id)
      );
    `);
        console.log('Enrollments table created/verified.');

    } catch (err) {
        console.error('Error creating tables:', err);
    } finally {
        await client.end();
    }
};

const setupDatabase = async () => {
    try {
        await createDbClient.connect();

        const res = await createDbClient.query(`SELECT 1 FROM pg_database WHERE datname = '${DB_NAME}'`);

        if (res.rowCount === 0) {
            console.log(`Database ${DB_NAME} does not exist. Creating...`);
            await createDbClient.query(`CREATE DATABASE "${DB_NAME}"`);
            console.log(`Database ${DB_NAME} created successfully.`);
        } else {
            console.log(`Database ${DB_NAME} already exists.`);
        }

        await createDbClient.end();

        // Now connect to the new DB and create tables
        await createTables(DB_NAME);

    } catch (err) {
        console.error('Error setting up database:', err);
        await createDbClient.end();
    }
};

setupDatabase();
