document.addEventListener("DOMContentLoaded", () => {
    console.log("Web app loaded successfully!");

    // Smooth scroll for nav links
    const links = document.querySelectorAll('nav ul li a');
    links.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(link.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
        });
    });
});
