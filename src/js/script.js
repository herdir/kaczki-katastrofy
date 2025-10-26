/**
 * Book Promotion Company Website
 * Main JavaScript File
 */

/**
 * Initialize contact form functionality
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    if (contactForm) {
        // Get form elements
        const nameInput = contactForm.querySelector('#name');
        const emailInput = contactForm.querySelector('#email');
        const messageInput = contactForm.querySelector('#message');
        
        // Email validation function
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        // Validate email on input
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const email = emailInput.value.trim();
                if (email && !isValidEmail(email)) {
                    emailInput.setCustomValidity('Please enter a valid email address');
                    showFieldError(emailInput, 'Please enter a valid email address');
                } else {
                    emailInput.setCustomValidity('');
                    clearFieldError(emailInput);
                }
            });
        }
        
        // Real-time validation for name
        if (nameInput) {
            nameInput.addEventListener('blur', function() {
                const name = nameInput.value.trim();
                if (name.length < 2) {
                    showFieldError(nameInput, 'Name must be at least 2 characters');
                } else {
                    clearFieldError(nameInput);
                }
            });
        }
        
        // Real-time validation for message
        if (messageInput) {
            messageInput.addEventListener('blur', function() {
                const message = messageInput.value.trim();
                if (message.length < 10) {
                    showFieldError(messageInput, 'Message must be at least 10 characters');
                } else {
                    clearFieldError(messageInput);
                }
            });
        }
        
        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name').trim();
            const email = formData.get('email').trim();
            const message = formData.get('message').trim();
            
            // Validate all fields
            let isValid = true;
            
            if (name.length < 2) {
                showFieldError(nameInput, 'Name must be at least 2 characters');
                isValid = false;
            }
            
            if (!isValidEmail(email)) {
                showFieldError(emailInput, 'Please enter a valid email address');
                isValid = false;
            }
            
            if (message.length < 10) {
                showFieldError(messageInput, 'Message must be at least 10 characters');
                isValid = false;
            }
            
            if (!isValid) {
                if (formStatus) {
                    formStatus.textContent = 'Please correct the errors above';
                    formStatus.className = 'form-status error';
                    formStatus.style.display = 'block';
                }
                return;
            }
            
            // Create mailto link
            const subject = `Contact from ${name}`;
            const body = `Hello,\n\nMy name is ${name}.\n\n${message}\n\nBest regards,\n${name}\n${email}`;
            const mailtoLink = `mailto:katastrofa@kaskikatastrofy.pl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // Show success message
            if (formStatus) {
                formStatus.textContent = '✓ Redirecting to email...';
                formStatus.className = 'form-status success';
                formStatus.style.display = 'block';
            }
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Reset form after a moment
            setTimeout(() => {
                contactForm.reset();
                clearAllErrors();
                if (formStatus) {
                    formStatus.style.display = 'none';
                }
            }, 2000);
        });
    }
    
    // Helper functions for error display
    function showFieldError(field, message) {
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        
        // Create error message element
        const errorMsg = document.createElement('span');
        errorMsg.className = 'field-error';
        errorMsg.textContent = message;
        
        // Add error styling to field
        field.style.borderColor = '#f44336';
        
        // Insert error message after the field
        field.parentNode.appendChild(errorMsg);
    }
    
    function clearFieldError(field) {
        const errorMsg = field.parentNode.querySelector('.field-error');
        if (errorMsg) {
            errorMsg.remove();
        }
        field.style.borderColor = '';
    }
    
    function clearAllErrors() {
        const errors = document.querySelectorAll('.field-error');
        errors.forEach(error => error.remove());
        
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.style.borderColor = '';
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the website functionality
    initNavigation();
    initParallaxEffect();
    initLazyLoading();
    initEmailProtection();
    initScrollAnimations();
    initCarousel();
    updateCopyrightYear();
    initBackToTop();
    initContactForm();
    initMobileHeaderAutoHide();
});

/**
 * Initialize back to top functionality
 */
