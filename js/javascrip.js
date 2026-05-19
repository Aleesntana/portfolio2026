window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    // "Si el scroll es mayor a 20, pon la clase 'abajo', si no, quítala"
    header.classList.toggle("abajo", window.scrollY > 20);
});