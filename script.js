// Function to show a greeting message when the user clicks the "Contact Me" button
function showGreeting() {
    alert('Thank you for visiting my portfolio! Feel free to reach out.');
}

// Add event listener to the "Contact Me" button to trigger the greeting function
document.addEventListener('DOMContentLoaded', function() {
    const contactButton = document.getElementById('contactButton');
    if (contactButton) {
        contactButton.addEventListener('click', showGreeting);
    }

    // Smooth scroll functionality
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