function initBackToTop() {
    const backToTopLink = document.getElementById('back-to-top');
    const logoImg = document.querySelector('.header-bg-img');
    
    if (backToTopLink && logoImg) {
        backToTopLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add spinning animation
            logoImg.classList.add('spinning');
            
            // Remove the spinning class after animation completes
            setTimeout(() => {
                logoImg.classList.remove('spinning');
            }, 600); // Match the animation duration (0.6s)
            
            // Scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Initialize the navigation functionality
 */
function initNavigation() {
    console.log('Initializing navigation');
    
    // Variables
    const header = document.getElementById('header');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('#main-nav a');
    const languageToggle = document.querySelectorAll('.language-toggle span');
    const enLang = document.getElementById('en-lang');
    const plLang = document.getElementById('pl-lang');
    
    console.log('Language buttons found:', {
        enLang: !!enLang,
        plLang: !!plLang
    });
    
    // Handle scroll events for the header
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            if (window.innerWidth > 768) {
                // Only collapse header on scroll for desktop
                header.querySelector('.header-bg-img').style.maxHeight = '80px';
            }
        } else {
            header.classList.remove('scrolled');
            if (window.innerWidth > 768) {
                // Only expand header on scroll for desktop
                header.querySelector('.header-bg-img').style.maxHeight = '120px';
            }
        }
        
        // Update active navigation link based on scroll position
        updateActiveNavLink();
    });
    
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
    
    // Navigation links - let browser handle smooth scrolling with CSS
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Close mobile menu if open
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
            }
            
            // Let the browser handle the navigation with CSS scroll-behavior
            // The scroll-padding-top CSS property will handle the offset
        });
    });
    
    // Language toggle functionality - redirect to separate language pages
    const enLangBtn = document.getElementById('en-lang');
    const plLangBtn = document.getElementById('pl-lang');
    
    if (enLangBtn) {
        enLangBtn.addEventListener('click', function() {
            console.log('English language button clicked - redirecting to English version');
            window.location.href = 'en/index.html';
        });
    }
    
    if (plLangBtn) {
        plLangBtn.addEventListener('click', function() {
            console.log('Polish language button clicked - redirecting to Polish version');
            window.location.href = '../index.html';
        });
    }
}

/**
 * Switch website content to English
 */
