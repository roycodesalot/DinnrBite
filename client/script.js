// i hide every screen then show just the one i want
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(function(screen) {
        screen.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

// i run this after google signs me in
function handleGoogleSignIn(response) {
    const token = response.credential;
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    const firstName = payload.given_name;
    localStorage.setItem("dinnrbite_user", firstName);
    document.getElementById("user_name").textContent = firstName;
    showScreen("home_screen");
}

// i set up google and i draw the real google button behind my old button
window.onload = function() {
    google.accounts.id.initialize({
        client_id: "140277740954-euoqoqc09gjnh8f64roevf3rnv5m6lm6.apps.googleusercontent.com",
        callback: handleGoogleSignIn
    });
    google.accounts.id.renderButton(
        document.getElementById("google_button"),
        { theme: "outline", size: "large", width: 380 }
    );
    document.getElementById("google_button").style.display = "none";
};

// i click the hidden real google button when i click my old button
document.getElementById("login_button").addEventListener("click", function() {
    const realButton = document.querySelector("#google_button div[role=button]");
    if (realButton) {
        realButton.click();
    }
});

// i check empty first before i let you sign in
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

// i show or hide my password when i click the eye
document.getElementById("toggle_password").addEventListener("click", function() {
    const passwordInput = document.getElementById("login_password");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});

// i show a reset message when i click forgot password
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

// i show the sign up screen when i click sign up
document.getElementById("signup_link").addEventListener("click", function(event) {
    event.preventDefault();
    showScreen("signup_screen");
});

// i go back to login when i click log in on the sign up page
document.getElementById("login_link").addEventListener("click", function(event) {
    event.preventDefault();
    showScreen("login_screen");
});

// i check every box before i let you create an account
document.getElementById("signup_button").addEventListener("click", function() {
    const username = document.getElementById("signup_username").value;
    const firstName = document.getElementById("signup_first_name").value;
    const lastName = document.getElementById("signup_last_name").value;
    const email = document.getElementById("signup_email").value;
    const password = document.getElementById("signup_password").value;
    const phone = document.getElementById("signup_phone").value;
    const birthday = document.getElementById("signup_birthday").value;
    const location = document.getElementById("signup_location").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const error = document.getElementById("signup_error");
    const usernameBox = document.getElementById("username_box");
    const birthdayBox = document.getElementById("birthday_box");
    if (!username || !firstName || !lastName || !email || !password || !phone || !birthday || !location || !gender) {
        error.textContent = "Please fill in the box";
        return;
    }
    if (usernameBox.classList.contains("invalid") || birthdayBox.classList.contains("invalid") || document.getElementById("firstname_box").classList.contains("invalid") || document.getElementById("lastname_box").classList.contains("invalid") || document.getElementById("email_box").classList.contains("invalid")) {
        error.textContent = "Please fill in the box";
        return;
    }
    error.textContent = "";
    localStorage.setItem("dinnrbite_user", firstName);
    document.getElementById("user_name").textContent = firstName;
    showScreen("home_screen");
});

// i clear my saved user and go back to login when i log out
document.getElementById("logout_button").addEventListener("click", function() {
    localStorage.removeItem("dinnrbite_user");
    showScreen("login_screen");
});

// i ask themealdb for a random meal when i cant decide
document.getElementById("cant_decide_button").addEventListener("click", async function() {
    const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
    const data = await response.json();
    const meal = data.meals[0];
    document.getElementById("pick_result").textContent = "How about " + meal.strMeal + "?";
});

// i run the slideshow this is the fun part
var slides = document.querySelectorAll(".slide");
var currentSlide = 0;

// i hide the one showing and fade in the next one every 5 seconds
setInterval(function() {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}, 5000);

// i load the restaurants from my server and build the cards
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

// i filter the cards as i type in the search boxes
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

// i run the filter every time i type in any of the three boxes
document.getElementById("search").addEventListener("input", filterCards);
document.getElementById("food_type").addEventListener("input", filterCards);
document.getElementById("location").addEventListener("input", filterCards);

// i make reserve and call work on any card even the ones loaded from my database
document.querySelector(".cards").addEventListener("click", function(event) {
    if (event.target.classList.contains("reserve_btn")) {
        event.target.textContent = "Reserved!";
        event.target.disabled = true;
    }
    if (event.target.classList.contains("call_btn")) {
        event.target.textContent = "Calling...";
    }
});

// i check if my username is taken as i type it
const takenUsernames = ["admin", "roy", "user", "test"];
document.getElementById("signup_username").addEventListener("input", function() {
    const username = this.value.toLowerCase();
    const box = document.getElementById("username_box");
    const check = document.getElementById("username_check");
    const status = document.getElementById("username_status");
    if (username === "") {
        box.classList.remove("valid", "invalid");
        check.textContent = "";
        status.textContent = "";
        return;
    }
    if (username.length < 3) {
        box.classList.remove("valid", "invalid");
        check.textContent = "";
        status.textContent = "Username must be at least 3 characters";
        return;
    }
    if (takenUsernames.includes(username)) {
        box.classList.remove("valid");
        box.classList.add("invalid");
        check.textContent = "✗";
        status.textContent = "Username already exists";
        return;
    }
    box.classList.remove("invalid");
    box.classList.add("valid");
    check.textContent = "✓";
    status.textContent = "";
});

// i check if my first name is letters only
document.getElementById("signup_first_name").addEventListener("input", function() {
    const name = this.value;
    const box = document.getElementById("firstname_box");
    const check = document.getElementById("firstname_check");
    const status = document.getElementById("firstname_status");
    if (name === "") {
        box.classList.remove("valid", "invalid");
        check.textContent = "";
        status.textContent = "";
        return;
    }
    const lettersOnly = /^[A-Za-z]+$/;
    if (lettersOnly.test(name)) {
        box.classList.remove("invalid");
        box.classList.add("valid");
        check.textContent = "✓";
        status.textContent = "";
        return;
    }
    box.classList.remove("valid");
    box.classList.add("invalid");
    check.textContent = "✗";
    status.textContent = "First name must be letters only";
});

// i check if my last name is letters only
document.getElementById("signup_last_name").addEventListener("input", function() {
    const name = this.value;
    const box = document.getElementById("lastname_box");
    const check = document.getElementById("lastname_check");
    const status = document.getElementById("lastname_status");
    if (name === "") {
        box.classList.remove("valid", "invalid");
        check.textContent = "";
        status.textContent = "";
        return;
    }
    const lettersOnly = /^[A-Za-z]+$/;
    if (lettersOnly.test(name)) {
        box.classList.remove("invalid");
        box.classList.add("valid");
        check.textContent = "✓";
        status.textContent = "";
        return;
    }
    box.classList.remove("valid");
    box.classList.add("invalid");
    check.textContent = "✗";
    status.textContent = "Last name must be letters only";
});

// i check if my email has an @ in it
document.getElementById("signup_email").addEventListener("input", function() {
    const email = this.value;
    const box = document.getElementById("email_box");
    const check = document.getElementById("email_check");
    const status = document.getElementById("email_status");
    if (email === "") {
        box.classList.remove("valid", "invalid");
        check.textContent = "";
        status.textContent = "";
        return;
    }
    if (email.includes("@")) {
        box.classList.remove("invalid");
        box.classList.add("valid");
        check.textContent = "✓";
        status.textContent = "";
        return;
    }
    box.classList.remove("valid");
    box.classList.add("invalid");
    check.textContent = "✗";
    status.textContent = "Email must have an @";
});

// i check if my birthday makes me 18 or older
document.getElementById("signup_birthday").addEventListener("change", function() {
    const box = document.getElementById("birthday_box");
    const check = document.getElementById("birthday_check");
    const status = document.getElementById("birthday_status");
    if (!this.value) {
        box.classList.remove("valid", "invalid");
        check.textContent = "";
        status.textContent = "";
        return;
    }
    const birthday = new Date(this.value);
    const today = new Date();
    let age = today.getFullYear() - birthday.getFullYear();
    const monthDiff = today.getMonth() - birthday.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthday.getDate())) {
        age--;
    }
    if (age >= 18) {
        box.classList.remove("invalid");
        box.classList.add("valid");
        check.textContent = "✓";
        status.textContent = "";
        return;
    }
    box.classList.remove("valid");
    box.classList.add("invalid");
    check.textContent = "✗";
    status.textContent = "You must be at least 18 years old";
});

