// little helper hides every screen then shows just the one we want
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(function(screen) {
        screen.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

// google button clicked go to home
document.getElementById("login_button").addEventListener("click", function() {
    showScreen("home_screen");
});

// normal sign in button same thing go to home
document.getElementById("signin_button").addEventListener("click", function() {
    showScreen("home_screen");
});

// sign up link clicked show the sign up screen instead
document.getElementById("signup_link").addEventListener("click", function(event) {
    event.preventDefault();
    showScreen("signup_screen");
});

// back to login link on the sign up page
document.getElementById("login_link").addEventListener("click", function(event) {
    event.preventDefault();
    showScreen("login_screen");
});

// you finished signing up straight to home
document.getElementById("signup_button").addEventListener("click", function() {
    showScreen("home_screen");
});

// cant decide button just picks a random one for you for now
document.getElementById("cant_decide_button").addEventListener("click", function() {
    var restaurants = ["Restaurant 1", "Restaurant 2", "Restaurant 3"];
    var pick = restaurants[Math.floor(Math.random() * restaurants.length)];
    document.getElementById("pick_result").textContent = "How about " + pick + "?";
});

// the slideshow this is the fun part
var slides = document.querySelectorAll(".slide");
var currentSlide = 0;

// every 5 seconds hide the one showing and fade in the next one
setInterval(function() {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}, 5000);

//loads the restaurants from the server and build the card
async function loadRest() {
    const response = await fetch('/api/restaurants');
    const restaurants = await response.json();
    const cardBox = document.querySelector('.cards');
    cardBox.innerHTML = '';
    restaurants.forEach(function(restaurant) {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = '<h3>' + restaurant.name + '</h3><p>Cuisine: ' + restaurant.cuisine + '</p><p>Distance: ' + restaurant.distance_miles + ' miles</p><button class="reserve_btn">RESERVE</button><button class="call_btn">CALL</button>';
        cardBox.appendChild(card);
    });
    
}

    //runs when page loads
    loadRest();

