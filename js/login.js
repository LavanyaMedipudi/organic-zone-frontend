document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Email and password are required");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            const errorMessage = await response.text();
            alert(errorMessage || "Login failed");
            return;
        }

        const data = await response.json();

        localStorage.setItem("userEmail", data.email);
        localStorage.setItem("userRole", data.role);

        if (data.role === "FARMER") {
            window.location.href = "add-product.html";
        } else {
            window.location.href = "products.html";
        }

    } catch (error) {
        console.error("Login error:", error);
        alert("Server not reachable");
    }
});

function togglePassword(inputId, eye) {
    const input = document.getElementById(inputId);

    if (input.type === "password") {
        input.type = "text";
        eye.textContent = "🙈";
    } else {
        input.type = "password";
        eye.textContent = "👁";
    }
}


