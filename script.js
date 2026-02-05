const apiKey = "DEMO_KEY"; // Replace with your actual NASA API key
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const imageContainer = document.getElementById("current-image-container");
const searchHistoryList = document.getElementById("search-history");

// 1. Run when page loads
window.onload = function() {
    getCurrentImageOfTheDay();
    addSearchToHistory();
};

// Fetch current date image
async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];
    fetchImageData(currentDate);
}

// Fetch image for a specific date
async function getImageOfTheDay(date) {
    await fetchImageData(date);
    saveSearch(date);
    addSearchToHistory();
}

// Helper function to fetch and display data
async function fetchImageData(date) {
    try {
        const response = await fetch(`https://api.nasa.gov/planetary/apod?date=${date}&api_key=${apiKey}`);
        const data = await response.json();

        if (response.ok) {
            displayData(data);
        } else {
            imageContainer.innerHTML = `<p style="color:red">Error: ${data.msg}</p>`;
        }
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

function displayData(data) {
    imageContainer.innerHTML = `
        <h1>Picture on ${data.date}</h1>
        <img src="${data.url}" alt="${data.title}">
        <h3>${data.title}</h3>
        <p>${data.explanation}</p>
    `;
}

// Save date to LocalStorage
function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    // Only add if date isn't already in history
    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem("searches", JSON.stringify(searches));
    }
}

// Update UI history list
function addSearchToHistory() {
    searchHistoryList.innerHTML = "";
    const searches = JSON.parse(localStorage.getItem("searches")) || [];

    searches.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;
        li.addEventListener("click", () => {
            fetchImageData(date);
        });
        searchHistoryList.appendChild(li);
    });
}

// Form Submission Event
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedDate = searchInput.value;
    if (selectedDate) {
        getImageOfTheDay(selectedDate);
    }
});