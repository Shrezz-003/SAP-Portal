document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector(".login_table");
    const passwordInput = document.getElementById("password");

    loginForm.addEventListener("submit", (e) => {
        // Stop the form from the default refresh behavior
        e.preventDefault();

        const password = passwordInput.value;

        // Security Pattern Requirements:
        // 1. (?=.*[a-z]) : At least one lowercase letter
        // 2. (?=.*[A-Z]) : At least one uppercase letter
        // 3. (?=.*\d)     : At least one digit
        // 4. (?=.*[\W_])  : At least one special character (e.g., @, #, $, !)
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{1,}$/;

        if (passwordPattern.test(password)) {
            // SUCCESS: This links and opens your dashboard.html file
            window.location.href = "dashboard.html"; 
        } else {
            // FAILURE: Inform the user exactly what is missing
            alert("Invalid Password!\n\nRequirements:\n- One Uppercase letter\n- One Lowercase letter\n- One Digit\n- One Special character (@, #, etc.)");
            passwordInput.focus();
        }
    });
});