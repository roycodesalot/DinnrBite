# Roy Aguilar
# DinnrBite

DinnrBite is a full stack restaurant picker for couples. It helps two people pick a place to eat in Greensboro NC without arguing about it.

Live app: https://dinnrbite.onrender.com
GitHub: https://github.com/roycodesalot/DinnrBite

## what it does

- login and sign up with validation and google sign in
- sign up is split half and half like login with a slideshow on the left and the form on the right
- search by name cuisine and location with a search button
- filter by rating family friendly wifi wireless pay and reservations only
- 16 real greensboro restaurants with photos ratings addresses phone numbers and websites
- back and next pages with 8 restaurants per page
- cant decide try this picks a real restaurant and a real meal from that place right away with favorite skip info and close
- favorites view with a favorites heading and no cant decide
- reserve call directions and info on every card
- directions use exact latitude and longitude so google maps goes to the right place
- favorites settings and profile picture change
- glass cards that track your mouse and slide up on hover
- footer with info about and contact

## how to run it

1. clone the repo
2. run npm install
3. make a .env file in the root with DATABASE_URL=your neon connection string
4. make the restaurants table in neon with this sql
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