
"use strict";


// ==========================================
// 1. FESTIVAL DATA
// ==========================================

let festivals = [

    {
        id: 1,
        name: "Diwali",
        state: "Uttar Pradesh",
        month: "October",
        category: "Religious",
        emoji: "🪔",
        color: "#9b4b22",
        image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=700&q=80",
        description: "Diwali is the festival of lights. People decorate their homes with diyas, celebrate with family and exchange sweets.",
        tradition: "Lighting diyas, rangoli and worship."
    },

    {
        id: 2,
        name: "Holi",
        state: "Uttar Pradesh",
        month: "March",
        category: "Cultural",
        emoji: "🎨",
        color: "#c13d79",
        image: "https://images.unsplash.com/photo-1523169731485-2e7c3e3a5b45?auto=format&fit=crop&w=700&q=80",
        description: "Holi is the festival of colors. People celebrate happiness, friendship and the arrival of spring.",
        tradition: "Playing with colors and sharing sweets."
    },

    {
        id: 3,
        name: "Durga Puja",
        state: "West Bengal",
        month: "October",
        category: "Religious",
        emoji: "🙏",
        color: "#a13d32",
        image: "https://images.unsplash.com/photo-1604608672516-7d0c3c8b1e7e?auto=format&fit=crop&w=700&q=80",
        description: "Durga Puja celebrates Goddess Durga and the victory of good over evil.",
        tradition: "Decorated pandals, prayers and cultural events."
    },

    {
        id: 4,
        name: "Onam",
        state: "Kerala",
        month: "August",
        category: "Harvest",
        emoji: "🌼",
        color: "#27835d",
        image: "https://images.unsplash.com/photo-1590050752117-23a9d7fc6d95?auto=format&fit=crop&w=700&q=80",
        description: "Onam is Kerala's famous harvest festival, celebrated with traditional food and cultural activities.",
        tradition: "Pookalam, boat races and Onam Sadhya."
    },

    {
        id: 5,
        name: "Ganesh Chaturthi",
        state: "Maharashtra",
        month: "September",
        category: "Religious",
        emoji: "🐘",
        color: "#bd652c",
        image: "https://images.unsplash.com/photo-1567591370504-6f9d6a8f8a1a?auto=format&fit=crop&w=700&q=80",
        description: "Ganesh Chaturthi celebrates the birth of Lord Ganesha.",
        tradition: "Ganesh idols, prayers and processions."
    },

    {
        id: 6,
        name: "Baisakhi",
        state: "Punjab",
        month: "April",
        category: "Harvest",
        emoji: "🌾",
        color: "#bd8b2d",
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=80",
        description: "Baisakhi is a harvest festival celebrated with great enthusiasm in Punjab.",
        tradition: "Bhangra, Giddha and traditional food."
    },

    {
        id: 7,
        name: "Bihu",
        state: "Assam",
        month: "April",
        category: "Harvest",
        emoji: "🥁",
        color: "#388b68",
        image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=700&q=80",
        description: "Bihu celebrates the Assamese New Year and agricultural traditions.",
        tradition: "Bihu dance, music and traditional food."
    },

    {
        id: 8,
        name: "Pongal",
        state: "Tamil Nadu",
        month: "January",
        category: "Harvest",
        emoji: "🍚",
        color: "#b87932",
        image: "https://images.unsplash.com/photo-1571767454098-246b94fbcf28?auto=format&fit=crop&w=700&q=80",
        description: "Pongal is a traditional Tamil harvest festival celebrating gratitude towards nature.",
        tradition: "Cooking Pongal and decorating homes."
    },

    {
        id: 9,
        name: "Navratri",
        state: "Gujarat",
        month: "October",
        category: "Religious",
        emoji: "💃",
        color: "#9b477c",
        image: "https://images.unsplash.com/photo-1604608672516-7d0c3c8b1e7e?auto=format&fit=crop&w=700&q=80",
        description: "Navratri is a nine-night celebration dedicated to Goddess Durga.",
        tradition: "Garba, Dandiya and prayers."
    },

    {
        id: 10,
        name: "Pushkar Fair",
        state: "Rajasthan",
        month: "November",
        category: "Cultural",
        emoji: "🐪",
        color: "#b77b36",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=700&q=80",
        description: "Pushkar Fair is a famous cultural gathering featuring traditional music, crafts and livestock trading.",
        tradition: "Folk performances, camel fair and local crafts."
    }

];


