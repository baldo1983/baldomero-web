// 1. Diccionario de contenidos para la carga dinámica
const secciones = {
    acerca: `
        <h2>Acerca de mí</h2>
        <p class="profesion-destacada">Desarrollador Web Titulado | Nota Media: 8.0</p>
        
        <p>Mi camino en el desarrollo de aplicaciones web es el reflejo de mi **constancia y compromiso**. Tras perseguir la matrícula desde 2018, en 2020 logré iniciar mis estudios en DAW. Compaginar este exigente ciclo con mis obligaciones familiares y mi empleo actual ha hecho que el proceso sea de largo recorrido, pero también me ha dotado de una organización, madurez y disciplina excepcionales.</p>
        
        <p>En <strong>2026</strong> he culminado con éxito todas las asignaturas teóricas, logrando un expediente brillante con una <strong>calificación media de 8</strong>. Estoy completamente preparado y motivado para incorporarme a la Formación en Centros de Trabajo (FCT), aportando madurez laboral y un ecosistema técnico muy sólido.</p>
        
        <h3 class="subtitulo-tecnologias">Core Técnico y Tecnologías Dominadas</h3>
        
        <div class="bloque-tecnologias">
            <div class="categoria-tech">
                <h4>Desarrollo y Lenguajes</h4>
                <div class="grid-tags">
                    <span class="tag-tech">Java</span>
                    <span class="tag-tech">PHP</span>
                    <span class="tag-tech">HTML 5</span>
                    <span class="tag-tech">CSS 3</span>
                </div>
            </div>
            
            <div class="categoria-tech">
                <h4>Estructuración y Consultas XML</h4>
                <div class="grid-tags">
                    <span class="tag-tech font-mini">XML / Validadores</span>
                    <span class="tag-tech">DTD</span>
                    <span class="tag-tech">XML Schema</span>
                    <span class="tag-tech">XQuery</span>
                </div>
            </div>
            
            <div class="categoria-tech">
                <h4>Bases de Datos</h4>
                <div class="grid-tags">
                    <span class="tag-tech">MySQL</span>
                    <span class="tag-tech">ANSI SQL</span>
                    <span class="tag-tech">PL/SQL</span>
                </div>
            </div>
            
            <div class="categoria-tech">
                <h4>Despliegue y Sistemas</h4>
                <div class="grid-tags">
                    <span class="tag-tech">Tomcat</span>
                    <span class="tag-tech">Apache ANT</span>
                    <span class="tag-tech">WildFly</span>
                    <span class="tag-tech">Ubuntu Server</span>
                    <span class="tag-tech">Windows Server</span>
                    <span class="tag-tech font-mini">Hardware y Redes</span>
                </div>
            </div>
        </div>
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