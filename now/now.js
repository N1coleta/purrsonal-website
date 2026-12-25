async function loadNav() {
    const navTarget = document.getElementById("site-nav");
    if (!navTarget) return;

    const response = await fetch("nav.html");
    navTarget.innerHTML = await response.text();
}

loadNav();