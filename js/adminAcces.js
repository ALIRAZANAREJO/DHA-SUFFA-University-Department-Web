
// ==========================================
// DSU ADMIN ACCESS SYSTEM
// Frontend demonstration only
// ==========================================


// Default administrator password
const DEFAULT_ADMIN_PASSWORD = "ali786";


// Get saved password
function getAdminPassword() {

    return localStorage.getItem("dsuAdminPassword")
        || DEFAULT_ADMIN_PASSWORD;

}


// Open login popup
const adminAccessBtn = document.getElementById("adminAccessBtn");

adminAccessBtn.addEventListener("click", function(event) {

    event.preventDefault();

    document.getElementById("adminLoginOverlay")
        .classList.add("active");

});


// Close popup
document.getElementById("closeAdminLogin")
    .addEventListener("click", function() {

        document.getElementById("adminLoginOverlay")
            .classList.remove("active");

    });


// Close when clicking outside
document.getElementById("adminLoginOverlay")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            this.classList.remove("active");
        }

    });


// ==========================================
// ADMIN LOGIN
// ==========================================

document.getElementById("adminLoginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let password = document.getElementById("adminPassword").value;

        let message = document.getElementById("adminLoginMessage");


        if (password === getAdminPassword()) {

            message.style.color = "green";

            message.textContent = "Login successful! Opening dashboard...";

            // Open admin dashboard
            window.location.href = "Dashboard.html";

        } else {

            message.style.color = "red";

            message.textContent = "Incorrect password! Please try again.";

        }

    });


// ==========================================
// SHOW CHANGE PASSWORD FORM
// ==========================================

document.getElementById("showChangePassword")
    .addEventListener("click", function() {

        document.getElementById("adminLoginForm").hidden = true;

        this.hidden = true;

        document.getElementById("changePasswordForm").hidden = false;

        document.getElementById("adminLoginMessage").textContent = "";

    });


// Back to login
document.getElementById("backToLogin")
    .addEventListener("click", function() {

        document.getElementById("changePasswordForm").hidden = true;

        document.getElementById("adminLoginForm").hidden = false;

        document.getElementById("showChangePassword").hidden = false;

    });


// ==========================================
// CHANGE ADMIN PASSWORD
// ==========================================

document.getElementById("changePasswordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let currentPassword =
            document.getElementById("currentAdminPassword").value;

        let newPassword =
            document.getElementById("newAdminPassword").value;

        let confirmPassword =
            document.getElementById("confirmAdminPassword").value;


        // Check current password
        if (currentPassword !== getAdminPassword()) {

            alert("Current password is incorrect!");

            return;

        }


        // Check password length
        if (newPassword.length < 6) {

            alert("New password must contain at least 6 characters.");

            return;

        }


        // Confirm new password
        if (newPassword !== confirmPassword) {

            alert("New passwords do not match!");

            return;

        }


        // Save new password
        localStorage.setItem(
            "dsuAdminPassword",
            newPassword
        );


        alert("Administrator password changed successfully!");


        // Reset forms
        this.reset();

        this.hidden = true;

        document.getElementById("adminLoginForm").hidden = false;

        document.getElementById("showChangePassword").hidden = false;

    });
