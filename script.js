/**
 * TrakenTD Website JavaScript
 * Handles interactive elements, animations, and functionality
 */

// Loading Screen Control
window.addEventListener('load', function() {
    // Asegurar que la página comience desde arriba
    window.scrollTo(0, 0);
    
    // Initialize loading screen
    const loadingScreen = document.getElementById('loading-screen');
    const loadingVideo = document.getElementById('loading-video');
    
    // Hide loading screen after video ends or max 5 seconds
    loadingVideo.addEventListener('ended', hideLoadingScreen);
    
    // Fallback in case video doesn't load or end properly
    setTimeout(hideLoadingScreen, 5000);
    
    function hideLoadingScreen() {
        // Remove event listeners to prevent multiple calls
        loadingVideo.removeEventListener('ended', hideLoadingScreen);
        
        // Fade out loading screen
        loadingScreen.style.opacity = '0';
        
        // Hide completely after transition
        setTimeout(function() {
            loadingScreen.style.display = 'none';
        }, 1000);
    }
});

// Asegurar que la página siempre comience desde arriba al cargar
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', function() {
    // Forzar scroll al inicio solo en carga inicial
    window.scrollTo(0, 0);
    
    // Initialize all components
    initParticles();
    initNavigation();
    initBadgeCarousel();
    initClipsFilter();
    initClipModal();
    initCopyButtons();
    initFormValidation();
    initLazyLoading();
    initScrollAnimations();
});

// Particles.js initialization
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 100,
                    density: {
                        enable: true,
                        value_area: 1000
                    }
                },
                color: {
                    value: ["#8a4fff", "#00ffd1", "#ff3c78"]
                },
                shape: {
                    type: ["circle", "triangle", "polygon"],
                    stroke: {
                        width: 0,
                        color: "#000000"
                    },
                },
                opacity: {
                    value: 0.6,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1.5,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#7b61ff",
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Mobile navigation
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isNavToggle = event.target.closest('.nav-toggle');
        const isNavMenu = event.target.closest('.nav-menu');
        
        if (!isNavToggle && !isNavMenu) {
            navMenu.classList.remove('active');
        }
    });

    // Add active class to nav links based on scroll position
    let isScrolling = false;
    window.addEventListener('scroll', function() {
        if (!isScrolling) {
            isScrolling = true;
            
            // Usar requestAnimationFrame para optimizar el rendimiento
            window.requestAnimationFrame(function() {
                const scrollPosition = window.scrollY;
                
                document.querySelectorAll('section').forEach(section => {
                    const sectionTop = section.offsetTop - 100;
                    const sectionHeight = section.offsetHeight;
                    const sectionId = section.getAttribute('id');
                    
                    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${sectionId}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
                
                isScrolling = false;
            });
        }
    });
}

// Badge carousel in hero section
function initBadgeCarousel() {
    const badges = document.querySelectorAll('.badge');
    let currentBadge = 0;

    if (badges.length > 0) {
        setInterval(() => {
            badges[currentBadge].classList.remove('active');
            currentBadge = (currentBadge + 1) % badges.length;
            badges[currentBadge].classList.add('active');
        }, 3000);
    }
}

// Clips gallery filter
function initClipsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const clipItems = document.querySelectorAll('.clip-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter clips
            clipItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Clip modal functionality
function initClipModal() {
    const modal = document.getElementById('clipModal');
    const clipPlayer = document.getElementById('clipPlayer');
    const clipItems = document.querySelectorAll('.clip-item');
    const modalClose = document.querySelector('.modal-close');

    // Open modal when clicking on a clip
    clipItems.forEach(item => {
        item.addEventListener('click', function() {
            // Here you would normally set the video source
            // For this example, we'll just show the modal
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Example of embedding a Twitch clip
            // In a real scenario, you would get the clip ID from the item's data attribute
            const clipId = 'ExampleClipId';
            const embedHtml = `
                <iframe
                    src="https://clips.twitch.tv/embed?clip=${clipId}&parent=${window.location.hostname}"
                    height="100%"
                    width="100%"
                    allowfullscreen>
                </iframe>
            `;
            
            clipPlayer.innerHTML = embedHtml;
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            clipPlayer.innerHTML = '';
        });
    }

    // Close modal when clicking outside content
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            clipPlayer.innerHTML = '';
        }
    });
}

// Copy to clipboard functionality
function initCopyButtons() {
    const copyButtons = document.querySelectorAll('.btn-copy');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const textToCopy = this.getAttribute('data-clipboard');
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Change button text temporarily
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Copiado!';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar: ', err);
            });
        });
    });
}

