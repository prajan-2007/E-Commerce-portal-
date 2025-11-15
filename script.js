// Toggle Mobile Menu
const menuBtn = document.getElementById("menu-btn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");
});

// Registration Validation
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPass").value;
    let phone = document.getElementById("regPhone").value;
    let msg = document.getElementById("regMsg");

    if (name.length < 3) {
        msg.innerHTML = "Name must be at least 3 characters.";
        msg.style.color = "red";
        return;
    }

    if (pass.length < 6) {
        msg.innerHTML = "Password must be at least 6 characters.";
        msg.style.color = "red";
        return;
    }

    if (phone.length !== 10) {
        msg.innerHTML = "Mobile number must be 10 digits.";
        msg.style.color = "red";
        return;
    }

    msg.innerHTML = "Registration successful!";
    msg.style.color = "green";
});

// Login Validation
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("logEmail").value;
    let pass = document.getElementById("logPass").value;
    let msg = document.getElementById("logMsg");

    if (email === "" || pass === "") {
        msg.innerHTML = "Email and password are required.";
        msg.style.color = "red";
        return;
    }

    msg.innerHTML = "Login successful!";
    msg.style.color = "green";
});
