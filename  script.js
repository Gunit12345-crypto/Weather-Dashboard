document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("login-form");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const errorMessage = document.getElementById("error-message");

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        errorMessage.textContent = "";

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        try {

            const response = await fetch("users.json");

            if (!response.ok) {
                throw new Error("Unable to load users.");
            }

            const users = await response.json();

            const validUser = users.find(user =>
                user.username === username &&
                user.password === password
            );

            if (validUser) {

                localStorage.setItem("loggedInUser", validUser.username);

                window.location.href = "dashboard.html";

            } else {

                errorMessage.textContent = "Invalid username or password.";

            }

        } catch (error) {

            errorMessage.textContent = "Something went wrong. Please try again.";

            console.error(error);

        }

    });

});