# DinnrBite - CSC 372 Term Project Final

DinnrBite is a full-stack restaurant picker for couples. It helps two people pick a place to eat in Greensboro, NC without arguing about it.

* **Live App:** https://dinnrbite.onrender.com
* **GitHub:** https://github.com/roycodesalot/DinnrBite
* **Author:** Roy Ramaces Aguilar
* **Course:** CSC 372
* **Presentation:** Thursday, Dec 10, 2026 at 3:30 PM in Petty 227

---

## Project Purpose and Users

Couples waste time deciding where to eat. DinnrBite fixes that. A couple logs in, searches by cuisine and location, filters by rating, family-friendly, Wi-Fi, wireless pay, and reservations, or clicks **Try this** when they can't decide. They can favorite a place, get directions to the exact spot, call the restaurant, or see info about it.

---

## Rubric Checklist

### Backend - Node.js and Express
* Backend is built with Node.js and Express.
* Architecture follows the **Routes / Controllers / Models** pattern:
  * Routes: `routes/restaurantRoutes.js`
  * Controllers: `controllers/restaurantController.js`
  * Models: `models/restaurantModel.js`
* Server is configured in `server.js` with `express.json()` and `express.static()` for the client.
* Error handling uses standard HTTP status codes (`200`, `201`, `400`, `404`, and `500`).

### API Routes - GET, POST, PUT, DELETE
* `GET /api/restaurants` – Get all restaurants
* `GET /api/restaurants/:id` – Get one restaurant
* `POST /api/restaurants` – Create a new restaurant
* `PUT /api/restaurants/:id` – Update a restaurant
* `DELETE /api/restaurants/:id` – Delete a restaurant
* *Tested live with `curl`: `POST` created ID 7 ("Test Place"), `PUT` updated it to "Test Place Updated", and `DELETE` removed ID 7.*

### Frontend - Vanilla JavaScript Static Pages + Fetch
* Frontend is built with vanilla HTML, CSS, and JavaScript (`client/index.html`, `client/style.css`, and `client/script.js`).
* Responsive design featuring a 4-column grid on desktop and a 1-column layout on mobile.
* Semantic HTML layout with `<nav>`, `<header>`, `<footer>`, and `<button>` elements.
* Search, filters, and pagination are handled dynamically on the frontend.
* Login, Sign Up, and Home are structured as separate screens.

### Database - PostgreSQL with Full CRUD
* Database is hosted on PostgreSQL via Neon.
* Table `restaurants` includes `id`, `name`, `cuisine`, `distance_miles`, and `has_reservations`.
* Full CRUD operations (Create, Read, Update, Delete) were tested live.
* Seed data includes:
  * Restaurant 1 (Italian, 2 miles)
  * Restaurant 2 (Mexican, 3 miles)
  * Restaurant 3 (Sushi, 5 miles)

### External APIs
* **Photon OpenStreetMap:** US-only address autocomplete on Sign Up (`https://photon.komoot.io/api/`).
* **Google Identity Services:** Real Google Sign-In (`https://accounts.google.com/gsi/client`).
* **TheMealDB / Local Meal List:** TheMealDB was initially used for random meals in "Can't decide"; **Try this** now uses a local meal list per restaurant so results load instantly.

### Authentication - Login and Logout
* Basic login and logout persisted via `localStorage`.
* Sign-up form includes validation for username, first name, last name, email, password, gender, phone, birthday, and location.
* Real Google Sign-In integrated using Google Identity Services and an OAuth Client ID.
* Logout clears the saved user session and returns to the login screen.

### Deployment
* Deployed on Render.
* **Live URL:** https://dinnrbite.onrender.com
* **Live API:** https://dinnrbite.onrender.com/api/restaurants

---

## How to Run It

1. Clone the repository:
   ```bash
   git clone https://github.com
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with your Neon connection string:
   ```env
   DATABASE_URL=your_neon_connection_string
   ```
4. Create and seed the `restaurants` table in Neon with this SQL:
   ```sql
   CREATE TABLE restaurants (
     id SERIAL PRIMARY KEY,
     name VARCHAR(100) NOT NULL,
     cuisine VARCHAR(50) NOT NULL,
     distance_miles INT NOT NULL,
     has_reservations BOOLEAN DEFAULT TRUE
   );

   INSERT INTO restaurants (name, cuisine, distance_miles) VALUES
   ('Restaurant 1', 'Italian', 2),
   ('Restaurant 2', 'Mexican', 3),
   ('Restaurant 3', 'Sushi', 5);
   ```
5. Start the server:
   ```bash
   node server.js
   ```
6. Open `http://localhost:3000` in your browser.

