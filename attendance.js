document.addEventListener("DOMContentLoaded", () => {
    stylePercentages();
    rowHoverEffect();
    calculateOverallAttendance();
    filterButtonEffect();
    tableAnimation();
});

// ------------------------------------
// 1. Percentage-based Dynamic Styling
// ------------------------------------
function stylePercentages() {
    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {
        const percentageCell = row.cells[5];
        const percent = parseInt(percentageCell.innerText);

        if (percent >= 85) {
            percentageCell.style.color = "#1b5e20";
            percentageCell.style.fontWeight = "bold";
        } else if (percent >= 75) {
            percentageCell.style.color = "#ff9800";
            percentageCell.style.fontWeight = "bold";
        } else {
            percentageCell.style.color = "#d32f2f";
            percentageCell.style.fontWeight = "bold";
            row.style.backgroundColor = "#fff5f5";
        }
    });
}

// ------------------------------------
// 2. Table Row Hover Styling
// ------------------------------------
function rowHoverEffect() {
    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {
        row.addEventListener("mouseenter", () => {
            row.style.backgroundColor = "#f1fff5";
            row.style.transform = "scale(1.01)";
            row.style.transition = "all 0.2s ease";
        });

        row.addEventListener("mouseleave", () => {
            row.style.backgroundColor = "";
            row.style.transform = "scale(1)";
        });
    });
}

// ------------------------------------
// 3. Overall Attendance Calculation
// ------------------------------------
function calculateOverallAttendance() {
    const rows = document.querySelectorAll("tbody tr");
    let totalPresent = 0;
    let totalClasses = 0;

    rows.forEach(row => {
        totalPresent += parseInt(row.cells[1].innerText);
        totalClasses += parseInt(row.cells[4].innerText);
    });

    const overallPercent = Math.round((totalPresent / totalClasses) * 100);

    const header = document.querySelector(".student-meta");
    const badge = document.createElement("p");

    badge.innerHTML = `<strong>Overall Attendance:</strong> ${overallPercent}%`;
    badge.style.marginTop = "10px";
    badge.style.fontSize = "14px";
    badge.style.color = overallPercent >= 75 ? "#1b5e20" : "#d32f2f";

    header.appendChild(badge);

    if (overallPercent < 75) {
        alert("⚠️ Warning: Overall attendance below 75%");
    }
}

// ------------------------------------
// 4. Filter Button Interaction
// ------------------------------------
function filterButtonEffect() {
    const btn = document.querySelector(".btn-submit");

    btn.addEventListener("click", () => {
        btn.innerText = "Loading...";
        btn.style.backgroundColor = "#aaa";
        btn.disabled = true;

        setTimeout(() => {
            btn.innerText = "View Attendance";
            btn.style.backgroundColor = "#25f547";
            btn.disabled = false;
        }, 1000);
    });
}

// ------------------------------------
// 5. Table Fade-in Animation
// ------------------------------------
function tableAnimation() {
    const tableCard = document.querySelector(".table-card");

    tableCard.style.opacity = "0";
    tableCard.style.transform = "translateY(20px)";
    tableCard.style.transition = "all 0.5s ease";

    setTimeout(() => {
        tableCard.style.opacity = "1";
        tableCard.style.transform = "translateY(0)";
    }, 300);
}
