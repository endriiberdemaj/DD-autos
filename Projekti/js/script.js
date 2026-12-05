const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (password && togglePassword) {
    togglePassword.addEventListener("click", function () {
        if (password.type === "password") {
            password.type = "text";
            togglePassword.textContent = "Fshih fjalëkalimin";
        } else {
            password.type = "password";
            togglePassword.textContent = "Shfaq fjalëkalimin";
        }
    });
}
document.querySelectorAll(".formulari").forEach(function(form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");

        if (password && confirmPassword) {
            if (password.value !== confirmPassword.value) {
                alert("Fjalekalimet nuk perputhen!");
                return;
            }
        }

        alert("Formulari eshte plotesuar me sukses!");
    });
});
const slides = [
    "images/GOLF8.PNG",
    "images/TAIGO.png",
    "images/tiguan.png"
];

let currentSlide = 0;

function nextSlide() {
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    document.getElementById("sliderImage").src =
        slides[currentSlide];
}

function prevSlide() {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    document.getElementById("sliderImage").src =
        slides[currentSlide];
}