
function updateClock() {
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();

    // Calculate hand angles
    const hourAngle = (hours % 12) * 30 + minutes * 0.5;
    const minuteAngle = minutes * 6 + seconds * 0.1;
    const secondAngle = seconds * 6 + milliseconds * 0.006;

    // Move clock hands
    document.getElementById("hourHand").style.transform =
        `translateX(-50%) rotate(${hourAngle}deg)`;

    document.getElementById("minuteHand").style.transform =
        `translateX(-50%) rotate(${minuteAngle}deg)`;

    document.getElementById("secondHand").style.transform =
        `translateX(-50%) rotate(${secondAngle}deg)`;

    // Display current date
    const dateOptions = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", dateOptions);
}

// Light and dark theme
function toggleTheme() {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    document.getElementById("themeBtn").textContent =
        isLight ? "🌙 Dark Mode" : "☀️ Light Mode";
}

// Update clock smoothly
function startClock() {
    updateClock();
    requestAnimationFrame(startClock);
}

startClock();
