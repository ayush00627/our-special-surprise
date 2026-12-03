
// =====================================
// ELEMENTS
// =====================================

const music = document.getElementById("bgMusic");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");
const page5 = document.getElementById("page5");

const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");


// =====================================
// MUSIC
// =====================================

music.volume = 0.3;

music.play().catch(() => {
    console.log("Waiting for user interaction.");
});

document.addEventListener("click", function startMusic() {
    if (music.paused) {
        music.play().catch(() => {});
    }
}, { once: true });


// =====================================
// PAGE NAVIGATION
// =====================================
let currentPage = 1;

function sayYes() {
    page1.classList.add("hidden");
    page2.classList.remove("hidden");
    currentPage = 2;
}

function showPage3() {
    page2.classList.add("hidden");
    page3.classList.remove("hidden");
    currentPage = 3;
}

function sayGoAhead() {
    page3.classList.add("hidden");
    page4.classList.remove("hidden");
    currentPage = 4;
    showSlide();
}

function showMyMessage() {
    page4.classList.add("hidden");
    page5.classList.remove("hidden");
    currentPage = 5;
}

// PAGE 1 -> PAGE 2

function sayYes() {

    if (currentPage !== 1) return;

    page1.classList.add("hidden");
    page2.classList.remove("hidden");

    currentPage = 2;

    for (let i = 0; i < 25; i++) {
        createHeartBurst();
    }
}


// PAGE 2 -> PAGE 3

function showPage3() {

    if (currentPage !== 2) return;

    page2.classList.add("hidden");
    page3.classList.remove("hidden");

    currentPage = 3;
}


// =====================================
// NO BUTTON
// =====================================

const noMessages = [
    "Are you sure? 🥺",
    "Think again! 💗",
    "Please trust me! 🙈",
    "Don't click No! 😭",
    "Try Yes instead! ❤️"
];

let messageIndex = 0;

function moveNoButton() {

    const maxX = Math.max(
        0,
        window.innerWidth - noBtn.offsetWidth - 20
    );

    const maxY = Math.max(
        0,
        window.innerHeight - noBtn.offsetHeight - 20
    );

    noBtn.style.position = "fixed";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";

    result.textContent = noMessages[messageIndex];

    messageIndex = (messageIndex + 1) % noMessages.length;
}

noBtn.addEventListener("mouseenter", moveNoButton);


// =====================================
// FLOATING HEARTS
// =====================================

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.textContent = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 9000);
}


// =====================================
// HEART BURST
// =====================================

function createHeartBurst() {

    const heart = document.createElement("div");

    heart.classList.add("heart-burst");
    heart.textContent = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 80 + "vh";

    heart.style.setProperty(
        "--x",
        (Math.random() - 0.5) * 250 + "px"
    );

    heart.style.setProperty(
        "--y",
        (Math.random() - 0.5) * 250 + "px"
    );

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1800);
}

setInterval(createHeart, 300);


// =====================================
// PAGE 3 - POPUP
// =====================================

function showThinkPopup() {

    if (currentPage !== 3) return;

    document.getElementById("thinkPopup")
        .classList.remove("hidden");
}

function closeThinkPopup() {

    document.getElementById("thinkPopup")
        .classList.add("hidden");
}


// =====================================
// PAGE 3 -> PAGE 4
// =====================================

function sayGoAhead() {

    if (currentPage !== 3) return;

    page3.classList.add("hidden");
    page4.classList.remove("hidden");

    currentPage = 4;

    showSlide();
}


// =====================================
// PAGE 4 - PHOTO SLIDESHOW
// =====================================

const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg"
];

let currentSlide = 0;

const memoryImage = document.getElementById("memoryImage");
const slideCounter = document.getElementById("slideCounter");
const memoryDots = document.getElementById("memoryDots");


function showSlide() {

    memoryImage.src = photos[currentSlide];

    slideCounter.textContent =
        `${currentSlide + 1} / ${photos.length}`;

    // Update dots
    const dots = memoryDots.querySelectorAll("button");

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            "active",
            index === currentSlide
        );
    });
}


// Create slideshow dots

photos.forEach((photo, index) => {

    const dot = document.createElement("button");

    dot.type = "button";
    dot.textContent = "●";
    dot.setAttribute("aria-label", `Show photo ${index + 1}`);

    dot.addEventListener("click", () => {
        if (currentPage !== 4) return;

        currentSlide = index;
        showSlide();
    });

    memoryDots.appendChild(dot);
});


// Next and previous buttons

function changeSlide(direction) {

    if (currentPage !== 4) return;

    currentSlide =
        (currentSlide + direction + photos.length) % photos.length;

    showSlide();
}


// Swipe support for mobile

let touchStartX = 0;

const slideshow = document.querySelector(".slideshow");

slideshow.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

slideshow.addEventListener("touchend", (event) => {

    const touchEndX = event.changedTouches[0].screenX;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) > 50) {
        changeSlide(difference > 0 ? 1 : -1);
    }

}, { passive: true });


// =====================================
// PAGE 4 -> PAGE 5
// =====================================

function showMyMessage() {

    if (currentPage !== 4) return;

    page4.classList.add("hidden");
    page5.classList.remove("hidden");

    currentPage = 5;
}

function acceptLove() {

    if (currentPage !== 5) return;

    page5.classList.add("hidden");
    document.getElementById("page6").classList.remove("hidden");

    currentPage = 6;

    for (let i = 0; i < 30; i++) {
        createHeartBurst();
    }
}


// =====================================
// INITIALIZE
// =====================================

showSlide();