function switchToEnglish() {
    console.log('Executing switchToEnglish function');
    
    // Hero section
    const heroTitle = document.querySelector('#hero h1');
    if (heroTitle) {
        heroTitle.innerHTML = 'Book Promotion Agency<br><span class="gradient-text">Kaczki Katastrofy</span>';
    }
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.textContent = 'Professional promotion of children\'s books and valuable literature';
    }
    
    const heroButtons = document.querySelectorAll('.hero-cta .btn');
    if (heroButtons.length >= 2) {
        heroButtons[0].textContent = 'Get to know us';
        heroButtons[1].textContent = 'Contact us';
    }
    
    // About section
    const aboutHeading = document.querySelector('#about h2');
    if (aboutHeading) {
        aboutHeading.textContent = 'About Me';
    }
    
    // About section paragraphs
    const aboutParagraphs = document.querySelectorAll('#about .text-content p');
    if (aboutParagraphs.length >= 3) {
        aboutParagraphs[0].textContent = 'Hello! I\'m Katarzyna Domańska, founder of Agencja Promocyjna Kaczki Katastrofy. I\'m passionate about reading children\'s books and dedicated to promoting valuable literature and culture.';
        aboutParagraphs[1].textContent = 'My mission is to connect exceptional books with their ideal audience, with a special focus on children\'s literature. I believe good books have the power to change lives and shape young minds.';
        aboutParagraphs[2].textContent = 'With my experience and creativity, I help authors and publishers reach a wider audience, creating meaningful connections between creators and readers.';
    }
    
    // Services section
    const servicesHeading = document.querySelector('#services h2');
    if (servicesHeading) {
        servicesHeading.textContent = 'My Services';
    }
    
    // Update service cards
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length >= 4) {
        // First service card
        if (serviceCards[0]) {
            const heading = serviceCards[0].querySelector('h3');
            const paragraph = serviceCards[0].querySelector('p');
            const img = serviceCards[0].querySelector('img');
            
            if (heading) heading.textContent = 'Children\'s Book Promotion';
            if (paragraph) paragraph.textContent = 'Specialized promotion of children\'s books, taking into account their educational and cultural values.';
            if (img) img.alt = 'Book Promotion';
        }
        
        // Second service card
        if (serviceCards[1]) {
            const heading = serviceCards[1].querySelector('h3');
            const paragraph = serviceCards[1].querySelector('p');
            const img = serviceCards[1].querySelector('img');
            
            if (heading) heading.textContent = 'Author Promotion';
            if (paragraph) paragraph.textContent = 'Building personal branding and platform for authors to better connect with readers and industry professionals.';
            if (img) img.alt = 'Author Promotion';
        }
        
        // Third service card
        if (serviceCards[2]) {
            const heading = serviceCards[2].querySelector('h3');
            const paragraph = serviceCards[2].querySelector('p');
            const img = serviceCards[2].querySelector('img');
            
            if (heading) heading.textContent = 'Event Organization';
            if (paragraph) paragraph.textContent = 'Organization of author meetings, readings, and other literary events that create unforgettable experiences.';
            if (img) img.alt = 'Event Organization';
        }
        
        // Fourth service card
        if (serviceCards[3]) {
            const heading = serviceCards[3].querySelector('h3');
            const paragraph = serviceCards[3].querySelector('p');
            const img = serviceCards[3].querySelector('img');
            
            if (heading) {
                heading.textContent = 'Social Media Management';
                // Ensure the long-title class is present for proper styling
                if (!heading.classList.contains('long-title')) {
                    heading.classList.add('long-title');
                }
            }
            if (paragraph) paragraph.textContent = 'Strategic content creation and community building across various platforms, promoting valuable children\'s literature.';
            if (img) img.alt = 'Social Media';
        }
    }
    
    // Contact section
    const contactHeading = document.querySelector('#contact h2');
    if (contactHeading) {
        contactHeading.textContent = 'Contact';
    }
    
    // Contact items
    const contactItems = document.querySelectorAll('.contact-item');
    if (contactItems.length >= 3) {
        // Email contact item
        if (contactItems[0]) {
            const heading = contactItems[0].querySelector('h3');
            if (heading) heading.textContent = 'Email';
        }
        
        // Social media contact item
        if (contactItems[1]) {
            const heading = contactItems[1].querySelector('h3');
            const findMeText = contactItems[1].querySelector('p');
            
            if (heading) heading.textContent = 'Social Media';
            if (findMeText) findMeText.textContent = 'Find me on:';
        }
        
        // Location contact item
        if (contactItems[2]) {
            const heading = contactItems[2].querySelector('h3');
            const locationText = contactItems[2].querySelector('p');
            
            if (heading) heading.textContent = 'Location';
            if (locationText) locationText.textContent = 'Warsaw, Poland';
            
            // Ensure the location-item class is present
            if (!contactItems[2].classList.contains('location-item')) {
                contactItems[2].classList.add('location-item');
            }
        }
    }
    
    // Footer
    const copyright = document.querySelector('.copyright');
    if (copyright) {
        copyright.innerHTML = `© <span id="current-year">2025</span> Agencja Promocyjna Kaczki Katastrofy - Katarzyna Domańska. All rights reserved.`;
        // Make sure the year span still has the current year
        updateCopyrightYear();
    }
    
    // Update mobile menu toggle aria-label
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.setAttribute('aria-label', 'Toggle mobile menu');
    }
}

/**
 * Switch website content to Polish
 */
