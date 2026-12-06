
// ========================================
// LA VIE D'ÈRIA - PHP ADMIN AUTHENTICATION
// ========================================

const loginForm = document.querySelector("#admin-login-form");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.querySelector("#admin-email").value.trim();

        const password = document.querySelector("#admin-password").value;

        const message = document.querySelector("#login-error");

        message.textContent = "";

        try {

            const response = await fetch("api/admin-login.php", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                credentials: "same-origin",

                body: JSON.stringify({
                    email: email,
                    password: password
                })

            });

            const result = await response.json();

            if (!response.ok || !result.success) {

                message.textContent = result.message || "Login failed.";

                return;

            }

            window.location.href = "admin.php";

        } catch (error) {

            message.textContent = "Unable to connect to the server.";

            console.error(error);

        }

    });

}

