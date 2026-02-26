document.addEventListener("mousemove", function(e) {
    const parallax = document.getElementById("parallax");

    const speedparallax = 1;

    const windowWidth = window.innerWidth;
    const mouseX = e.clientX;

    const offsetparallax = (mouseX - windowWidth / 2) * speedparallax;

    parallax.style.transform = `translateX(${offsetparallax}px)`;
});
