//pulls express to make routes
const express = require('express');

//smaller router to holde out routes
const router = express.Router();

//pulls in t controler
const controller = require('../controllers/restaurantController');

//get all rest
router.get('/', controller.getAllRestaurants);

//get one rest byt it id
router.get('/:id', controller.getOneRestaurant);

//add new rest
router.post('/', controller.createRestaurant);

router.put('/:id', controller.updateRestaurant);

//delete res
router.delete('/:id', controller.deleteResuarant);

//share all

module.exports = router;