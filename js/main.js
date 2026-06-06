/**
 * NexAI Landing Page - Main JavaScript
 * 
 * Handles lightweight UI interactions:
 * 1. Navbar background transition on scroll
 * 2. Smooth scrolling for anchor links
 * 3. Active link highlighting based on scroll position
 * 4. Scroll reveal animations using Intersection Observer
 */

document.addEventListener("DOMContentLoaded", () => {
    // --------------------------------------------------------
    // 1. Navbar Scroll Effect
    // --------------------------------------------------------
    const navbar = document.getElementById("mainNav");
    
    if (navbar) {
        const handleScroll = () => {
            // Add 'scrolled' class when page is scrolled down 50px
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        };

        // Initialize state on load
        handleScroll();
        // Listen to scroll events
        window.addEventListener("scroll", handleScroll);
    }

    // --------------------------------------------------------
    // 2. Smooth Scrolling for Navigation Links
    // --------------------------------------------------------
    document.querySelectorAll('a.nav-link, a.navbar-brand, a.btn').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Proceed only if it's a hash link targeting an id on the same page
            if (href && href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    // Calculate offset taking the fixed navbar into account
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const offsetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Collapse navbar if opened (mobile view)
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        navbarToggler.click();
                    }
                }
            }
        });
    });

    // --------------------------------------------------------
    // 3. Highlight Active Nav Link on Scroll
    // --------------------------------------------------------
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    window.addEventListener("scroll", () => {
        let current = "";
        
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Add offset for the fixed navbar
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute("id");
            }
        });

        // Update active class on nav links
        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    // --------------------------------------------------------
    // 4. Intersection Observer for Scroll Reveal Animations
    // --------------------------------------------------------
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add 'active' class to trigger CSS transition
                entry.target.classList.add('active');
                // Unobserve after revealing to animate only once for better performance
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Observe all elements with the 'reveal' class
    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
});
