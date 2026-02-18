document.addEventListener("DOMContentLoaded", () => {
    enhanceInputs();
    dateValidation();
    phoneValidation();
    fileValidation();
    handleFormSubmit();
    leaveHistory();
});

// ----------------------------------
// 1. Input Focus Styling (JS-based)
// ----------------------------------
function enhanceInputs() {
    const inputs = document.querySelectorAll("input, select, textarea");

    inputs.forEach(input => {
        input.addEventListener("focus", () => {
            input.style.boxShadow = "0 0 8px rgba(37, 245, 71, 0.5)";
        });

        input.addEventListener("blur", () => {
            input.style.boxShadow = "none";
        });
    });
}

// ----------------------------------
// 2. Leave Date Validation
// ----------------------------------
function dateValidation() {
    const startDate = document.querySelectorAll("input[type='date']")[0];
    const endDate = document.querySelectorAll("input[type='date']")[1];

    startDate.addEventListener("change", () => {
        endDate.min = startDate.value;
    });
}

// ----------------------------------
// 3. Phone Number Validation
// ----------------------------------
function phoneValidation() {
    const phoneInput = document.querySelector("input[type='tel']");

    phoneInput.addEventListener("input", () => {
        const phonePattern = /^[6-9]\d{9}$/;

        if (phonePattern.test(phoneInput.value)) {
            phoneInput.style.borderColor = "#25f547";
        } else {
            phoneInput.style.borderColor = "red";
        }
    });
}

// ----------------------------------
// 4. PDF File Validation
// ----------------------------------
function fileValidation() {
    const fileInput = document.querySelector("input[type='file']");

    fileInput.addEventListener("change", () => {
        const file = fileInput.files[0];

        if (file && file.type !== "application/pdf") {
            alert("Only PDF files are allowed!");
            fileInput.value = "";
        } else if (file) {
            alert(`File uploaded: ${file.name}`);
        }
    });
}

// ----------------------------------
// 5. Form Submit Animation & Message
// ----------------------------------
function handleFormSubmit() {
    const form = document.querySelector(".leave-form");

    form.addEventListener("submit", e => {
        e.preventDefault();

        const submitBtn = document.querySelector(".submit-btn");
        submitBtn.innerText = "Submitting...";
        submitBtn.style.backgroundColor = "#999";
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerText = "Submitted ✅";
            submitBtn.style.backgroundColor = "#25f547";

            alert("Leave Application Submitted Successfully!");

            form.reset();
            submitBtn.innerText = "SUBMIT APPLICATION";
            submitBtn.disabled = false;
        }, 1500);
    });
}

// ----------------------------------
// 6. Leave History (Frontend Demo)
// ----------------------------------
function leaveHistory() {
    const historyBtn = document.querySelector(".history-btn");

    historyBtn.addEventListener("click", () => {
        alert(
            "Leave History:\n\n" +
            "• Sick Leave | 12 Jan - 14 Jan | Approved\n" +
            "• Casual Leave | 03 Feb - 04 Feb | Pending"
        );
    });
}
