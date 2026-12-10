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
    document.getElementById("settings_name_input").value = firstName;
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
    document.getElementById("settings_name_input").value = name;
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
    document.getElementById("settings_name_input").value = firstName;
    showScreen("home_screen");
});

// i clear my saved user and go back to login when i log out
document.getElementById("logout_button").addEventListener("click", function() {
    localStorage.removeItem("dinnrbite_user");
    showScreen("login_screen");
});

// i open my settings popup when i click my profile pic
document.getElementById("profile_pic_btn").addEventListener("click", function() {
    document.getElementById("settings_popup").classList.add("active");
});

// i close my settings popup when i click close
document.getElementById("close_settings").addEventListener("click", function() {
    document.getElementById("settings_popup").classList.remove("active");
});

// i save my settings when i click save
document.getElementById("save_settings").addEventListener("click", function() {
    const name = document.getElementById("settings_name_input").value;
    const username = document.getElementById("settings_username_input").value;
    const email = document.getElementById("settings_email_input").value;
    if (name) {
        document.getElementById("user_name").textContent = name;
        localStorage.setItem("dinnrbite_user", name);
    }
    if (username) {
        localStorage.setItem("dinnrbite_username", username);
    }
    if (email) {
        localStorage.setItem("dinnrbite_email", email);
    }
    document.getElementById("settings_saved").textContent = "Settings saved";
});

// i change my profile picture when i pick a photo
document.getElementById("profile_upload").addEventListener("change", function(event) {
    const file = event.target.files[0];
    if (!file) {
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById("profile_pic_btn").innerHTML = '<img src="' + e.target.result + '" alt="Profile">';
    };
    reader.readAsDataURL(file);
});

// i close my info page when i click close
document.getElementById("close_info").addEventListener("click", function() {
    document.getElementById("info_popup").classList.remove("active");
});

// i hold my favorite restaurants in a list
let favorites = [];

// i hold which view i am on home or favorites
let currentView = "home";

// i hold which page i am on
let currentPage = 1;

// i show 8 cards per page
const pageSize = 8;

// i hold the restaurant i am showing in info right now
let currentInfoRestaurant = null;

// i show only my favorites when i click favorites in the nav
document.getElementById("nav_favorites").addEventListener("click", function() {
    currentView = "favorites";
    document.getElementById("cant_decide_section").style.display = "none";
    document.getElementById("favorites_heading").classList.add("active");
    currentPage = 1;
    loadRest();
});

// i go home when i click home in the nav
document.getElementById("nav_home").addEventListener("click", function() {
    currentView = "home";
    document.getElementById("cant_decide_section").style.display = "block";
    document.getElementById("favorites_heading").classList.remove("active");
    currentPage = 1;
    loadRest();
});

// i open my settings popup when i click settings in the nav
document.getElementById("nav_settings").addEventListener("click", function() {
    document.getElementById("settings_popup").classList.add("active");
});

// i open info from the footer when i click info there
document.getElementById("footer_info").addEventListener("click", function() {
    currentInfoRestaurant = null;
    document.getElementById("info_title").textContent = "About DinnrBite";
    document.getElementById("info_about").textContent = "DinnrBite helps couples pick a restaurant in Greensboro NC. Search by cuisine and location, pick a random one, or save your favorites.";
    document.getElementById("info_address").textContent = "Greensboro, NC";
    document.getElementById("info_phone").textContent = "";
    document.getElementById("info_website").href = "https://dinnrbite.onrender.com";
    document.getElementById("info_website").textContent = "dinnrbite.onrender.com";
    document.getElementById("info_popup").classList.add("active");
});

// i show about from the footer when i click about there
document.getElementById("footer_about").addEventListener("click", function() {
    alert("DinnrBite is a restaurant picker for couples in Greensboro NC. It was built for CSC 372 at UNCG.");
});

// i show contact from the footer when i click contact there
document.getElementById("footer_contact").addEventListener("click", function() {
    alert("Contact DinnrBite at royraguilar0504@gmail.com");
});

// i hold my restaurants from neon now not hard coded
let realRestaurants = [];

