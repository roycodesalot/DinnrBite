# DinnrBite - CSC 372 Term Project Final

DinnrBite is a full-stack web application for couples. It helps two people pick a place to eat in Greensboro, NC without arguing about it.

Live web application: https://dinnrbite.onrender.com
GitHub: https://github.com/roycodesalot/DinnrBite
Author: Roy Aguilar

## Why I built it

Me and my girlfriend could never decide where to eat so I built DinnrBite. You sign in or log in with google, search by cuisine and location, and filter by rating or stuff like family friendly and wifi. If you still can't decide you just click Try this and it picks a place for you. You can save spots to your favorites, check the location, call them, or pull up more info about it.

## What I used

Backend: Node.js and Express
Frontend: vanilla HTML, CSS, and JavaScript
Database: PostgreSQL on Neon
Deployment: Render
External APIs: Photon and Google Identity Services

## Backend

I used routes, controllers, and models so my code stays organized.

- routes/restaurantRoutes.js
- controllers/restaurantController.js
- models/restaurantModel.js
- server.js

My server uses express.json() and express.static() for the client. I use status codes 200, 201, 400, 404, and 500 when something goes wrong.

## API routes

- GET /api/restaurants - get all restaurants
- GET /api/restaurants/:id - get one restaurant
- POST /api/restaurants - create a restaurant
- PUT /api/restaurants/:id - update a restaurant
- DELETE /api/restaurants/:id - delete a restaurant

I tested all of them live with curl. POST made a test restaurant, PUT updated it, DELETE removed it, and GET showed only the real ones again.

## Frontend

My frontend is client/index.html, client/style.css, and client/script.js. I used vanilla JavaScript and fetch, no framework.

It is responsive. On desktop the cards are 4 across. On tablet they are 2 across. On phone they are 1 across. I used nav, header, and footer in my HTML.

Login, sign up, and home are separate screens. Login and sign up are split screen, image on the left, form on the right.

## Database

My database is PostgreSQL on Neon. My table is called restaurants.

It has id, name, cuisine, distance_miles, has_reservations, rating, address, lat, lng, phone, website, about, family_friendly, wifi, wireless_pay, open_now, and image.

I have 16 real Greensboro restaurants in there now. They load from Neon with fetch, they are not just hard coded in the frontend anymore. I have a local copy in the script just in case Neon is slow in class.

## External APIs

I use two live external APIs.

Photon for address autocomplete on sign up. It only shows US addresses, and it shows the house number, street, city, state, and zip.

Google Identity Services for real Google sign in. I made an OAuth client, I put localhost:3000 and dinnrbite.onrender.com in the origins, and I use my Client ID in the page.


## Authentication

I have basic login and logout with localStorage. Sign up checks username, first name, last name, email, password, gender, phone, birthday, and location.

First and last name have to be letters only. Email has to have an @. Birthday has to be 18 or older. Username has to be at least 3 letters, and roy, admin, user, and test are taken in my demo list. When a field is right it turns green with a check. When it is wrong it turns red with an X.

Google sign in is real. It gets your first name and takes you home. Logout clears your saved user and takes you back to login.

Forgot password is just a demo message for now

## How to run it

1. Clone it:
```bash
git clone https://github.com/roycodesalot/DinnrBite.git
```

2. Install it:
```bash
npm install
```

3. Make a .env file in the root with your Neon connection string:
```env
DATABASE_URL=your_neon_connection_string
```

4. Make the restaurants table in Neon. Then add the 16 restaurants. I used ALTER TABLE to add rating, address, lat, lng, phone, website, about, family_friendly, wifi, wireless_pay, open_now, and image after my first 3 seed rows.

5. Start it:
```bash
node server.js
```

6. Open http://localhost:3000

## What it does

- Login and sign up with validation and Google sign in
- Search by name, cuisine, and location
- Filter by rating, family friendly, wifi, wireless pay, and reservations only
- 16 real Greensboro restaurants with photos, ratings, addresses, phone numbers, and websites
- 8 restaurants per page, with Back and Next
- Can't decide? Try this picks a random restaurant and a real meal from that place, right away. You can Favorite it, Skip it, see Info, or Close it
- Favorites view, with Can't decide hidden there
- On every card you can Reserve, Call, Location, and Info. Reserve only shows if they really take reservations
- Location opens the place on Google Maps, just the location, not a drive route
- Settings lets you change your name, username, email, and profile picture
- Glass cards that tilt when you move your mouse on them
- Footer with Info, About, and Contact

## Design choices

backend in routes, controllers, and models because it is easier to explain and test.

Neon because it is free and it is real PostgreSQL in the cloud.

used vanilla JavaScript because I wanted to learn how fetch works without a framework hiding it

I used CSS color names only, no hex codes, because that was my choice for the style

I used 16 real Greensboro restaurants because a demo with Restaurant 1, Restaurant 2, and Restaurant 3 does not look real

I used a local meal list for Cant Decide? because it is instant and it picks a meal from the actual restaurant you got, not a random meal from somewhere else

## Challenges

My live API gave a 500 error. The logs said it was trying localhost Postgres. My db.js had ConnectionString with a capital C, but pg wants connectionString lowercase. I fixed that.

It still failed after that. I had not added DATABASE_URL to Render. I added it under Environment, redeployed, and it worked.

Google sign in worked, but then it would not go home. My callback was reading the token wrong. I fixed the base64 part and it worked.

Address autocomplete broke too. Nominatim was blocking it. I switched to Photon and it worked.

My pick card would not show up at first. It was hidden behind the glass card style. I made it a simple card with the image on top and the text below, and it showed up.

My Location button opened a drive route to the wrong place, OpConnect. I changed it to open a Google Maps search for the restaurant name and address, so it just shows the place.

I ran my seed SQL twice and got 30 rows. I deleted the duplicates by name and kept the first copy of each one

## What I learned

learned how to build a full-stack web application from zero, with Express, PostgreSQL, and Render

read Render logs to fix a live 500 error.

learned how Google OAuth works with a Client ID and a callback.

how to do form validation in JavaScript with green and red borders.

how to connect my frontend to my backend with fetch and REST routes, and how to load my cards from Neon instead of hard coding them.

## Future work

- Use Google Places API so I can load every restaurant, not just 16
- Add a users table in Neon so username checks are real, not a demo list
- Send a real forgot password email
- Save favorites in PostgreSQL so they stay after you reload
- Connect real reservations, maybe with OpenTable

## CRUD TESTING

  ## READ - GET 
- https://dinnrbite.onrender.com/api/restaurants

  ## CREATE - POST
  curl -X POST https://dinnrbite.onrender.com/api/restaurants -H "Content-Type: application/json" -d '{"name":"Test Place","cuisine":"American","distance_miles":4}'

  ## UPDATE - PUT

  curl -X PUT https://dinnrbite.onrender.com/api/restaurants/17 -H "Content-Type: application/json" -d '{"name":"Test Place Updated","cuisine":"American","distance_miles":5}'

  ## DELETE - DELETE
  curl -X DELETE https://dinnrbite.onrender.com/api/restaurants/17
