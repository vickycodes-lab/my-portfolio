function showMsg() {
    alert("Welcome to my portfolio 🚀");
}

const toggle = document.getElementById("darkToggle");

toggle.onclick = () => {
    document.body.classList.toggle("dark");
};

const menu = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");

menu.onclick = () => {
    navLinks.classList.toggle("active");
};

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