
/* =================================
   NASEEBULLAH - MAIN JAVASCRIPT
================================= */

// Initialize AOS animations
AOS.init({
    duration: 900,
    once: true,
    offset: 80,
    easing: 'ease-out-cubic'
});


// Dynamic footer year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Contact form - WhatsApp integration
$(document).ready(function () {

    $("#contactForm").on("submit", function (e) {

        e.preventDefault();

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const subject = $("#subject").val().trim();
        const message = $("#message").val().trim();

        if (!name || !email || !subject || !message) {
            alert("Please complete all fields.");
            return;
        }

        const whatsappNumber = "923180032697";

        const whatsappMessage =
            `Hello NaseebUllah!

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

        this.reset();
    });


    // Close mobile menu after clicking a navigation link
    $(".navbar-nav .nav-link").on("click", function () {

        const navbar = document.getElementById("navbarNav");

        if (navbar.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbar).hide();
        }

    });

});
