//puls in express
const express = require('express');

//loads secrets into env file
require ('dotenv').config();

//resrtn routes
const restaurantRoutes = require('./routes/restaurantRoutes');

//make sthe app
const app = express();

//lets server reads json from request
app.use(express.json());
//serve the files in client fodler
app.use(express.static('client'));

//plug the restautant route int uderde api 

app.use('/api/restaurants', restaurantRoutes);

//this picks the port from thr render 
const PORT = process.env.PORT || 3000;

//starting the server
app.listen(PORT, () => {
  console.log(`Server is running on http:/localhost:${PORT}`);
});