// i hold meals by name so try this still works instantly
const mealsByName = {
    "Print Works Bistro": ["Grilled Salmon", "Steak Frites", "Chicken Piccata"],
    "Lucky 32 Southern Kitchen": ["Fried Chicken", "Shrimp and Grits", "Meatloaf"],
    "Green Valley Grill": ["Grilled Salmon", "Caesar Salad", "Ribeye Steak"],
    "1618 West": ["Seared Scallops", "Duck Breast", "Seasonal Salad"],
    "Dame's Chicken & Waffles": ["Chicken and Waffles", "Fried Chicken Tenders", "Mac and Cheese"],
    "Crafted - The Art of the Taco": ["Beef and Broccoli Tacos", "Chicken Tacos", "Fish Tacos"],
    "Machete": ["Stuffed Bell Peppers with Quinoa and Black Beans", "Beef Tacos", "Chicken Enchiladas"],
    "Chez Genese": ["Croque Monsieur", "French Onion Soup", "Quiche Lorraine"],
    "Natty Greene's Pub and Brewing Co": ["Brewery Burger", "Fish and Chips", "Chicken Wings"],
    "Hops Burger Bar": ["Classic Burger", "Bacon Cheeseburger", "Sweet Potato Fries"],
    "Stamey's Barbecue": ["Chopped Barbecue Plate", "Barbecue Sandwich", "Hush Puppies"],
    "Elm Street Grill": ["Grilled Chicken Sandwich", "Pancakes", "Club Sandwich"],
    "Osteria": ["Spaghetti Bolognese", "Margherita Pizza", "Chicken Alfredo"],
    "Sushi Republic": ["California Roll", "Salmon Sushi", "Chicken Teriyaki"],
    "Taqueria El Azteca": ["Al Pastor Tacos", "Chicken Burrito", "Quesadilla"],
    "La Bamba Mexican and Spanish Restaurant": ["Chicken Fajitas", "Beef Enchiladas", "Chips and Guacamole"]
};

