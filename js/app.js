// 1. Diccionario de contenidos para la carga dinámica
const secciones = {
    acerca: `
        <h2>Acerca de mí</h2>
        <p>Página web en construcción. Diseño y desarrollo de soluciones web modernas.</p>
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
    proyectos: `<h2>Proyectos</h2><p>Aquí se colgaran los proyectos que he completado.</p>`,
    opositar: `<h2>Opositar</h2><p>Opositar es un proceso largo y desafiante, aqui subiré mi experiencia, igual le sirge a otros.</p>`,
   recursos: `
        <h2>Recursos y Material Técnico</h2>
        <p>En esta sección comparto documentación útil, mi currículum y materiales de estudio técnico orientados a la informática corporativa y del Estado.</p>
        
        <div class="contenedor-recursos">
            <div class="tarjeta-recurso">
                <div class="info-recurso">
                    <h3>Currículum Vitae (Formato PDF)</h3>
                    <p>Historial profesional completo, tecnologías dominadas y proyectos destacados en un solo documento listo para imprimir.</p>
                </div>
                <a href="recursos/CV.pdf" download="CV_BMA_DesarrolladorWeb.pdf" class="boton-descarga">
                    Descargar CV
                </a>
            </div>

            <div class="tarjeta-recurso">
                <div class="info-recurso">
                    <h3>Temario TAI AGE - Bloque 2 (Informática Básica)</h3>
                    <p><strong>Tema 1:</strong> Representación y comunicación de la información. Elementos constitutivos, características y funciones de un sistema de información. Arquitectura de ordenadores y componentes internos de equipos microinformáticos.</p>
                </div>
                <a href="recursos/BL2Tema1.pdf" download="BL2Tema1.pdf" class="boton-descarga">
                    Descargar Tema 1
                </a>
            </div>
        </div>
    `,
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
        // Cargar sección inicial
    cargarSeccion("acerca");
});