// Form validation with MagicLoop API integration
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    const formResponse = document.getElementById('formResponse');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            // Get form fields
            const nombreField = document.getElementById('nombre');
            const emailField = document.getElementById('email');
            const messageField = document.getElementById('message');
            const honeypotField = document.getElementById('website');
            
            // Basic validation
            let isValid = true;
            
            // Check if honeypot field is filled (spam bot)
            if (honeypotField && honeypotField.value !== '') {
                console.log('Spam bot detected');
                return false;
            }
            
            // Validate required fields
            if (!nombreField.value.trim()) {
                markInvalid(nombreField, 'Por favor ingresa tu nombre');
                isValid = false;
            } else {
                markValid(nombreField);
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailField.value.trim() || !emailRegex.test(emailField.value)) {
                markInvalid(emailField, 'Por favor ingresa un correo electrónico válido');
                isValid = false;
            } else {
                markValid(emailField);
            }
            
            // Validate message
            if (!messageField.value.trim()) {
                markInvalid(messageField, 'Por favor ingresa un mensaje');
                isValid = false;
            } else {
                markValid(messageField);
            }
            
            // Validate message
            if (!messageField.value.trim()) {
                markInvalid(messageField, 'Por favor ingresa un mensaje');
                isValid = false;
            } else {
                markValid(messageField);
            }
            
            // If form is valid, submit it using MagicLoop API
            if (isValid) {
                // Show loading state
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                submitBtn.disabled = true;
                
                try {
                    // Submit form data to MagicLoop API
                    const response = await fetch('https://magicloops.dev/api/loop/7f579b06-fd55-43b4-bf2c-46c80c208474/run', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            "nombre": nombreField.value,
                            "correo electronico": emailField.value,
                            "mensaje": messageField.value
                        })
                    });
                    
                    const data = await response.json();
                    console.log(data);
                    
                    // Show success message
                    formResponse.innerHTML = `
                        <div class="form-success">
                            <i class="fas fa-check-circle"></i>
                            <h3>¡Mensaje enviado!</h3>
                            <p>Gracias por contactarme. Te responderé lo antes posible.</p>
                        </div>
                    `;
                    contactForm.reset();
                } catch (error) {
                    console.error('Error:', error);
                    // Show error message
                    formResponse.innerHTML = `
                        <div class="form-error">
                            <i class="fas fa-exclamation-circle"></i>
                            <h3>Error al enviar</h3>
                            <p>Hubo un problema al enviar tu mensaje. Por favor intenta nuevamente.</p>
                        </div>
                    `;
                } finally {
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                }
            }
        });
        
        // Helper functions for form validation
        function markInvalid(field, message) {
            field.classList.add('invalid');
            
            // Create or update error message
            let errorMessage = field.parentNode.querySelector('.error-message');
            
            if (!errorMessage) {
                errorMessage = document.createElement('div');
                errorMessage.className = 'error-message';
                field.parentNode.appendChild(errorMessage);
            }
            
            errorMessage.textContent = message;
        }
        
        function markValid(field) {
            field.classList.remove('invalid');
            
            // Remove error message if exists
            const errorMessage = field.parentNode.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        }
    }
}

// Lazy loading for images
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('.lazy-load');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.classList.add('loaded');
        });
    }
}

// Scroll animations for sections
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.section-title, .about-card, .schedule-card, .project-card, .support-card, .contact-form');
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    });
    
    animatedElements.forEach(element => {
        element.classList.add('animate-ready');
        fadeInObserver.observe(element);
    });
}

// Scroll animations
function revealOnScroll() {
    const elements = document.querySelectorAll('.reveal');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Usar un debounce para evitar múltiples llamadas durante el scroll
let scrollTimeout;
window.addEventListener('scroll', function() {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(revealOnScroll, 50);
});
window.addEventListener('load', revealOnScroll);

// Twitch embed functionality (optional)
function initTwitchEmbed() {
    const twitchEmbedContainer = document.getElementById('twitchEmbed');
    
    if (twitchEmbedContainer && typeof Twitch !== 'undefined') {
        new Twitch.Embed("twitchEmbed", {
            width: '100%',
            height: '100%',
            channel: "trakentd",
            layout: "video",
            autoplay: false,
            parent: [window.location.hostname]
        });
    }
}

// Theme preference (localStorage)
function initThemePreference() {
    const storedTheme = localStorage.getItem('theme');
    
    if (storedTheme) {
        document.body.classList.add(storedTheme);
    }
    
    // If you implement a theme toggle button, you can use this function
    function toggleTheme() {
        if (document.body.classList.contains('light-theme')) {
            document.body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark-theme');
        } else {
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light-theme');
        }
    }
    
    // Example: const themeToggle = document.getElementById('themeToggle');
    // if (themeToggle) {
    //     themeToggle.addEventListener('click', toggleTheme);
    // }
}