function switchToPolish() {
    console.log('Executing switchToPolish function');
    
    // Hero section
    const heroTitle = document.querySelector('#hero h1');
    if (heroTitle) {
        heroTitle.innerHTML = 'Agencja Promocyjna<br><span class="gradient-text">Kaczki Katastrofy</span>';
    }
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.textContent = 'Profesjonalna promocja książek dla dzieci i wartościowej literatury';
    }
    
    const heroButtons = document.querySelectorAll('.hero-cta .btn');
    if (heroButtons.length >= 2) {
        heroButtons[0].textContent = 'Poznaj nas';
        heroButtons[1].textContent = 'Skontaktuj się';
    }
    
    // About section
    const aboutHeading = document.querySelector('#about h2');
    if (aboutHeading) {
        aboutHeading.textContent = 'O Mnie';
    }
    
    // About section paragraphs
    const aboutParagraphs = document.querySelectorAll('#about .text-content p');
    if (aboutParagraphs.length >= 3) {
        aboutParagraphs[0].textContent = 'Cześć! Jestem Katarzyna Domańska, założycielka Agencji Promocyjnej Kaczki Katastrofy. Z pasjami czytam książki dla dzieci i poświęcam się promocji wartościowej literatury oraz kultury.';
        aboutParagraphs[1].textContent = 'Moja misja to łączenie wyjątkowych książek z ich idealną publicznością, ze szczególnym uwzględnieniem literatury dziecięcej. Wierzę, że dobre książki mają moc zmieniania życia i kształtowania młodych umysłów.';
        aboutParagraphs[2].textContent = 'Dzięki mojemu doświadczeniu i kreatywności, pomagam autorom i wydawcom dotrzeć do szerszej publiczności, tworząc znaczące połączenia między twórcami a czytelnikami.';
    }
    
    // Services section
    const servicesHeading = document.querySelector('#services h2');
    if (servicesHeading) {
        servicesHeading.textContent = 'Moje Usługi';
    }
    
    // Update service cards
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length >= 4) {
        // First service card
        if (serviceCards[0]) {
            const heading = serviceCards[0].querySelector('h3');
            const paragraph = serviceCards[0].querySelector('p');
            const img = serviceCards[0].querySelector('img');
            
            if (heading) heading.textContent = 'Promocja Książek dla Dzieci';
            if (paragraph) paragraph.textContent = 'Specjalistyczna promocja książek dziecięcych, z uwzględnieniem ich wartości edukacyjnych i kulturowych.';
            if (img) img.alt = 'Promocja Książek';
        }
        
        // Second service card
        if (serviceCards[1]) {
            const heading = serviceCards[1].querySelector('h3');
            const paragraph = serviceCards[1].querySelector('p');
            const img = serviceCards[1].querySelector('img');
            
            if (heading) heading.textContent = 'Promocja Autorów';
            if (paragraph) paragraph.textContent = 'Budowanie marki osobistej i platformy dla autorów, aby mogli lepiej łączyć się z czytelnikami i profesjonalistami z branży.';
            if (img) img.alt = 'Promocja Autorów';
        }
        
        // Third service card
        if (serviceCards[2]) {
            const heading = serviceCards[2].querySelector('h3');
            const paragraph = serviceCards[2].querySelector('p');
            const img = serviceCards[2].querySelector('img');
            
            if (heading) heading.textContent = 'Organizacja Wydarzeń';
            if (paragraph) paragraph.textContent = 'Organizacja spotkań autorskich, czytań i innych wydarzeń literackich, które tworzą niezapomniane doświadczenia.';
            if (img) img.alt = 'Organizacja Wydarzeń';
        }
        
        // Fourth service card
        if (serviceCards[3]) {
            const heading = serviceCards[3].querySelector('h3');
            const paragraph = serviceCards[3].querySelector('p');
            const img = serviceCards[3].querySelector('img');
            
            if (heading) {
                heading.textContent = 'Zarządzanie Mediami Społecznościowymi';
                // Ensure the long-title class is present for proper styling
                if (!heading.classList.contains('long-title')) {
                    heading.classList.add('long-title');
                }
            }
            if (paragraph) paragraph.textContent = 'Strategiczne tworzenie treści i budowanie społeczności na różnych platformach, promujących wartościową literaturę dziecięcą.';
            if (img) img.alt = 'Media Społecznościowe';
        }
    }
    
    // Contact section
    const contactHeading = document.querySelector('#contact h2');
    if (contactHeading) {
        contactHeading.textContent = 'Kontakt';
    }
    
    // Contact items
    const contactItems = document.querySelectorAll('.contact-item');
    if (contactItems.length >= 3) {
        // Email contact item
        if (contactItems[0]) {
            const heading = contactItems[0].querySelector('h3');
            if (heading) heading.textContent = 'Email';
        }
        
        // Social media contact item
        if (contactItems[1]) {
            const heading = contactItems[1].querySelector('h3');
            const findMeText = contactItems[1].querySelector('p');
            
            if (heading) heading.textContent = 'Social Media';
            if (findMeText) findMeText.textContent = 'Znajdź mnie na:';
        }
        
        // Location contact item
        if (contactItems[2]) {
            const heading = contactItems[2].querySelector('h3');
            const locationText = contactItems[2].querySelector('p');
            
            if (heading) heading.textContent = 'Lokalizacja';
            if (locationText) locationText.textContent = 'Warszawa, Polska';
            
            // Ensure the location-item class is present
            if (!contactItems[2].classList.contains('location-item')) {
                contactItems[2].classList.add('location-item');
            }
        }
    }
    
    // Footer
    const copyright = document.querySelector('.copyright');
    if (copyright) {
        copyright.innerHTML = `© <span id="current-year">2025</span> Agencja Promocyjna Kaczki Katastrofy - Katarzyna Domańska. Wszelkie prawa zastrzeżone.`;
        // Make sure the year span still has the current year
        updateCopyrightYear();
    }
    
    // Update mobile menu toggle aria-label
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.setAttribute('aria-label', 'Przełącz menu mobilne');
    }
}

