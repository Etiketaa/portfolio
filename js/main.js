document.addEventListener('DOMContentLoaded', function() {

    // --- SMOOTH SCROLL FOR NAV LINKS ---
    document.querySelectorAll('.nav-menu a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- FADE-IN ANIMATION ON SCROLL ---
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('visible');
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- ADD SHADOW TO HEADER ON SCROLL ---
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // --- CONTACT FORM SUBMISSION (FORMSPREE) ---
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', async function(event) {
            event.preventDefault();
            const status = document.getElementById('form-status');
            const data = new FormData(form);

            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    status.innerHTML = "¡Gracias por tu mensaje! Te responderé pronto.";
                    status.style.color = 'var(--primary-color)';
                    form.reset();
                } else {
                    const responseData = await response.json();
                    if (responseData.hasOwnProperty('errors')) {
                        status.innerHTML = responseData.errors.map(error => error.message).join(", ");
                    } else {
                        status.innerHTML = "Oops! Hubo un problema al enviar tu formulario.";
                    }
                    status.style.color = '#dc3545'; // Un color de error
                }
            } catch (error) {
                status.innerHTML = "Oops! Hubo un problema de conexión.";
                status.style.color = '#dc3545';
            }
        });
    }

    // --- ADD FADE-IN CLASS TO ELEMENTS FOR ANIMATION ---
    // Selecciona todas las secciones y algunos elementos específicos para animar
    const elementsToAnimate = document.querySelectorAll('section > .container > *, .project-card, .service-item, .about-container > *, .contact-wrapper > *');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
    });

});
