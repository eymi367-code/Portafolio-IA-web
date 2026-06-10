document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const nombre =
        document.getElementById("nombre").value.trim();

        const email =
        document.getElementById("email").value.trim();

        const mensaje =
        document.getElementById("mensaje").value.trim();

        if(nombre === ""){

            alert("Ingrese su nombre");
            return;

        }

        const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailRegex.test(email)){

            alert("Ingrese un correo válido");
            return;

        }

        if(mensaje === ""){

            alert("Ingrese un mensaje");
            return;

        }

        const asunto =
        encodeURIComponent(
            "Consulta Veterinaria"
        );

        const contenido =
        encodeURIComponent(
            `Nombre: ${nombre}

Correo: ${email}

Mensaje:
${mensaje}`
        );

        const correo =
        `mailto:clinicaveterinaria@gmail.com?subject=${asunto}&body=${contenido}`;

        window.location.href = correo;

        const modal =
        new bootstrap.Modal(
            document.getElementById("correoModal")
        );

        setTimeout(() => {

            modal.show();

        }, 1000);

        form.reset();

    });

});

/* animación suave de aparición */

const observador =
new IntersectionObserver((entradas)=>{

    entradas.forEach((entrada)=>{

        if(entrada.isIntersecting){

            entrada.target.style.opacity = "1";
            entrada.target.style.transform =
            "translateY(0px)";

        }

    });

});

document
.querySelectorAll(
".servicio-card,.team-card,.cliente-card,.contacto-card"
)
.forEach((elemento)=>{

    elemento.style.opacity="0";
    elemento.style.transform="translateY(50px)";
    elemento.style.transition="all .8s";

    observador.observe(elemento);

});