// i show or hide my sign up password when i click the eye
document.getElementById("toggle_signup_password").addEventListener("click", function() {
    const passwordInput = document.getElementById("signup_password");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});

// i find my address as i type it using photon in the us only
document.getElementById("signup_location").addEventListener("input", async function() {
    const query = this.value;
    const list = document.getElementById("address_suggestions");
    if (query.length < 3) {
        list.innerHTML = "";
        return;
    }
    try {
        const response = await fetch("https://photon.komoot.io/api/?q=" + encodeURIComponent(query) + "&limit=5&lang=en");
        const data = await response.json();
        list.innerHTML = "";
        const usResults = data.features.filter(function(place) {
            return place.properties.countrycode === "US";
        });
        usResults.forEach(function(place) {
            const props = place.properties;
            const street = [props.housenumber, props.street].filter(Boolean).join(" ");
            const label = [street, props.city, props.state, props.postcode, props.country].filter(Boolean).join(", ");
            const item = document.createElement("div");
            item.textContent = label;
            item.addEventListener("click", function() {
                document.getElementById("signup_location").value = label;
                list.innerHTML = "";
            });
            list.appendChild(item);
        });
        if (usResults.length === 0) {
            list.innerHTML = "<div>No US address found</div>";
        }
    } catch (err) {
        list.innerHTML = "<div>Address search is not working right now</div>";
    }
});

const street = [props.housenumber, props.street].filter(Boolean).join(" ");
const label = [street, props.city, props.state, props.postcode, props.country].filter(Boolean).join(", ");

// i run this when my page loads
loadRest();