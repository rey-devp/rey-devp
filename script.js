// Navigation Bar Scroll Effect
const navbar = document.getElementById('navbar');
const navLinks = document.querySelector('.nav-links');
const hamburger = document.querySelector('.hamburger');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('ph-list');
        icon.classList.add('ph-x');
    } else {
        icon.classList.remove('ph-x');
        icon.classList.add('ph-list');
    }
});

// Close mobile menu when a link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('ph-x');
        icon.classList.add('ph-list');
    });
});

// Active Link Highlighting on Scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);
        
        if (!navLink) return;

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.classList.add('active');
        } else {
            navLink.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// Fade-in Animation on Scroll using Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Hanya animate sekali
        }
    });
}, observerOptions);

const animatedSections = document.querySelectorAll('.section');
animatedSections.forEach(section => {
    observer.observe(section);
});

// Form Submit Handler with FormSubmit & SweetAlert2
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Disable button and show loading text
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(this);

        fetch('https://formsubmit.co/ajax/rey.devp@gmail.com', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            if(data.success === "true" || data.success === true) {
                Swal.fire({
                    title: 'Success!',
                    text: 'Your message has been sent. Thank you!',
                    icon: 'success',
                    background: '#ffffff',
                    color: '#1a1a1a',
                    confirmButtonColor: '#FFD700',
                    iconColor: '#4ECDC4',
                    customClass: {
                        popup: 'brutal-card',
                        confirmButton: 'btn btn-primary brutal-card'
                    }
                });
                contactForm.reset();
            } else {
                throw new Error('Failed to send');
            }
        })
        .catch(error => {
            Swal.fire({
                title: 'Failed!',
                text: 'An error occurred while sending the message. Please ensure your internet is active or try again later.',
                icon: 'error',
                background: '#ffffff',
                color: '#1a1a1a',
                confirmButtonColor: '#FF6B6B',
                customClass: {
                    popup: 'brutal-card',
                    confirmButton: 'btn btn-primary brutal-card'
                }
            });
        })
        .finally(() => {
            // Restore button
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        });
    });
}
