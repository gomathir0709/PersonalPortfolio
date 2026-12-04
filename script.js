const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message has been submitted successfully.");

    contactForm.reset();
});
