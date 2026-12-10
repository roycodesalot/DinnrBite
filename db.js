//pulls in the pool toole from pg
const { Pool } = require('pg');

//loads the sercets from the env file
require('dotenv').config();

//pool talking to neon
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false}
});

//other files using pool
module.exports = pool;