// i hold a local copy just in case neon is slow in class
const localRestaurants = [
    { name: "Print Works Bistro", cuisine: "American", area: "American", rating: 4.5, distance_miles: 6, address: "702 Green Valley Rd, Greensboro, NC 27408", lat: 36.0936, lng: -79.8245, phone: "3363790699", website: "https://www.printworksbistro.com", about: "A cozy bistro in the Proximity Hotel with fresh American food and a calm date night feel.", has_reservations: true, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 11am to 10pm", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800", meals: ["Grilled Salmon", "Steak Frites", "Chicken Piccata"] },
    { name: "Lucky 32 Southern Kitchen", cuisine: "Southern", area: "American", rating: 4.6, distance_miles: 7, address: "1421 Westover Terrace, Greensboro, NC 27408", lat: 36.1050, lng: -79.8220, phone: "3363700707", website: "https://www.lucky32.com", about: "Southern comfort food with local ingredients and a warm family feel.", has_reservations: true, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 11am to 9pm", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800", meals: ["Fried Chicken", "Shrimp and Grits", "Meatloaf"] },
    { name: "Green Valley Grill", cuisine: "American", area: "American", rating: 4.4, distance_miles: 6, address: "622 Green Valley Rd, Greensboro, NC 27408", lat: 36.0950, lng: -79.8200, phone: "3368542012", website: "https://www.greenvalleygrill.com", about: "A bright modern grill with salads steaks and seafood near Friendly Center.", has_reservations: true, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 11am to 10pm", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800", meals: ["Grilled Salmon", "Caesar Salad", "Ribeye Steak"] },
    { name: "1618 West", cuisine: "American", area: "American", rating: 4.7, distance_miles: 8, address: "1618 W Friendly Ave, Greensboro, NC 27403", lat: 36.0980, lng: -79.8150, phone: "3362745466", website: "https://www.1618west.com", about: "A small upscale spot with seasonal American plates and a quiet date night feel.", has_reservations: true, family_friendly: false, wifi: true, wireless_pay: true, open_now: "Open now 5pm to 10pm", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800", meals: ["Seared Scallops", "Duck Breast", "Seasonal Salad"] },
    { name: "Dame's Chicken & Waffles", cuisine: "Southern", area: "American", rating: 4.3, distance_miles: 9, address: "301 Martin Luther King Jr Dr, Greensboro, NC 27406", lat: 36.0720, lng: -79.7900, phone: "3362748695", website: "https://www.dameschickenwaffles.com", about: "Famous chicken and waffles with sweet and savory combos and a fun casual feel.", has_reservations: false, family_friendly: true, wifi: false, wireless_pay: true, open_now: "Open now 8am to 3pm", image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800", meals: ["Chicken and Waffles", "Fried Chicken Tenders", "Mac and Cheese"] },
    { name: "Crafted - The Art of the Taco", cuisine: "Mexican", area: "Mexican", rating: 4.5, distance_miles: 9, address: "220 S Elm St, Greensboro, NC 27401", lat: 36.0710, lng: -79.7910, phone: "3363554666", website: "https://www.craftedtaco.com", about: "Creative tacos with fresh toppings in downtown Greensboro.", has_reservations: false, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 11am to 10pm", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800", meals: ["Beef and Broccoli Tacos", "Chicken Tacos", "Fish Tacos"] },
    { name: "Machete", cuisine: "Mexican", area: "Mexican", rating: 4.2, distance_miles: 9, address: "121 W Lewis St, Greensboro, NC 27406", lat: 36.0700, lng: -79.7920, phone: "3367908227", website: "https://www.machetegreensboro.com", about: "A lively Mexican spot with tacos margaritas and a fun night out feel.", has_reservations: false, family_friendly: false, wifi: true, wireless_pay: true, open_now: "Open now 11am to 10pm", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800", meals: ["Stuffed Bell Peppers with Quinoa and Black Beans", "Beef Tacos", "Chicken Enchiladas"] },
    { name: "Chez Genese", cuisine: "French", area: "French", rating: 4.6, distance_miles: 9, address: "200 N Davie St, Greensboro, NC 27401", lat: 36.0725, lng: -79.7905, phone: "3362732313", website: "https://www.chezgenese.com", about: "A French cafe with brunch pastries and a cozy European feel in downtown.", has_reservations: true, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 8am to 3pm", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800", meals: ["Croque Monsieur", "French Onion Soup", "Quiche Lorraine"] },
    { name: "Natty Greene's Pub and Brewing Co", cuisine: "American", area: "American", rating: 4.4, distance_miles: 9, address: "345 S Elm St, Greensboro, NC 27401", lat: 36.0715, lng: -79.7915, phone: "3362741373", website: "https://www.nattygreenes.com", about: "Downtown brewery with burgers and craft beer and a fun casual feel.", has_reservations: false, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 11am to 11pm", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800", meals: ["Brewery Burger", "Fish and Chips", "Chicken Wings"] },
    { name: "Hops Burger Bar", cuisine: "American", area: "American", rating: 4.5, distance_miles: 8, address: "2419 Spring Garden St, Greensboro, NC 27403", lat: 36.0900, lng: -79.8100, phone: "3362355330", website: "https://www.hopsburgerbar.com", about: "Burgers and craft beer near UNCG with a chill college feel.", has_reservations: false, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 11am to 10pm", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800", meals: ["Classic Burger", "Bacon Cheeseburger", "Sweet Potato Fries"] },
    { name: "Stamey's Barbecue", cuisine: "Barbecue", area: "American", rating: 4.5, distance_miles: 7, address: "2206 High Point Rd, Greensboro, NC 27403", lat: 36.0750, lng: -79.8200, phone: "3362999888", website: "https://www.stameysbarbecue.com", about: "Classic Greensboro barbecue with chopped pork and hush puppies.", has_reservations: false, family_friendly: true, wifi: false, wireless_pay: false, open_now: "Open now 10am to 9pm", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800", meals: ["Chopped Barbecue Plate", "Barbecue Sandwich", "Hush Puppies"] },
    { name: "Elm Street Grill", cuisine: "American", area: "American", rating: 4.3, distance_miles: 9, address: "911 N Elm St, Greensboro, NC 27401", lat: 36.0850, lng: -79.7920, phone: "3362725622", website: "https://www.elmstreetgrill.com", about: "Downtown grill with breakfast lunch and dinner and a local feel.", has_reservations: true, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 7am to 9pm", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800", meals: ["Grilled Chicken Sandwich", "Pancakes", "Club Sandwich"] },
    { name: "Osteria", cuisine: "Italian", area: "Italian", rating: 4.6, distance_miles: 9, address: "338 S Elm St, Greensboro, NC 27401", lat: 36.0718, lng: -79.7912, phone: "3362752130", website: "https://www.osteriagreensboro.com", about: "Italian spot downtown with pasta pizza and wine and a date night feel.", has_reservations: true, family_friendly: false, wifi: true, wireless_pay: true, open_now: "Open now 11am to 10pm", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800", meals: ["Spaghetti Bolognese", "Margherita Pizza", "Chicken Alfredo"] },
    { name: "Sushi Republic", cuisine: "Japanese", area: "Japanese", rating: 4.4, distance_miles: 8, address: "329 Tate St, Greensboro, NC 27403", lat: 36.0880, lng: -79.8080, phone: "3363791330", website: "https://www.sushirepublic.com", about: "Sushi and Japanese food near UNCG with fresh rolls and a chill feel.", has_reservations: false, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 11am to 10pm", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800", meals: ["California Roll", "Salmon Sushi", "Chicken Teriyaki"] },
    { name: "Taqueria El Azteca", cuisine: "Mexican", area: "Mexican", rating: 4.3, distance_miles: 10, address: "2713 Randleman Rd, Greensboro, NC 27406", lat: 36.0500, lng: -79.7900, phone: "3365744444", website: "https://www.taqueriaelazteca.com", about: "Real Mexican tacos and burritos with a casual family feel.", has_reservations: false, family_friendly: true, wifi: false, wireless_pay: true, open_now: "Open now 10am to 10pm", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800", meals: ["Al Pastor Tacos", "Chicken Burrito", "Quesadilla"] },
    { name: "La Bamba Mexican and Spanish Restaurant", cuisine: "Mexican", area: "Mexican", rating: 4.4, distance_miles: 8, address: "1705 Battleground Ave, Greensboro, NC 27408", lat: 36.1100, lng: -79.8200, phone: "3362888744", website: "https://www.labambagreensboro.com", about: "Mexican and Spanish food with fajitas and margaritas near Friendly Center.", has_reservations: true, family_friendly: true, wifi: true, wireless_pay: true, open_now: "Open now 11am to 10pm", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800", meals: ["Chicken Fajitas", "Beef Enchiladas", "Chips and Guacamole"] }
];

// i hold the restaurant i picked right now
let currentPick = null;

// i show a pick right away with no waiting for an api
function showPick() {
    if (!realRestaurants.length) {
        return;
    }
    const restaurant = realRestaurants[Math.floor(Math.random() * realRestaurants.length)];
    const mealList = mealsByName[restaurant.name] || ["Chef's Special"];
    const meal = mealList[Math.floor(Math.random() * mealList.length)];
    currentPick = restaurant;
    document.getElementById("pick_result").textContent = "How about " + meal + " from " + restaurant.name + "?";
    document.getElementById("pick_card").innerHTML = '<div class="pick_card_item"><img src="' + restaurant.image + '" alt="' + restaurant.name + '"><div class="pick_card_body"><h3>' + restaurant.name + '</h3><p>★ ' + restaurant.rating + '</p><p>Cuisine: ' + restaurant.cuisine + '</p><p>' + restaurant.address + '</p><p>Distance: ' + restaurant.distance_miles + ' miles</p><p>' + restaurant.open_now + '</p></div></div>';
    document.getElementById("pick_actions").classList.add("active");
    document.getElementById("pick_card").scrollIntoView();
}

// i show a pick when i click try this
document.getElementById("cant_decide_button").addEventListener("click", function() {
    showPick();
});

// i save my pick as a favorite when i click favorite
document.getElementById("pick_fav").addEventListener("click", function() {
    if (!currentPick) {
        alert("Click Try this first");
        return;
    }
    if (!favorites.includes(currentPick.name)) {
        favorites.push(currentPick.name);
    }
    alert(currentPick.name + " added to favorites");
});

// i skip my pick and show a new one when i click skip
document.getElementById("pick_skip").addEventListener("click", function() {
    showPick();
});

// i open info for my pick when i click info
document.getElementById("pick_info").addEventListener("click", function() {
    if (!currentPick) {
        alert("Click Try this first");
        return;
    }
    openInfo(currentPick);
});

// i close my pick when i click close
document.getElementById("pick_close").addEventListener("click", function() {
    document.getElementById("pick_result").textContent = "";
    document.getElementById("pick_card").innerHTML = "";
    document.getElementById("pick_actions").classList.remove("active");
    currentPick = null;
});

// i open the info page for a restaurant and i remember which one it is so location and call work
function openInfo(restaurant) {
    currentInfoRestaurant = restaurant;
    document.getElementById("info_image").src = restaurant.image;
    document.getElementById("info_title").textContent = restaurant.name;
    document.getElementById("info_rating").textContent = "★ " + restaurant.rating;
    document.getElementById("info_cuisine").textContent = "Cuisine: " + restaurant.cuisine;
    document.getElementById("info_about").textContent = restaurant.about;
    document.getElementById("info_address").textContent = restaurant.address + " " + restaurant.distance_miles + " miles away. " + restaurant.open_now;
    document.getElementById("info_phone").textContent = "Phone: " + restaurant.phone;
    document.getElementById("info_website").href = restaurant.website;
    document.getElementById("info_website").textContent = restaurant.website;
    document.getElementById("info_popup").classList.add("active");
}

// i run the slideshow this is the fun part
var slides = document.querySelectorAll(".slide");
var currentSlide = 0;

// i hide the one showing and fade in the next one every 5 seconds
setInterval(function() {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}, 5000);

// i filter by search cuisine location rating family wifi wireless and reservations
function getFilteredRestaurants() {
    const searchText = document.getElementById("search").value.toLowerCase().trim();
    const foodText = document.getElementById("food_type").value.toLowerCase().trim();
    const locationText = document.getElementById("location").value.toLowerCase().trim();
    const minRating = parseFloat(document.getElementById("filter_rating").value);
    const onlyFamily = document.getElementById("filter_family").checked;
    const onlyWifi = document.getElementById("filter_wifi").checked;
    const onlyWireless = document.getElementById("filter_wireless").checked;
    const onlyReserve = document.getElementById("filter_reserve").checked;
    let list = realRestaurants;
    if (currentView === "favorites") {
        list = list.filter(function(r) { return favorites.includes(r.name); });
    }
    return list.filter(function(r) {
        const text = (r.name + " " + r.cuisine + " " + r.address).toLowerCase();
        if (searchText && !text.includes(searchText)) {
            return false;
        }
        if (foodText && !text.includes(foodText)) {
            return false;
        }
        if (locationText && !text.includes(locationText) && !locationText.includes("greensboro") && !locationText.includes("pleasant garden")) {
            return false;
        }
        if (minRating && r.rating < minRating) {
            return false;
        }
        if (onlyFamily && !r.family_friendly) {
            return false;
        }
        if (onlyWifi && !r.wifi) {
            return false;
        }
        if (onlyWireless && !r.wireless_pay) {
            return false;
        }
        if (onlyReserve && !r.has_reservations) {
            return false;
        }
        return true;
    });
}

// i load my restaurants from neon now and build the glass cards for the current page
async function loadRest() {
    try {
        const response = await fetch("/api/restaurants");
        const data = await response.json();
        if (data && data.length) {
            realRestaurants = data.map(function(r) {
                r.rating = Number(r.rating);
                r.lat = Number(r.lat);
                r.lng = Number(r.lng);
                r.meals = mealsByName[r.name] || ["Chef's Special"];
                r.area = r.cuisine;
                return r;
            });
        } else {
            realRestaurants = localRestaurants;
        }
    } catch (err) {
        realRestaurants = localRestaurants;
    }
    const filtered = getFilteredRestaurants();
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (currentPage > totalPages) {
        currentPage = totalPages;
    }
    const start = (currentPage - 1) * pageSize;
    const pageList = filtered.slice(start, start + pageSize);
    document.getElementById("page_text").textContent = "Page " + currentPage + " of " + totalPages;
    document.getElementById("back_button").disabled = currentPage === 1;
    document.getElementById("next_button").disabled = currentPage === totalPages;
    const cardBox = document.querySelector('.cards');
    cardBox.innerHTML = '';
    pageList.forEach(function(restaurant) {
        const card = document.createElement('div');
        card.className = 'card';
        let buttons = '<button class="directions_btn">LOCATION</button><button class="call_btn">CALL</button><button class="info_btn">INFO</button>';
        if (restaurant.has_reservations) {
            buttons = '<button class="reserve_btn">RESERVE</button>' + buttons;
        }
        const favIcon = favorites.includes(restaurant.name) ? "❤️" : "🤍";
        card.innerHTML = '<button class="fav_btn">' + favIcon + '</button><img src="' + restaurant.image + '" alt="' + restaurant.name + '"><div class="card_body"><h3>' + restaurant.name + '</h3><p class="rating">★ ' + restaurant.rating + '</p><p>Cuisine: ' + restaurant.cuisine + '</p><p>' + restaurant.distance_miles + ' miles • ' + restaurant.open_now + '</p><div class="card_details"><p>' + restaurant.address + '</p><p>Distance: ' + restaurant.distance_miles + ' miles</p><p>' + restaurant.open_now + '</p>' + buttons + '</div></div>';
        cardBox.appendChild(card);
        // i track your mouse on this card and i tilt it toward your cursor
        card.addEventListener("mousemove", function(event) {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateY = ((x - centerX) / centerX) * 8;
            const rotateX = ((centerY - y) / centerY) * 8;
            card.style.setProperty("--mouse-x", (x / rect.width * 100) + "%");
            card.style.setProperty("--mouse-y", (y / rect.height * 100) + "%");
            card.style.setProperty("--rotate-x", rotateX + "deg");
            card.style.setProperty("--rotate-y", rotateY + "deg");
        });
        card.addEventListener("mouseleave", function() {
            card.style.setProperty("--rotate-x", "0deg");
            card.style.setProperty("--rotate-y", "0deg");
        });
    });
}

// i go to the next page when i click next
document.getElementById("next_button").addEventListener("click", function() {
    currentPage = currentPage + 1;
    loadRest();
});

// i go back a page when i click back
document.getElementById("back_button").addEventListener("click", function() {
    if (currentPage > 1) {
        currentPage = currentPage - 1;
    }
    loadRest();
});

// i run the filter every time i type in any of the three boxes
document.getElementById("search").addEventListener("input", function() { currentPage = 1; loadRest(); });
document.getElementById("food_type").addEventListener("input", function() { currentPage = 1; loadRest(); });
document.getElementById("location").addEventListener("input", function() { currentPage = 1; loadRest(); });

// i run the filter when i click the search button
document.getElementById("search_button").addEventListener("click", function() {
    currentPage = 1;
    loadRest();
});

// i run the filter when i change any filter
document.getElementById("filter_rating").addEventListener("change", function() { currentPage = 1; loadRest(); });
document.getElementById("filter_family").addEventListener("change", function() { currentPage = 1; loadRest(); });
document.getElementById("filter_wifi").addEventListener("change", function() { currentPage = 1; loadRest(); });
document.getElementById("filter_wireless").addEventListener("change", function() { currentPage = 1; loadRest(); });
document.getElementById("filter_reserve").addEventListener("change", function() { currentPage = 1; loadRest(); });

// i clear all my filters when i click clear filters
document.getElementById("clear_filters").addEventListener("click", function() {
    document.getElementById("filter_rating").value = "0";
    document.getElementById("filter_family").checked = false;
    document.getElementById("filter_wifi").checked = false;
    document.getElementById("filter_wireless").checked = false;
    document.getElementById("filter_reserve").checked = false;
    document.getElementById("search").value = "";
    document.getElementById("food_type").value = "";
    document.getElementById("location").value = "";
    currentPage = 1;
    loadRest();
});

// i make reserve call location info and favorites work on any card
document.querySelector(".cards").addEventListener("click", function(event) {
    const card = event.target.closest(".card");
    if (!card) {
        return;
    }
    const name = card.querySelector("h3").textContent;
    const restaurant = realRestaurants.find(function(r) { return r.name === name; });
    if (!restaurant) {
        return;
    }
    if (event.target.classList.contains("fav_btn")) {
        if (favorites.includes(name)) {
            favorites = favorites.filter(function(f) { return f !== name; });
            event.target.textContent = "🤍";
        } else {
            favorites.push(name);
            event.target.textContent = "❤️";
        }
        return;
    }
    if (event.target.classList.contains("reserve_btn")) {
        event.target.textContent = "Reserved!";
        event.target.disabled = true;
    }
    if (event.target.classList.contains("call_btn")) {
        window.location.href = "tel:" + restaurant.phone;
    }
    if (event.target.classList.contains("directions_btn")) {
        window.open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(restaurant.name + " " + restaurant.address), "_blank");
    }
    if (event.target.classList.contains("info_btn")) {
        openInfo(restaurant);
    }
});

// i open the place on the map for the info restaurant when i click location in info
document.getElementById("info_directions").addEventListener("click", function() {
    if (currentInfoRestaurant) {
        window.open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(currentInfoRestaurant.name + " " + currentInfoRestaurant.address), "_blank");
    }
});

// i call the info restaurant when i click call in info
document.getElementById("info_call").addEventListener("click", function() {
    if (currentInfoRestaurant) {
        window.location.href = "tel:" + currentInfoRestaurant.phone;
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

// i run this when my page loads
loadRest();