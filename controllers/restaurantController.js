//pulls in models 
const model = require ('../models/restaurantModel');

//gets all rest and send tem back
async function getAllRestaurants(req, res) {
    try{
        const data = await model.getAllRes();
        res.status(200).json(data);
    } catch (err) {
        console.error(err)
        res.status(500).json({error: 'server error'});
    }
    
}

//gets one rest by it id
async function getOneRestaurant(req, res) {
    try{
        const data = await model.getOneRes(req.params.id);
        if (!data){
            return res.stautus (404).json ({error: 'not found' });
        }
        res.status(200).json(data);
    } catch (err){
        res.status(500).json({error: "server error"});

    }
    
}

async function createRestaurant(req, res) {
    try{
        const { name, cusuine, distance_miles } = req.body;
        if(!name) {
            return res.status (404).json ({error: 'name is required' });
        }
        const data = await model.create(name, cusuine, distance_miles);
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({error: 'Server error'});

    }
    
}

//updates res by its id

async function updateRestaurant(req, res) {
    try {
        const {name, cusuine, distance_miles} = req.body;
        const data = await model.updateRes(req.params.id, name, cusuine, distance_miles);
        if (!data){
            return res.status(404).son ({error: 'not found'});
            
        }
        res.status(200).json(data);
    }  catch (err) {
        res.status(500).json ({error: 'server error'});
    }
    

}

//delets rest by it id
async function deleteResuarant(req, res) {
    try {
        const data = await model.removeRes(req.params.id);
        if(!data){
            return res.status(404).json({error: 'not found'});

        }
        res.status(200).json(data);

    } catch (err){
        res.status(500).json ({error: "server error"});


    }
    
}

//shares all five functions
module.exports = {getAllRestaurants, getOneRestaurant, createRestaurant, updateRestaurant, deleteResuarant};