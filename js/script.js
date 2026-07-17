// script.js - Elegant Interactive Features for Salvatore Chavez Showcase Page

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation & Sticky Header
    const header = document.querySelector('.header');
    const nav = document.querySelector('.nav');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }

    // Close Mobile Menu on Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                icon.className = 'fas fa-bars';
            }
        });
    });

    // 2. Scroll Spy (Active Nav Link on Scroll)
    const sections = document.querySelectorAll('section, header.hero');

    function activeMenu() {
        let len = sections.length;
        while (--len && window.scrollY + 120 < sections[len].offsetTop) { }
        navLinks.forEach(lt => lt.classList.remove('active'));

        let activeId = sections[len].getAttribute('id');
        if (!activeId && sections[len].classList.contains('hero')) {
            activeId = 'inicio';
        }

        if (activeId) {
            const activeLink = document.querySelector(`.nav-link[href="#${activeId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }

    activeMenu();
    window.addEventListener('scroll', activeMenu);


    // 5. Contact Form Submission Handling
    const contactForm = document.getElementById('contact-form');
    const formSuccessState = document.getElementById('form-success-state');

    if (contactForm && formSuccessState) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.submit-btn');
            const btnText = submitBtn?.querySelector('.btn-text');
            const formData = new FormData(contactForm);

            submitBtn?.classList.add('loading');
            if (btnText) {
                btnText.textContent = 'Enviando...';
            }

            try {
                const response = await fetch(contactForm.action, {
                    method: contactForm.method.toUpperCase(),
                    headers: {
                        'Accept': 'application/json'
                    },
                    body: formData
                });

                if (response.ok) {
                    contactForm.style.display = 'none';
                    formSuccessState.style.display = 'flex';
                    contactForm.reset();

                    const actionBtn = document.getElementById('success-action-btn');
                    if (actionBtn) {
                        const mailtoUrl = `mailto:Chavezfeblessalvatore@gmail.com?subject=${encodeURIComponent(formData.get('subject') || 'Mensaje desde la web')}&body=${encodeURIComponent("Hola Salvatore, mi nombre es " + (formData.get('name') || '') + " (" + (formData.get('email') || '') + ").\n\n" + (formData.get('message') || ''))}`;

                        actionBtn.addEventListener('click', () => {
                            window.location.href = mailtoUrl;
                        });
                    }
                } else {
                    throw new Error('No se pudo enviar el mensaje');
                }
            } catch (error) {
                console.error('Error sending form:', error);
                alert('No se pudo enviar el mensaje. Inténtalo de nuevo.');
            } finally {
                submitBtn?.classList.remove('loading');
                if (btnText && contactForm.style.display !== 'none') {
                    btnText.textContent = 'Enviar Mensaje';
                }
            }
        });
    }

    // 6. Scroll Reveal Observer (Cinematic Staggered Reveal)
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -8% 0px', // Trigger slightly before the element fully enters
        threshold: 0.08
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;

                if (target.classList.contains('reveal-group')) {
                    const items = target.querySelectorAll('.reveal-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('reveal-active');
                        }, index * 120); // Elegant 120ms staggered delay
                    });
                }

                target.classList.add('reveal-active');
                observer.unobserve(target); // Reveal only once for performance
            }
        });
    }, revealOptions);

    // Register all elements to be observed
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom, .reveal-3d, .reveal-group').forEach(el => {
        revealObserver.observe(el);
    });
});
document.addEventListener("DOMContentLoaded", () => {
            const videoCards = document.querySelectorAll("[data-video-card]");

            videoCards.forEach((card) => {
                const video = card.querySelector(".portfolio-video");

                // Protección: Deshabilitar el menú del clic derecho sobre el video para mitigar la opción de descarga básica
                video.addEventListener("contextmenu", (e) => {
                    e.preventDefault();
                });

                // 1. Hover: Reproducir en silencio (Muted)
                card.addEventListener("mouseenter", () => {
                    if (!card.classList.contains("active-play")) {
                        video.muted = true;
                        video.play().catch(error => {
                            console.log("Autoreproducción prevenida por el navegador en hover.");
                        });
                    }
                });

                // 2. MouseLeave: Pausar y restablecer (si no está reproduciéndose en pantalla completa)
                card.addEventListener("mouseleave", () => {
                    if (!card.classList.contains("active-play")) {
                        video.pause();
                        video.currentTime = 0;
                    }
                });

                // 3. Click: Solicitar Pantalla Completa, activar sonido y controles nativos
                card.addEventListener("click", () => {
                    card.classList.add("active-play");
                    video.muted = false;
                    video.controls = true;

                    // Método adaptado a múltiples navegadores para solicitar pantalla completa
                    if (video.requestFullscreen) {
                        video.requestFullscreen();
                    } else if (video.mozRequestFullScreen) { /* Firefox */
                        video.mozRequestFullScreen();
                    } else if (video.webkitRequestFullscreen) { /* Chrome, Safari y Opera */
                        video.webkitRequestFullscreen();
                    } else if (video.msRequestFullscreen) { /* IE/Edge */
                        video.msRequestFullscreen();
                    }

                    video.play().catch(err => {
                        console.log("Error al intentar reproducir el video en pantalla completa:", err);
                    });
                });
            });

            // 4. Detector de salida de pantalla completa
            // Cuando el usuario sale del modo de pantalla completa, se restauran el volumen, los controles y el estado de la tarjeta
            const handleFullscreenExit = () => {
                const isFullscreen = document.fullscreenElement || 
                                     document.webkitFullscreenElement || 
                                     document.mozFullScreenElement || 
                                     document.msFullscreenElement;

                if (!isFullscreen) {
                    videoCards.forEach(card => {
                        if (card.classList.contains("active-play")) {
                            const video = card.querySelector(".portfolio-video");
                            video.pause();
                            video.controls = false;
                            video.muted = true;
                            video.currentTime = 0; // Opcional: regresa el video al inicio al cerrar
                            card.classList.remove("active-play");
                        }
                    });
                }
            };

            // Escuchar cambios de estado de pantalla completa en diferentes navegadores
            document.addEventListener("fullscreenchange", handleFullscreenExit);
            document.addEventListener("webkitfullscreenchange", handleFullscreenExit);
            document.addEventListener("mozfullscreenchange", handleFullscreenExit);
            document.addEventListener("MSFullscreenChange", handleFullscreenExit);
});

// ==========================================
// PROTECCIÓN DE SEGURIDAD (ANTI-INSPECCIÓN)
// ==========================================
(function () {
    // 1. Deshabilitar Menú Contextual (Clic Derecho) en toda la página
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    // 2. Deshabilitar Atajos de Teclado del Navegador (F12, Ctrl+Shift+I, etc.)
    document.addEventListener('keydown', (e) => {
        // Bloquear F12
        if (e.key === 'F12') {
            e.preventDefault();
            return false;
        }
        // Bloquear Ctrl + Shift + I (Inspector)
        // Bloquear Ctrl + Shift + J (Consola)
        // Bloquear Ctrl + Shift + C (Seleccionar Elemento)
        if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
            e.preventDefault();
            return false;
        }
        // Bloquear Ctrl + U (Ver Código Fuente)
        // Bloquear Ctrl + S (Guardar Página)
        if (e.ctrlKey && (e.key === 'U' || e.key === 'u' || e.key === 'S' || e.key === 's')) {
            e.preventDefault();
            return false;
        }
    });

    // 3. Bucle debugger (Detiene la ejecución del script si abren DevTools)
    const startAntiDebug = () => {
        function check() {
            function debug(i) {
                if (("" + i / i).length !== 1 || i % 20 === 0) {
                    (function () {}).constructor("debugger")();
                } else {
                    (function () {}).constructor("debugger")();
                }
                debug(++i);
            }
            try {
                debug(0);
            } catch (e) {
                setTimeout(check, 1000);
            }
        }
        check();
    };

    // Iniciar bucle de debugger para congelar la pestaña si las herramientas están abiertas
    setInterval(startAntiDebug, 1000);

    // 4. Ocultar contenido si se abren las herramientas de desarrollo
    const threshold = 200;
    setInterval(() => {
        const widthThreshold = window.outerWidth - window.innerWidth > threshold;
        const heightThreshold = window.outerHeight - window.innerHeight > threshold;
        
        if (widthThreshold || heightThreshold) {
            // Ocultar body para que no puedan inspeccionar ni tomar capturas de pantalla de los elementos
            document.body.innerHTML = `
                <div style="
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    background-color: #050505;
                    color: #dfb15b;
                    font-family: 'Montserrat', sans-serif;
                    text-align: center;
                    padding: 20px;
                    box-sizing: border-box;
                    z-index: 999999;
                ">
                    <h1 style="font-size: 32px; margin-bottom: 15px;">Acceso Protegido</h1>
                    <p style="font-size: 18px; color: #a3a3a3; max-width: 500px;">
                        Las herramientas de desarrollo están deshabilitadas en esta página para proteger los derechos de autor del contenido audiovisual.
                    </p>
                </div>
            `;
        }
    }, 1000);
})();
