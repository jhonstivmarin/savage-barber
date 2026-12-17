// ============== Cerrar el menú del celular al tocar un link ==========
const menu = document.getElementById('menu');
const linksMenu = document.querySelectorAll('#menu .nav-link');

linksMenu.forEach((link) => {
    link.addEventListener('click', () => {
        const menuBootstrap = bootstrap.Collapse.getInstance(menu);

        if (menuBootstrap) {
            menuBootstrap.hide();
        }
    });
});


// ========= Animación al hacer scroll ==========
const elementosRevelar = document.querySelectorAll('.revelar');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.15 });

elementosRevelar.forEach((elemento) => {
    observador.observe(elemento);
});