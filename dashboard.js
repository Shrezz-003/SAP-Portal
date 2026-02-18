// ================================
// DASHBOARD INTERACTIVITY SCRIPT
// ================================

// Run after page loads
document.addEventListener("DOMContentLoaded", () => {
    addGreeting();
    addCardEffects();
    enableSearch();
    trackRecentVisits();
    enableKeyboardNavigation();
});

// --------------------------------
// 1. Time-based Greeting
// --------------------------------
function addGreeting() {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) greeting = "Good Morning ☀️";
    else if (hour < 17) greeting = "Good Afternoon 🌤️";
    else greeting = "Good Evening 🌙";

    const title = document.querySelector(".grid-title");
    title.innerHTML = `${greeting}<br>Student Self Service.`;
}

// --------------------------------
// 2. Card Hover & Click Animation
// --------------------------------
function addCardEffects() {
    const cards = document.querySelectorAll(".func-card");

    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "scale(1.05)";
            card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "scale(1)";
            card.style.boxShadow = "none";
        });

        card.addEventListener("click", () => {
            card.style.opacity = "0.7";
            setTimeout(() => card.style.opacity = "1", 150);
        });
    });
}


function enableSearch() {
    const searchInput = document.createElement("input");
    searchInput.placeholder = "🔍 Search services...";
    searchInput.className = "dashboard-search";

    const gridTitle = document.querySelector(".grid-title");
    gridTitle.after(searchInput);

    searchInput.addEventListener("keyup", () => {
        const query = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(".func-card");

        cards.forEach(card => {
            const text = card.innerText.toLowerCase();
            card.style.display = text.includes(query) ? "flex" : "none";
        });
    });
}


function trackRecentVisits() {
    const cards = document.querySelectorAll(".func-card");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            const name = card.innerText.trim();
            localStorage.setItem("lastVisited", name);
        });
    });

    const lastVisited = localStorage.getItem("lastVisited");
    if (lastVisited) {
        console.log("Last visited:", lastVisited);
    }
}

// --------------------------------
// 5. Keyboard Accessibility
// --------------------------------
function enableKeyboardNavigation() {
    const cards = document.querySelectorAll(".func-card");

    cards.forEach(card => {
        card.setAttribute("tabindex", "0");

        card.addEventListener("keypress", e => {
            if (e.key === "Enter") {
                card.click();
            }
        });
    });
}

// --------------------------------
// 6. Smooth Fade-in on Load
// --------------------------------
window.addEventListener("load", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.6s ease-in-out";

    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);
});
