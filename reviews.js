// The customer number found in your app.js
const CUSTOMER_NUMBER = "1";
const API_URL = `https://vectorsigma.org/briefer/api/v1/reviews?customer=${CUSTOMER_NUMBER}`;
const FILTER_STORAGE_KEY = "farmReviewsFilter45";

// 1. Fetch and Render
async function loadReviews() {
    const list = document.getElementById("review-list");

    try {
        const response = await fetch(API_URL);
        
        // If the server fails (like the &simulate=500 test), throw an error
        if (!response.ok) throw new Error("API failed");
        
        const data = await response.json();
        renderReviews(data.items || []);
        
    } catch (error) {
        // If API is down, leave #reviews empty so the rest of the page works
        list.innerHTML = "";
        console.warn("Reviews could not be loaded:", error);
    }
}

function renderReviews(items) {
    const list = document.getElementById("review-list");
    list.innerHTML = "";

    for (const item of items) {
        const li = document.createElement("li");
        
        // Required attributes for the checker
        li.dataset.id = item.id;
        li.dataset.rating = item.rating;

        // Stars
        const stars = document.createElement("span");
        stars.className = "stars";
        // Repeats ★ for the rating, ☆ for the remainder up to 5
        stars.textContent = "★".repeat(item.rating) + "☆".repeat(5 - item.rating);

        // Text (textContent ensures & and all special characters show exactly as sent)
        const text = document.createElement("p");
        text.className = "review-text";
        text.textContent = item.text;

        // Name (Checks if name exists, otherwise shows "Anonymous")
        const name = document.createElement("span");
        name.className = "review-name";
        name.textContent = (item.name && item.name.trim() !== "") ? item.name : "Anonymous";

        // Put it all together
        li.appendChild(stars);
        li.appendChild(text);
        li.appendChild(document.createElement("br")); // Small line break
        li.appendChild(name);

        list.appendChild(li);
    }
    
    // Apply the filter after rendering (this makes sure new reviews follow the rule)
    applyFilter();
}

// 2. Filtering and Persistence
function applyFilter() {
    const checkbox = document.getElementById("filter-4-5");
    const listItems = document.querySelectorAll("#review-list li");
    const only45 = checkbox.checked;

    listItems.forEach(li => {
        const rating = Number(li.dataset.rating);
        // If checkbox is checked and rating is less than 4, hide it
        if (only45 && rating < 4) {
            li.hidden = true;
        } else {
            li.hidden = false;
        }
    });
}

function setupFilter() {
    const checkbox = document.getElementById("filter-4-5");
    if (!checkbox) return;

    // Restore saved state from localStorage
    const savedState = localStorage.getItem(FILTER_STORAGE_KEY);
    checkbox.checked = savedState === "true";

    // Save state when clicked and apply the filter
    checkbox.addEventListener("change", () => {
        localStorage.setItem(FILTER_STORAGE_KEY, checkbox.checked);
        applyFilter();
    });

    // Apply filter on initial load
    applyFilter();
}

// Initialize when the page loads
document.addEventListener("DOMContentLoaded", () => {
    setupFilter();
    loadReviews();
});