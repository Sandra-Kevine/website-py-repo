document.addEventListener("DOMContentLoaded", function() {
    const yearElement = document.getElementById("year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const form = document.querySelector(".contact-form");
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            const button = form.querySelector("button");
            const originalText = button.textContent;
            button.textContent = "Message sent";
            button.disabled = true;

            setTimeout(function() {
                button.textContent = originalText;
                button.disabled = false;
                form.reset();
            }, 1800);
        });
    }
});