/**
 * Update the active navigation link based on scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.chapter');
    const navLinks = document.querySelectorAll('#main-nav a');
    
    // Get current scroll position
    const scrollPosition = window.scrollY + 100; // Adding offset for better UX
    
    // Check which section is in view
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Remove active class from all links
            navLinks.forEach(link => link.classList.remove('active'));
            
            // Add active class to corresponding links in both language menus
            const plLink = document.querySelector(`.nav-links.pl a[href="#${sectionId}"]`);
            const enLink = document.querySelector(`.nav-links.en a[href="#${sectionId}"]`);
            
            if (plLink) plLink.classList.add('active');
            if (enLink) enLink.classList.add('active');
        }
    });
}

/**
 * Initialize parallax scrolling effect
 */
function initParallaxEffect() {
    const parallaxBg = document.querySelector('.parallax-bg');
    
    if (parallaxBg) {
        window.addEventListener('scroll', function() {
            const scrollY = window.scrollY;
            parallaxBg.style.transform = `translateY(${scrollY * 0.5}px)`;
        });
    }
    
    // Create parallax effect for each section
    const sections = document.querySelectorAll('.chapter');
    
    sections.forEach(section => {
        window.addEventListener('scroll', function() {
            const scrollY = window.scrollY;
            const sectionTop = section.offsetTop;
            const distance = scrollY - sectionTop;
            
            // Only apply effect when section is in view
            if (distance > -window.innerHeight && distance < window.innerHeight) {
                // Apply different parallax rates to different elements
                const headings = section.querySelectorAll('h2, h3');
                const paragraphs = section.querySelectorAll('p');
                
                headings.forEach(heading => {
                    heading.style.transform = `translateY(${distance * 0.1}px)`;
                });
                
                paragraphs.forEach((paragraph, index) => {
                    paragraph.style.transform = `translateY(${distance * 0.05 * (index + 1)}px)`;
                });
            }
        });
    });
}

/**
 * Initialize lazy loading for images
 */
function initLazyLoading() {
    // Check if browser supports Intersection Observer
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers that don't support Intersection Observer
        let lazyImages = document.querySelectorAll('[data-src]');
        let active = false;
        
        const lazyLoad = function() {
            if (active === false) {
                active = true;
                
                setTimeout(function() {
                    lazyImages.forEach(lazyImage => {
                        if ((lazyImage.getBoundingClientRect().top <= window.innerHeight && lazyImage.getBoundingClientRect().bottom >= 0) && getComputedStyle(lazyImage).display !== 'none') {
                            lazyImage.src = lazyImage.dataset.src;
                            lazyImage.removeAttribute('data-src');
                            
                            lazyImages = Array.from(lazyImages).filter(image => image !== lazyImage);
                            
                            if (lazyImages.length === 0) {
                                document.removeEventListener('scroll', lazyLoad);
                                window.removeEventListener('resize', lazyLoad);
                                window.removeEventListener('orientationchange', lazyLoad);
                            }
                        }
                    });
                    
                    active = false;
                }, 200);
            }
        };
        
        document.addEventListener('scroll', lazyLoad);
        window.addEventListener('resize', lazyLoad);
        window.addEventListener('orientationchange', lazyLoad);
    }
}

/**
 * Initialize email protection to prevent spam bots
 */
function initEmailProtection() {
    // Email obfuscation
    const encodedEmails = document.querySelectorAll('.encoded-email');
    
    encodedEmails.forEach(email => {
        const name = email.getAttribute('data-name');
        const domain = email.getAttribute('data-domain');
        const tld = email.getAttribute('data-tld');
        
        // Create a display version with obfuscation that humans can read but bots struggle with
        const displayEmail = `${name} [at] ${domain} [dot] ${tld}`;
        
        // Create a span with the obfuscated email
        const emailSpan = document.createElement('span');
        emailSpan.textContent = displayEmail;
        
        // Clear the element and add the new content
        email.innerHTML = '';
        email.appendChild(emailSpan);
        
        // Add click event
        email.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = `mailto:${name}@${domain}.${tld}`;
        });
        
        // Add styling to indicate it's clickable
        email.style.cursor = 'pointer';
        email.setAttribute('title', 'Click to email us');
        email.classList.add('protected-email');
    });
}

