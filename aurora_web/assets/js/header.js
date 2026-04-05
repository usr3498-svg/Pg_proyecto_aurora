// function to load an HTML component into a container
async function loadComponent(id, file) {
    const element = document.getElementById(id); // search for the container by id
    if (!element) return; // if it doesn´t exist, exit

    const response = await fetch(file); // load the HTML file
    const html = await response.text(); // convert the response to text
    element.innerHTML = html; // Insert the HTML in the container
}

// load the header
loadComponent("header", "./components/header.html");

// Optional: mark the current page in the menu
window.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('#main_navigation_pages a');
    links.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add('active');
        }
    });
});