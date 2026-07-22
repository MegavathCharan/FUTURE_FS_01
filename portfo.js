const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");


menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("show")) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

});
navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    });

});

const sections = document.querySelectorAll("section");


window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navItems.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});

const scrollTopBtn =
    document.getElementById("scroll-top");


window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});
scrollTopBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

const contactForm =
    document.getElementById("contact-form");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();


    const email =
        document.getElementById("email").value.trim();


    const subject =
        document.getElementById("subject").value.trim();


    const message =
        document.getElementById("message").value.trim();


    const mailBody =

        "Hello Charan,\n\n" +

        "Name: " + name + "\n" +

        "Email: " + email + "\n\n" +

        "Message:\n" + message;


    const mailtoLink =

        "mailto:charanmegavath336@gmail.com" +

        "?subject=" +

        encodeURIComponent(subject) +

        "&body=" +

        encodeURIComponent(mailBody);


    window.location.href = mailtoLink;

});

const yearElement =
    document.getElementById("year");
yearElement.textContent =
    new Date().getFullYear();
const profileImage =
    document.querySelector(".profile-image");


profileImage.addEventListener("error", function () {

    console.error(
        "Image not found. Check this path: images/charan-profile.png"
    );

});