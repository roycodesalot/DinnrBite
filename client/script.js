// little helper hides every screen then shows just the one we want
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(function(screen) {
        screen.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

// old google button back, this opens the real google sign in popup
document.getElementById("login_button").addEventListener("click", function() {
    google.accounts.id.prompt();
});

// this runs after google signs you in
function handleGoogleSignIn(response) {
    const token = response.credential;
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    const firstName = payload.given_name;
    localStorage.setItem("dinnrbite_user", firstName);
    document.getElementById("user_name").textContent = firstName;
    showScreen("home_screen");
}

// normal sign in button check empty first
document.getElementById("signin_button").addEventListener("click", function() {
    const email = document.getElementById("login_email").value;
    const password = document.getElementById("login_password").value;
    const error = document.getElementById("login_error");
    if (!email || !password) {
        error.textContent = "Please provide an email and a password";
        return;
    }
    error.textContent = "";
    const name = email.split("@")[0];
    localStorage.setItem("dinnrbite_user", name);
    document.getElementById("user_name").textContent = name;
    showScreen("home_screen");
});

// eye button shows or hides the password
document.getElementById("toggle_password").addEventListener("click", function() {
    const passwordInput = document.getElementById("login_password");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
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

// you finished signing up save the first name and go to home
document.getElementById("signup_button").addEventListener("click", function() {
    const firstName = document.getElementById("signup_first_name").value;
    localStorage.setItem("dinnrbite_user", firstName);
    document.getElementById("user_name").textContent = firstName;
    showScreen("home_screen");
});

// logout button clear the saved user and go back to login
document.getElementById("logout_button").addEventListener("click", function() {
    localStorage.removeItem("dinnrbite_user");
    showScreen("login_screen");
});

// cant decide button asks themealdb for a random meal
document.getElementById("cant_decide_button").addEventListener("click", async function() {
    const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
    const data = await response.json();
    const meal = data.meals[0];
    document.getElementById("pick_result").textContent = "How about " + meal.strMeal + "?";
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

// loads the restaurants from the server and builds the cards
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

// this filters the cards as you type in the search boxes
function filterCards() {
    const searchText = document.getElementById("search").value.toLowerCase();
    const foodText = document.getElementById("food_type").value.toLowerCase();
    const locationText = document.getElementById("location").value.toLowerCase();
    const cards = document.querySelectorAll(".card");
    cards.forEach(function(card) {
        const cardText = card.textContent.toLowerCase();
        const matchesSearch = cardText.includes(searchText);
        const matchesFood = cardText.includes(foodText);
        const matchesLocation = cardText.includes(locationText);
        if (matchesSearch && matchesFood && matchesLocation) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// this runs the filter every time you type in any of the three boxes
document.getElementById("search").addEventListener("input", filterCards);
document.getElementById("food_type").addEventListener("input", filterCards);
document.getElementById("location").addEventListener("input", filterCards);

// this makes reserve and call work on any card, even the ones loaded from the database
document.querySelector(".cards").addEventListener("click", function(event) {
    if (event.target.classList.contains("reserve_btn")) {
        event.target.textContent = "Reserved!";
        event.target.disabled = true;
    }
    if (event.target.classList.contains("call_btn")) {
        event.target.textContent = "Calling...";
    }
});

// forgot password link this shows a reset message for now
document.getElementById("forgot_link").addEventListener("click", function(event) {
    event.preventDefault();
    const email = document.getElementById("login_email").value;
    const error = document.getElementById("login_error");
    if (!email) {
        error.textContent = "Please provide an email first";
        return;
    }
    error.textContent = "Reset link sent to " + email;
});

// runs when page loads
loadRest();