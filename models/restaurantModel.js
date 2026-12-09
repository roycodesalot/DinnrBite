//pull db to pool
const pool = require('../db');


//getting all restuarants
async function getAllRes() {
    const results = await pool.query ('SELECT * FROM restaurants ORDER BY id');
    return results.rows;
    
}

//gets one resurant by it id
async function getOneRes(id) {
    const results = await pool.query('SELECT *  FROM restaurnts WHERE id = $1', [id]);
    return results.row[0];
    
}

//adds a new restaurant
async function createRes(name, cuisine, distance_miles) {
    const result = await pool.query(
        'INSERT INTO restaurants (name, cuisine, distance_miles) VALUES ($1, $2, $3) RETURNING *',
        [name, cuisine, distance_miles]
    );
    return result.row[0];
}

//updating restautanst by it id
async function  updateRes(id, name, cuisine, distance_miles) {
    const result = await pool.query (
        'UPDATE restaurants SET name = $1, cuisine, = $2, distance_miles = $3 WHERE id = $4 RETURNING *',
        [name, cuisine, distance_miles, id]

);
return result.rows[0];
}

//deleting resrants
async function removeRes(id) {
    const result = await pool.query('DELETE FROM restaurants WHERE id = $1 RETURNING *', [id]);
    return result.row[0];
    
}

//sharing all five functions with other files
module.exports = { getAllRes, getOneRes, createRes, updateRes, removeRes};