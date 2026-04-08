// ✅ Welcome Button
function showMsg() {
    alert("Welcome to my portfolio 🚀");
}

// ✅ Dark Mode Toggle
const toggle = document.getElementById("darkToggle");

if (toggle) {
    toggle.onclick = () => {
        document.body.classList.toggle("dark");
    };
}

// ✅ Mobile Menu Toggle
const menu = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");

if (menu && navLinks) {
    menu.onclick = () => {
        navLinks.classList.toggle("active");
    };
}

// ✅ Auto close menu after click (mobile UX fix)
document.querySelectorAll("nav ul li a").forEach(link => {
    link.onclick = () => {
        navLinks.classList.remove("active");
    };
});

// ✅ Scroll Animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(sec => {
    sec.classList.add("hidden");
    observer.observe(sec);
});

// ✅ Typing Effect
const text = ["Frontend Developer", "Web Designer", "JavaScript Lover 💻"];
let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

const typingEl = document.getElementById("typing");

function typeEffect() {
    if (!typingEl) return;

    currentText = text[i];

    if (!isDeleting) {
        typingEl.innerHTML = currentText.substring(0, j++);
    } else {
        typingEl.innerHTML = currentText.substring(0, j--);
    }

    if (!isDeleting && j === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1000);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % text.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

// ✅ Certificate Modal
function openModal(img) {
    const modal = document.getElementById("imgModal");
    const modalImg = document.getElementById("modalImg");

    if (modal && modalImg) {
        modal.style.display = "block";
        modalImg.src = img.src;
    }
}

function closeModal() {
    const modal = document.getElementById("imgModal");
    if (modal) {
        modal.style.display = "none";
    }
}

// ESC key close modal
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});

// ⭐ Rating System
let rating = 0;

function setRating(r) {
    rating = r;

    const stars = document.querySelectorAll(".stars span");

    stars.forEach((star, index) => {
        if (index < r) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });
}

// 📩 Submit Feedback
function submitFeedback(e) {
    e.preventDefault();

    if (rating === 0) {
        alert("Please select rating ⭐");
        return;
    }

    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;

    const feedback = {
        name,
        message,
        rating,
        date: new Date().toLocaleString()
    };

    let data = JSON.parse(localStorage.getItem("feedbacks")) || [];
    data.push(feedback);
    localStorage.setItem("feedbacks", JSON.stringify(data));

    displayFeedback();

    alert("Feedback saved 🙌");

    // reset form + stars
    e.target.reset();
    rating = 0;
    document.querySelectorAll(".stars span").forEach(star => {
        star.classList.remove("active");
    });

    // smooth scroll to feedback list
    document.getElementById("feedbackList").scrollIntoView({
        behavior: "smooth"
    });
}

// 📋 Display Feedback
function displayFeedback() {
    const list = document.getElementById("feedbackList");
    list.innerHTML = "";

    let data = JSON.parse(localStorage.getItem("feedbacks")) || [];

    data.forEach(fb => {
        const div = document.createElement("div");
        div.classList.add("feedback-item");

        div.innerHTML = `
            <strong>${fb.name}</strong>
            <p>${"⭐".repeat(fb.rating)}</p>
            <small>${fb.date}</small>
            <p>${fb.message}</p>
        `;

        list.appendChild(div);
    });
}

// load on start
displayFeedback();