---

## What It Does

* Login and Sign Up with form validation and Google Sign-In.
* Split-screen Sign Up layout (matching Login) with a slideshow on the left and the form on the right.
* Search by restaurant name, cuisine, and location.
* Filter by rating (`4.5+`, `4.0+`), family-friendly, Wi-Fi, wireless pay, and reservations only.
* Browse 16 real Greensboro restaurants complete with photos, ratings, addresses, phone numbers, and websites.
* Pagination with Back and Next controls (8 restaurants per page).
* **Can't decide? Try this:** Immediately picks a random restaurant and a real meal from that spot with options to Favorite, Skip, view Info, or Close.
* Dedicated **Favorites** view (with the "Can't decide" prompt hidden).
* Quick actions on every card: Reserve, Call, Directions, and Info.
* Directions use exact latitude and longitude coordinates so Google Maps routes accurately.
* Account settings and profile picture updates.
* Interactive glass cards that track mouse movement and slide up on hover.
* Footer with Info, About, and Contact links.

---

## Design Choices

* **Routes / Controllers / Models Architecture:** Keeps the Node.js and Express backend organized, modular, and easy to test.
* **PostgreSQL on Neon:** Provides reliable cloud-hosted relational storage with full CRUD support.
* **Vanilla HTML, CSS, and JavaScript:** Keeps the frontend lightweight without framework overhead, making every file straightforward to explain.
* **Named CSS Colors Only:** Used standard CSS color names throughout the stylesheet instead of hex codes.
* **Split-Screen Auth:** Paired a background slideshow with a clean white form container for Login and Sign Up.
* **16 Real Greensboro Restaurants:** Populated the home view with real local spots to make the demo authentic.
* **Local Meal List:** Replaced external API calls in **Try this** with a local list of dishes per restaurant for zero-latency recommendations.

---

## Challenges & Solutions

* **Live API 500 Error (`ConnectionString` casing):** `db.js` originally used capital `ConnectionString`, whereas `pg` requires lowercase `connectionString`. Fixing the casing resolved the error.
* **Missing Render Environment Variable:** The live API continued failing until `DATABASE_URL` was added to Render's environment settings.
* **Google Sign-In Prompt Limitation:** The one-tap prompt only fired once per session, so it was replaced with `renderButton` layered behind a custom navy button.
* **Address Autocomplete:** Nominatim proved unreliable for autocomplete, so the sign-up form was switched to the Photon OpenStreetMap API.
* **Hidden Pick Card:** The "Try this" recommendation card initially failed to appear because `.glass-body` was `position: absolute` and hidden; restructuring it with the image on top and body below fixed visibility.
* **Inaccurate Map Directions:** Searching by restaurant name sent Google Maps to similarly named places in other cities; switching to exact latitude and longitude coordinates fixed routing.
* **Duplicate Seed Rows:** Running the seed SQL twice created 6 rows; duplicates were cleaned up with `DELETE FROM restaurants WHERE id > 3;`.

---

## Learning Outcomes

* Learned how to build and deploy a full-stack application from scratch using Express, PostgreSQL, and Render.
* Learned how to diagnose and fix live `500` server errors using Render deployment logs.
* Learned how Google OAuth works using a Client ID and credential callback.
* Learned how to implement client-side form validation in JavaScript with visual green and red border feedback.
* Learned how to decouple frontend and backend layers and connect them via `fetch` and RESTful API routes.

---

## Future Work

* Integrate the Google Places API to load dynamic restaurants instead of 16 hardcoded entries.
* Add a `users` table in Neon so username availability checks run against a real database instead of a demo list.
* Implement real email delivery for the "Forgot password" flow.
* Connect real table booking via OpenTable.
* Persist user favorites in PostgreSQL so saved restaurants remain after page reloads.
