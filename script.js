// Welcome button interaction

const welcomeButton = document.querySelector(".home-text .btn");

welcomeButton.addEventListener("click", function() {
    console.log("Welcome to Winnifred's portfolio!");
});


// Contact form interaction

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    contactForm.reset();

});