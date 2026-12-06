
// ========================================
// LA VIE D'ÈRIA - ADMIN AUTHENTICATION
// ========================================

// Kredencialet demonstrative të administratorit
const adminEmail = "admin@laviederia.com";
const adminPassword = "LaVieAdmin2026!";

// Kontrollojmë nëse jemi në faqen e Login
const loginForm = document.getElementById("admin-login-form");

if (loginForm) {

    // Nëse administratori është identifikuar më parë
    if (sessionStorage.getItem("lavieAdminLoggedIn") === "true") {
        window.location.href = "admin.html";
    }

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("admin-email").value.trim();
        const password = document.getElementById("admin-password").value;

        const errorMessage = document.getElementById("login-error");

        // Kontrollojmë kredencialet
        if (email === adminEmail && password === adminPassword) {

            sessionStorage.setItem("lavieAdminLoggedIn", "true");

            errorMessage.textContent = "";

            window.location.href = "admin.html";

        } else {

            errorMessage.textContent =
                "Incorrect email or password. Please try again.";
        }

    });
}


// ========================================
// MBROJTJA E ADMIN PANEL
// ========================================

if (window.location.pathname.endsWith("/admin.html") ||
    window.location.pathname === "admin.html") {

    if (sessionStorage.getItem("lavieAdminLoggedIn") !== "true") {

        window.location.replace("admin-login.html");

    } else {

        // Krijojmë butonin Logout
        const sidebar = document.querySelector(".admin-sidebar");

        if (sidebar && !document.getElementById("admin-logout-btn")) {

            const logoutButton = document.createElement("button");

            logoutButton.id = "admin-logout-btn";
            logoutButton.textContent = "LOG OUT";

            logoutButton.className = "admin-logout-btn";

            sidebar.appendChild(logoutButton);

            logoutButton.addEventListener("click", function() {

                sessionStorage.removeItem("lavieAdminLoggedIn");

                window.location.replace("admin-login.html");

            });
        }
    }
}
