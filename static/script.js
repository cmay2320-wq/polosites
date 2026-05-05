// Fade in page
document.body.style.opacity = 0;

window.onload = () => {
    document.body.style.transition = "1s";
    document.body.style.opacity = 1;
};

// Card hover glow
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow = "0 0 20px #00c3ff";
    });

    card.addEventListener("mouseleave", () => {
        card.style.boxShadow = "none";
    });
});