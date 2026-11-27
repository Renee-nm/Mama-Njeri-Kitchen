/* ==========================================================
   Mama Njeri's Kitchen - Reservation Form Validation
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ---------- 1. Get the form and its fields ----------
    var form = document.getElementById("reservation-form");
    var messageBox = document.getElementById("form-message");

    var fields = {
        name: document.getElementById("name"),
        email: document.getElementById("email"),
        phone: document.getElementById("phone"),
        date: document.getElementById("date"),
        guests: document.getElementById("guests"),
        meal: document.getElementById("meal")
    };

    // ---------- 2. Do not allow past dates ----------
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, "0");
    var dd = String(today.getDate()).padStart(2, "0");
    var todayString = yyyy + "-" + mm + "-" + dd;
    fields.date.setAttribute("min", todayString);

    // ---------- 3. Helper functions ----------
    function showError(field, text) {
        document.getElementById(field.id + "-error").textContent = text;
        field.classList.add("invalid");
    }

    function clearError(field) {
        document.getElementById(field.id + "-error").textContent = "";
        field.classList.remove("invalid");
    }

    function showMessage(text, type) {
        messageBox.textContent = text;
        messageBox.className = "form-message " + type;
    }

    // ---------- 4. One validation function per field ----------
    function validateName() {
        var value = fields.name.value.trim();
        if (value === "") {
            showError(fields.name, "Please enter your full name.");
            return false;
        }
        if (value.length < 3) {
            showError(fields.name, "Name must have at least 3 characters.");
            return false;
        }
        if (!/^[A-Za-z][A-Za-z .'-]*$/.test(value)) {
            showError(fields.name, "Name may contain letters, spaces, . ' and - only.");
            return false;
        }
        clearError(fields.name);
        return true;
    }

    function validateEmail() {
        var value = fields.email.value.trim();
        if (value === "") {
            showError(fields.email, "Please enter your email address.");
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
            showError(fields.email, "Enter a valid email, e.g. name@example.com.");
            return false;
        }
        clearError(fields.email);
        return true;
    }

    function validatePhone() {
        // Remove spaces and dashes before checking
        var value = fields.phone.value.replace(/[\s-]/g, "");
        if (value === "") {
            showError(fields.phone, "Please enter your telephone number.");
            return false;
        }
        // Kenyan formats: 0712345678, 0112345678, +254712345678, 254712345678
        if (!/^(?:\+?254|0)[17]\d{8}$/.test(value)) {
            showError(fields.phone, "Enter a valid Kenyan number, e.g. 0712 345 678.");
            return false;
        }
        clearError(fields.phone);
        return true;
    }

    function validateDate() {
        var value = fields.date.value;
        if (value === "") {
            showError(fields.date, "Please choose a reservation date.");
            return false;
        }
        if (value < todayString) {
            showError(fields.date, "The date cannot be in the past.");
            return false;
        }
        clearError(fields.date);
        return true;
    }

    function validateGuests() {
        var value = fields.guests.value.trim();
        var number = Number(value);
        if (value === "") {
            showError(fields.guests, "Please enter the number of guests.");
            return false;
        }
        if (!Number.isInteger(number) || number < 1 || number > 30) {
            showError(fields.guests, "Guests must be a whole number from 1 to 30.");
            return false;
        }
        clearError(fields.guests);
        return true;
    }

    function validateMeal() {
        if (fields.meal.value === "") {
            showError(fields.meal, "Please select a preferred meal.");
            return false;
        }
        clearError(fields.meal);
        return true;
    }

    // ---------- 5. Check each field when the user leaves it ----------
    fields.name.addEventListener("blur", validateName);
    fields.email.addEventListener("blur", validateEmail);
    fields.phone.addEventListener("blur", validatePhone);
    fields.date.addEventListener("change", validateDate);
    fields.guests.addEventListener("blur", validateGuests);
    fields.meal.addEventListener("change", validateMeal);

    // ---------- 6. Check everything when the form is submitted ----------
    form.addEventListener("submit", function (event) {

        var results = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateDate(),
            validateGuests(),
            validateMeal()
        ];

        var allValid = results.every(function (ok) { return ok; });

        if (!allValid) {
            // Stop the form from being sent to PHP
            event.preventDefault();
            // The red messages under each field are enough, so hide the top banner
            messageBox.textContent = "";
            messageBox.className = "form-message";

            // Move the cursor to the first field with a problem
            var firstInvalid = form.querySelector(".invalid");
            if (firstInvalid) { firstInvalid.focus(); }
        }
        // If everything is valid, the form is sent to php/reserve.php
    });

    // ---------- 7. Show the result sent back by PHP ----------
    // reserve.php redirects here with ?status=success or ?status=error
    var params = new URLSearchParams(window.location.search);
    var status = params.get("status");

    if (status === "success") {
        showMessage("Thank you! Your reservation has been received. We will confirm it shortly.", "success");
        form.reset();
    } else if (status === "error") {
        showMessage("Sorry, we could not save your reservation. Please check your details and try again.", "fail");
    }

    // Remove ?status=... from the address bar so a refresh does not repeat the message
    if (status) {
        window.history.replaceState({}, document.title, window.location.pathname + "#reservation");
    }
});