// ==========================================
// 2. HTML ELEMENTS
// ==========================================

let festivalContainer = document.getElementById("festivalContainer");
let homeFestivals = document.getElementById("homeFestivals");
let searchInput = document.getElementById("searchInput");
let stateFilter = document.getElementById("stateFilter");
let categoryFilter = document.getElementById("categoryFilter");
let monthFilter = document.getElementById("monthFilter");
let resultCount = document.getElementById("resultCount");
let noResults = document.getElementById("noResults");
let favoriteContainer = document.getElementById("favoriteContainer");
let stateContainer = document.getElementById("stateContainer");
let stateFestivals = document.getElementById("stateFestivals");

let currentFestivalId = null;
let previousPage = "home";

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


// ==========================================
// 3. UNIQUE IMAGE FALLBACK
// ==========================================

// If a festival image fails, create a unique
// illustration using that festival's emoji and color.

function showImageFallback(img, festival) {

    img.onerror = null;

    let svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="800" height="500"
             viewBox="0 0 800 500">

            <defs>
                <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${festival.color}"/>
                    <stop offset="100%" stop-color="#30231f"/>
                </linearGradient>
            </defs>

            <rect width="800" height="500" fill="url(#bg)"/>

            <circle cx="400" cy="220" r="125"
                    fill="#ffffff" opacity="0.12"/>

            <text x="400" y="250"
                  text-anchor="middle"
                  font-size="115">${festival.emoji}</text>

            <text x="400" y="405"
                  text-anchor="middle"
                  font-family="Georgia"
                  font-size="43"
                  fill="white">${festival.name}</text>

            <text x="400" y="450"
                  text-anchor="middle"
                  font-family="Arial"
                  font-size="19"
                  fill="#f5e6d4">${festival.state}</text>
        </svg>
    `;

    img.src = "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);

}


// ==========================================
// 4. PAGE NAVIGATION
// ==========================================

function showPage(pageName) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    let selectedPage = document.getElementById(pageName);

    if (!selectedPage) {
        pageName = "home";
        selectedPage = document.getElementById("home");
    }

    selectedPage.classList.add("active");

    let links = document.querySelectorAll(".nav-link");

    links.forEach(function(link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + pageName) {
            link.classList.add("active-link");
        }

    });

    document.getElementById("navLinks").classList.remove("open");

    if (pageName === "favorites") {
        displayFavorites();
    }

    if (pageName === "states") {
        displayStates();
    }

    if (pageName === "calendar") {
        displayCalendar();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


window.addEventListener("hashchange", function() {

    let pageName = location.hash.replace("#", "") || "home";

    showPage(pageName);

});


// ==========================================
// 5. CREATE FESTIVAL CARD
// ==========================================

function createFestivalCard(festival) {

    let isFavorite = favorites.includes(festival.id);

    let card = document.createElement("div");

    card.className = "festival-card";

    card.innerHTML = `

        <div class="card-image">

            <img
                src="${festival.image}"
                alt="${festival.name}"
                loading="lazy"
            >

            <span class="category-tag">
                ${festival.category}
            </span>

            <button
                class="heart-btn ${isFavorite ? "active" : ""}"
                onclick="toggleFavorite(${festival.id})"
            >
                ${isFavorite ? "♥" : "♡"}
            </button>

        </div>

        <div class="card-content">

            <div class="card-location">
                ${festival.state}
            </div>

            <h3>${festival.name}</h3>

            <p>${festival.description}</p>

            <div class="card-bottom">

                <span class="card-month">
                    ✦ ${festival.month}
                </span>

                <button
                    class="details-btn"
                    onclick="openFestivalDetails(${festival.id})"
                >
                    Explore →
                </button>

            </div>

        </div>

    `;

    let image = card.querySelector(".card-image img");

    image.addEventListener("error", function() {
        showImageFallback(image, festival);
    }, { once: true });

    return card;

}


// ==========================================
// 6. DISPLAY FESTIVAL CARDS
// ==========================================

function displayFestivals(data, container) {

    container.innerHTML = "";

    for (let i = 0; i < data.length; i++) {

        let card = createFestivalCard(data[i]);

        container.appendChild(card);

    }

}


// ==========================================
// 7. HOME PAGE
// ==========================================

function displayHome() {

    let popularFestivals = festivals.slice(0, 3);

    displayFestivals(popularFestivals, homeFestivals);

}


// ==========================================
// 8. FILL FILTERS
// ==========================================

function fillFilters() {

    let states = [...new Set(festivals.map(function(festival) {
        return festival.state;
    }))];

    states.sort();

    states.forEach(function(state) {

        let option = document.createElement("option");

        option.value = state;
        option.textContent = state;

        stateFilter.appendChild(option);

    });


    let months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    months.forEach(function(month) {

        let option = document.createElement("option");

        option.value = month;
        option.textContent = month;

        monthFilter.appendChild(option);

    });

}


// ==========================================
// 9. SEARCH AND FILTER
// ==========================================

function filterFestivals() {

    let searchText = searchInput.value.toLowerCase().trim();

    let selectedState = stateFilter.value;
    let selectedCategory = categoryFilter.value;
    let selectedMonth = monthFilter.value;


    let filteredFestivals = festivals.filter(function(festival) {

        let matchesSearch =
            festival.name.toLowerCase().includes(searchText) ||
            festival.state.toLowerCase().includes(searchText) ||
            festival.description.toLowerCase().includes(searchText);

        let matchesState =
            selectedState === "All" ||
            festival.state === selectedState;

        let matchesCategory =
            selectedCategory === "All" ||
            festival.category === selectedCategory;

        let matchesMonth =
            selectedMonth === "All" ||
            festival.month === selectedMonth;

        return matchesSearch &&
               matchesState &&
               matchesCategory &&
               matchesMonth;

    });


    displayFestivals(filteredFestivals, festivalContainer);

    resultCount.textContent =
        "Showing " + filteredFestivals.length + " festivals";

    noResults.style.display =
        filteredFestivals.length === 0 ? "block" : "none";

}


// ==========================================
// 10. FILTER EVENTS
// ==========================================

searchInput.addEventListener("input", filterFestivals);
stateFilter.addEventListener("change", filterFestivals);
categoryFilter.addEventListener("change", filterFestivals);
monthFilter.addEventListener("change", filterFestivals);


// ==========================================
// 11. RESET FILTERS
// ==========================================

document.getElementById("resetBtn").addEventListener("click", function() {

    searchInput.value = "";
    stateFilter.value = "All";
    categoryFilter.value = "All";
    monthFilter.value = "All";

    filterFestivals();

});


// ==========================================
// 12. FAVORITES
// ==========================================

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(function(favoriteId) {
            return favoriteId !== id;
        });

    } else {

        favorites.push(id);

    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    displayHome();
    filterFestivals();
    displayFavorites();
    updateDetailFavoriteButton();

    if (document.getElementById("states").classList.contains("active")) {

        let selectedState =
            document.getElementById("stateTitle").dataset.state;

        if (selectedState) {
            showStateFestivals(selectedState);
        }

    }

    if (document.getElementById("calendar").classList.contains("active")) {
        displayCalendar();
    }

}


// ==========================================
// 13. DISPLAY FAVORITES
// ==========================================

function displayFavorites() {

    let favoriteFestivals = festivals.filter(function(festival) {
        return favorites.includes(festival.id);
    });

    displayFestivals(favoriteFestivals, favoriteContainer);

    document.getElementById("favoritePageCount").textContent =
        favoriteFestivals.length + " saved festivals";

    document.getElementById("favoriteEmpty").style.display =
        favoriteFestivals.length === 0 ? "block" : "none";

}


// ==========================================
// 14. STATES PAGE
// ==========================================

function displayStates() {

    stateContainer.innerHTML = "";

    document.getElementById("stateResults").classList.remove("show");

    let states = [...new Set(festivals.map(function(festival) {
        return festival.state;
    }))];

    states.sort();

    states.forEach(function(state) {

        let count = festivals.filter(function(festival) {
            return festival.state === state;
        }).length;

        let card = document.createElement("div");

        card.className = "state-card";

        card.innerHTML = `
            <div class="state-icon">📍</div>
            <h3>${state}</h3>
            <p>${count} festivals to explore</p>
        `;

        card.addEventListener("click", function() {
            showStateFestivals(state);
        });

        stateContainer.appendChild(card);

    });

}


function showStateFestivals(state) {

    let selectedFestivals = festivals.filter(function(festival) {
        return festival.state === state;
    });

    let title = document.getElementById("stateTitle");

    title.textContent = state + " Festivals";
    title.dataset.state = state;

    displayFestivals(selectedFestivals, stateFestivals);

    document.getElementById("stateResults").classList.add("show");

    document.getElementById("stateResults").scrollIntoView({
        behavior: "smooth"
    });

}


document.getElementById("backStates").addEventListener("click", function() {

    document.getElementById("stateResults").classList.remove("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==========================================
// 15. CALENDAR
// ==========================================

let months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

let selectedMonth = 0;


function displayCalendar() {

    let calendarGrid = document.getElementById("calendarGrid");

    calendarGrid.innerHTML = "";

    months.forEach(function(month, index) {

        let count = festivals.filter(function(festival) {
            return festival.month === month;
        }).length;

        let card = document.createElement("div");

        card.className = "calendar-month";

        if (index === selectedMonth) {
            card.classList.add("selected");
        }

        card.innerHTML = `
            <h3>${month}</h3>
            <p>${count} festivals</p>
        `;

        card.addEventListener("click", function() {
            selectedMonth = index;
            displayCalendar();
        });

        calendarGrid.appendChild(card);

    });


    document.getElementById("calendarMonth").textContent =
        months[selectedMonth];

    document.getElementById("monthFestivalTitle").textContent =
        months[selectedMonth] + " Festivals";


    let monthlyFestivals = festivals.filter(function(festival) {
        return festival.month === months[selectedMonth];
    });


    displayFestivals(
        monthlyFestivals,
        document.getElementById("calendarFestivals")
    );


    document.getElementById("calendarEmpty").style.display =
        monthlyFestivals.length === 0 ? "block" : "none";

}


document.getElementById("prevMonth").addEventListener("click", function() {

    selectedMonth--;

    if (selectedMonth < 0) {
        selectedMonth = 11;
    }

    displayCalendar();

});


document.getElementById("nextMonth").addEventListener("click", function() {

    selectedMonth++;

    if (selectedMonth > 11) {
        selectedMonth = 0;
    }

    displayCalendar();

});


// ==========================================
// 16. FESTIVAL DETAILS
// ==========================================

function openFestivalDetails(id) {

    let festival = festivals.find(function(item) {
        return item.id === id;
    });

    if (!festival) {
        return;
    }

    previousPage = location.hash.replace("#", "") || "home";

    currentFestivalId = id;

    let detailImage = document.getElementById("detailImage");

    detailImage.onerror = function() {
        showImageFallback(detailImage, festival);
    };

    detailImage.src = festival.image;

    document.getElementById("detailName").textContent =
        festival.name;

    document.getElementById("detailCategory").textContent =
        festival.category;

    document.getElementById("detailLocation").textContent =
        "📍 " + festival.state;

    document.getElementById("detailDescription").textContent =
        festival.description;

    document.getElementById("detailMonth").textContent =
        festival.month;

    document.getElementById("detailState").textContent =
        festival.state;

    document.getElementById("detailTradition").textContent =
        festival.tradition;

    updateDetailFavoriteButton();

    location.hash = "details";

}


function updateDetailFavoriteButton() {

    let button = document.getElementById("detailFavoriteBtn");

    if (currentFestivalId === null) {
        return;
    }

    if (favorites.includes(currentFestivalId)) {
        button.textContent = "♥ Remove from Favorites";
    } else {
        button.textContent = "♡ Add to Favorites";
    }

}


document.getElementById("detailFavoriteBtn").addEventListener("click", function() {

    if (currentFestivalId !== null) {
        toggleFavorite(currentFestivalId);
    }

});


document.getElementById("backFromDetails").addEventListener("click", function() {

    location.hash = previousPage;

});


// ==========================================
// 17. MOBILE NAVIGATION
// ==========================================

document.getElementById("menuBtn").addEventListener("click", function() {

    document.getElementById("navLinks").classList.toggle("open");

});


// ==========================================
// 18. INITIALIZE WEBSITE
// ==========================================

fillFilters();

displayHome();

filterFestivals();

displayFavorites();

showPage(location.hash.replace("#", "") || "home");
