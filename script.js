
const password = document.getElementById("password");
const progress = document.getElementById("progress");
const strength = document.getElementById("strength");
const toggle = document.getElementById("toggle");

const checks = {
    length: document.getElementById("length"),
    uppercase: document.getElementById("uppercase"),
    lowercase: document.getElementById("lowercase"),
    number: document.getElementById("number"),
    special: document.getElementById("special")
};

password.addEventListener("input", () => {

    const value = password.value;

    const rules = [
        value.length >= 8,
        /[A-Z]/.test(value),
        /[a-z]/.test(value),
        /[0-9]/.test(value),
        /[^A-Za-z0-9]/.test(value)
    ];

    const names = Object.keys(checks);

    let score = 0;

    rules.forEach((passed, index) => {
        if (passed) {
            score++;
            checks[names[index]].textContent =
                "✔ " + checks[names[index]].textContent.slice(2);
            checks[names[index]].classList.add("valid");
        } else {
            checks[names[index]].textContent =
                "✖ " + checks[names[index]].textContent.slice(2);
            checks[names[index]].classList.remove("valid");
        }
    });

    const percentage = (score / 5) * 100;

    progress.style.width = percentage + "%";

    if (value.length === 0) {
        strength.textContent = "Password Strength: None";
        progress.style.background = "#ddd";
    } else if (score <= 2) {
        strength.textContent = "Password Strength: Weak";
        progress.style.background = "red";
    } else if (score === 3) {
        strength.textContent = "Password Strength: Medium";
        progress.style.background = "orange";
    } else if (score === 4) {
        strength.textContent = "Password Strength: Strong";
        progress.style.background = "#2196f3";
    } else {
        strength.textContent = "Password Strength: Very Strong";
        progress.style.background = "green";
    }
});

toggle.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "Hide";
    } else {
        password.type = "password";
        toggle.textContent = "Show";
    }
});
