const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (password && togglePassword) {
    togglePassword.addEventListener("click", function () {
        if (password.type === "password") {
            password.type = "text";
            togglePassword.textContent = "Fshih fjalekalimin";
        } else {
            password.type = "password";
            togglePassword.textContent = "Shfaq fjalekalimin";
        }
    });
}


document.querySelectorAll(".formulari").forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const pass = form.querySelector("#password");
        const confirmPass = form.querySelector("#confirmPassword");

        if (pass && confirmPass) {
            if (pass.value !== confirmPass.value) {
                alert("Fjalekalimet nuk perputhen!");
                return;
            }
        }

        alert("Formulari eshte plotesuar me sukses! Ky eshte demonstrim.");
    });
});


const slides = [
    "images/GOLF8.PNG",
    "images/TAIGO.png",
    "images/tiguan.png",
    "images/troc.png"
];

let currentSlide = 0;

function updateSlide() {
    const image = document.getElementById("sliderImage");

    if (image) {
        image.src = slides[currentSlide];
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide();
}
const kerkimi = document.getElementById("kerkimi");
const karburanti = document.getElementById("karburanti");

function filtroVeturat() {
    const emri = kerkimi.value.toLowerCase();
    const lloji = karburanti.value;

    document.querySelectorAll(".vetura").forEach(function(vetura) {
        const teksti = vetura.textContent
            .toLowerCase()
            .replaceAll("ë", "e");

        if (teksti.includes(emri.replaceAll("ë", "e")) &&
            teksti.includes(lloji)) {
            vetura.style.display = "";
        } else {
            vetura.style.display = "none";
        }
    });
}

if (kerkimi && karburanti) {
    kerkimi.addEventListener("input", filtroVeturat);
    karburanti.addEventListener("change", filtroVeturat);
}