// this pulls in the model we just made
const model = require('../models/restaurantModel');

// this gets all restaurants and sends them back
async function getAllRestaurants(req, res) {
    try {
        const data = await model.getAllRes();
        res.status(200).json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
}

// this gets one restaurant by its id
async function getOneRestaurant(req, res) {
    try {
        const data = await model.getOneRes(req.params.id);
        if (!data) {
            return res.status(404).json({ error: 'not found' });
        }
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: 'server error' });
    }
}

// this adds a new restaurant
async function createRestaurant(req, res) {
    try {
        const { name, cuisine, distance_miles } = req.body;
        if (!name) {
            return res.status(400).json({ error: 'name is required' });
        }
        const data = await model.create(name, cuisine, distance_miles);
        res.status(201).json(data);
    } catch (err) {
        res.status(500).json({ error: 'server error' });
    }
}

// this updates a restaurant by its id
async function updateRestaurant(req, res) {
    try {
        const { name, cuisine, distance_miles } = req.body;
        const data = await model.updateRes(req.params.id, name, cuisine, distance_miles);
        if (!data) {
            return res.status(404).json({ error: 'not found' });
        }
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: 'server error' });
    }
}

// this deletes a restaurant by its id
async function deleteResuarant(req, res) {
    try {
        const data = await model.removeRes(req.params.id);
        if (!data) {
            return res.status(404).json({ error: 'not found' });
        }
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: 'server error' });
    }
}

// this shares all five functions with other files
module.exports = { getAllRestaurants, getOneRestaurant, createRestaurant, updateRestaurant, deleteResuarant };