/**
 * Initialize scroll animations
 */
function initScrollAnimations() {
    // Disable all animations for service cards and contact items to prevent text movement
    // Only animate headings and other content that doesn't contain text that needs to be fixed
    if ('IntersectionObserver' in window) {
        // Explicitly exclude any elements with no-animation class and any children of elements with no-animation class
        const elements = document.querySelectorAll('.chapter h2:not(.no-animation):not(.no-animation *)');
        
        // Remove any fade-in classes from no-animation elements to be certain
        document.querySelectorAll('.no-animation, .no-animation *').forEach(el => {
            el.classList.remove('fade-in');
        });
        
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // Extra check to make sure we don't animate no-animation elements
                if (entry.isIntersecting && 
                    !entry.target.classList.contains('no-animation') && 
                    !entry.target.closest('.no-animation')) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, options);
        
        elements.forEach(element => {
            observer.observe(element);
        });
    }
}

/**
 * Update copyright year in footer
 */
function updateCopyrightYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/**
 * Initialize the events carousel
 */
function initCarousel() {
    const carouselTrack = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.carousel-indicator');
    const prevButton = document.querySelector('.carousel-control.prev');
    const nextButton = document.querySelector('.carousel-control.next');
    
    if (!carouselTrack || slides.length === 0) return;
    
    let currentIndex = 0;
    let intervalId;
    const autoPlayDelay = 6000; // 6 seconds
    
    // Function to show a specific slide
    const showSlide = (index) => {
        // Handle index bounds
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        // Update current index
        currentIndex = index;
        
        // Hide all slides and remove active class
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Show current slide
        slides[currentIndex].classList.add('active');
        
        // Update indicators
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === currentIndex);
        });
    };
    
    // Initialize first slide
    showSlide(0);
    
    // Auto-play functionality
    const startAutoPlay = () => {
        stopAutoPlay(); // Clear any existing interval
        intervalId = setInterval(() => {
            showSlide(currentIndex + 1);
        }, autoPlayDelay);
    };
    
    const stopAutoPlay = () => {
        if (intervalId) {
            clearInterval(intervalId);
        }
    };
    
    // Event listeners
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            showSlide(currentIndex - 1);
            startAutoPlay(); // Reset timer on manual navigation
        });
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            showSlide(currentIndex + 1);
            startAutoPlay(); // Reset timer on manual navigation
        });
    }
    
    // Indicator buttons
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            startAutoPlay(); // Reset timer on manual navigation
        });
    });
    
    // Pause autoplay on hover
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopAutoPlay);
        carouselContainer.addEventListener('mouseleave', startAutoPlay);
    }
    
    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    carouselTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    const handleSwipe = () => {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left, go to next slide
            showSlide(currentIndex + 1);
            startAutoPlay();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right, go to previous slide
            showSlide(currentIndex - 1);
            startAutoPlay();
        }
    };
    
    // Start autoplay
    startAutoPlay();
}

/**
 * Initialize mobile header auto-hide behavior
 */
function initMobileHeaderAutoHide() {
    const header = document.getElementById('header');
    let lastScrollTop = 0;
    let ticking = false;
    
    function handleScroll() {
        // Only run on mobile devices
        if (window.innerWidth <= 768 && header) {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                    
                    // Hide header when scrolling down, show when scrolling up
                    if (scrollTop > lastScrollTop && scrollTop > 150) {
                        header.classList.add('hidden');
                    } else if (scrollTop < lastScrollTop) {
                        header.classList.remove('hidden');
                    }
                    
                    lastScrollTop = scrollTop;
                    ticking = false;
                });
                
                ticking = true;
            }
        } else {
            // Remove hidden class on desktop
            if (header) {
                header.classList.remove('hidden');
            }
        }
    }
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll);
    
    // Also handle resize for responsive mode
    window.addEventListener('resize', function() {
        lastScrollTop = window.pageYOffset || document.documentElement.scrollTop;
    });
}
