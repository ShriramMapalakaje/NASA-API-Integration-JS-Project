const apiKey = "D6LKoK4QbfgHOK8mFe4GBOlazHOWcBUHiadOf0jW"; 
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const imageContainer = document.getElementById("current-image-container");
const searchHistoryList = document.getElementById("search-history");


window.onload = function() {
    getCurrentImageOfTheDay();
};


async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];
    await fetchImageData(currentDate, "NASA Picture of the Day");
  
    addSearchToHistory();
}


async function getImageOfTheDay(date) {
    const success = await fetchImageData(date, `Picture on ${date}`);
    if (success) {
        saveSearch(date);
        addSearchToHistory();
    }
}


async function fetchImageData(date, titlePrefix) {
    try {
        const response = await fetch(`https://api.nasa.gov/planetary/apod?date=${date}&api_key=${apiKey}`);
        const data = await response.json();

        if (response.ok) {
            displayData(data, titlePrefix);
            return true;
        } else {
            imageContainer.innerHTML = `<p style="color:#ff6b6b">Error: ${data.msg}</p>`;
            return false;
        }
    } catch (error) {
        console.error("Fetch error:", error);
        imageContainer.innerHTML = `<p style="color:#ff6b6b">Failed to connect to NASA API.</p>`;
        return false;
    }
}


function displayData(data, titlePrefix) {
    imageContainer.innerHTML = `
        <h1>${titlePrefix}</h1>
        <img src="${data.url}" alt="${data.title}">
        <h3>${data.title}</h3>
        <p>${data.explanation}</p>
    `;
}


function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    
   
    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem("searches", JSON.stringify(searches));
    }
}


function addSearchToHistory() {
    searchHistoryList.innerHTML = "";
    const searches = JSON.parse(localStorage.getItem("searches")) || [];

    searches.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;
        
       
        li.addEventListener("click", () => {
            fetchImageData(date, `Picture on ${date}`);
        });
        
        searchHistoryList.appendChild(li);
    });
}


searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedDate = searchInput.value;
    if (selectedDate) {
        getImageOfTheDay(selectedDate);
    }
});