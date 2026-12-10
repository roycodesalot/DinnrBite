// this pulls in the pool from db.js
const pool = require('../db');

// this gets all restaurants
async function getAllRes() {
    const result = await pool.query('SELECT * FROM restaurants ORDER BY id');
    return result.rows;
}

// this gets one restaurant by its id
async function getOneRes(id) {
    const result = await pool.query('SELECT * FROM restaurants WHERE id = $1', [id]);
    return result.rows[0];
}

// this adds a new restaurant
async function create(name, cuisine, distance_miles) {
    const result = await pool.query(
        'INSERT INTO restaurants (name, cuisine, distance_miles) VALUES ($1, $2, $3) RETURNING *',
        [name, cuisine, distance_miles]
    );
    return result.rows[0];
}

// this updates a restaurant by its id
async function updateRes(id, name, cuisine, distance_miles) {
    const result = await pool.query(
        'UPDATE restaurants SET name = $1, cuisine = $2, distance_miles = $3 WHERE id = $4 RETURNING *',
        [name, cuisine, distance_miles, id]
    );
    return result.rows[0];
}

// this deletes a restaurant by its id
async function removeRes(id) {
    const result = await pool.query('DELETE FROM restaurants WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
}

// this shares all five functions with other files, using your names
module.exports = { getAllRes, getOneRes, create, updateRes, removeRes };