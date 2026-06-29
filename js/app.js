// 1. Diccionario de contenidos para la carga dinámica
const secciones = {
    acerca: `
        <h2>Acerca de mí</h2>
        <p>Hola, soy BMA. Desarrollador web enfocado en crear soluciones digitales eficientes, accesibles y con un diseño adaptable a cualquier dispositivo.</p>
    `,
    formacion: `
        <h2>Formación Académica y Certificaciones</h2>
        <ul class="lista-formacion">
            <li><span class="año">2001-2003</span> Desarrollo de Aplicaciones Web</li>
            <li><span class="año">2015</span> Certificación B1 de Inglés</li>
            <li><span class="año">2016</span> Las nuevas tecnologías de la información y comunicación aplicadas a la administración pública - Universidad Rey Juan Carlos</li>
            <li><span class="año">2016</span> Gestión administrativa en el ámbito sanitario - Universidad Rey Juan Carlos</li>
            <li><span class="año">2018</span> Las TIC en el ámbito sanitario</li>
            <li><span class="año">2020</span> Firma electrónica</li>
            <li><span class="año">2026</span> Desarrollo de Aplicaciones Web (A falta de FCT)</li>
        </ul>
    `,
    proyectos: `<h2>Proyectos</h2><p>Espacio destinado a mostrar mis últimos despliegues y repositorios de código.</p>`,
    opositar: `<h2>Opositar</h2><p>Contenido relacionado con mis metas, constancia y preparación en el ámbito público.</p>`,
    recursos: `<h2>Recursos</h2><p>Herramientas, documentación y enlaces útiles para el desarrollo web.</p>`
};

// 2. Control del enrutamiento y eventos
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenido-dinamico");
    const enlaces = document.querySelectorAll(".enlace-nav");

    enlaces.forEach(enlace => {
        enlace.addEventListener("click", (e) => {
            e.preventDefault(); // Evita que la página salte o recargue

            // Gestionar estado activo visual en el menú
            enlaces.forEach(el => el.classList.remove("active"));
            enlace.classList.add("active");

            // Obtener la sección solicitada mediante el atributo data
            const seccionClave = enlace.getAttribute("data-seccion");
            const nuevoContenido = secciones[seccionClave] || `<h2>404</h2><p>Sección no encontrada.</p>`;

            // Aplicar efecto suave
            // Quitamos la clase de animación si ya existía para poder reiniciar el ciclo
            contenedor.classList.remove("fade-in");
            
            // Forzar un pequeño reflow en el navegador para que detecte el reinicio de la animación
            void contenedor.offsetWidth; 

            // Inyectar el HTML y activar la animación
            contenedor.innerHTML = nuevoContenido;
            contenedor.classList.add("fade-in");
        });
    });
});