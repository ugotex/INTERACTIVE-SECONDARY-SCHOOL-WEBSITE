document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. MOBILE HAMBURGER MENU TOGGLE
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    if (navbar && !document.querySelector('.hamburger')) {
        const hamburgerBtn = document.createElement('button');
        hamburgerBtn.classList.add('hamburger');
        hamburgerBtn.setAttribute('aria-label', 'Toggle Navigation Menu');
        hamburgerBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        
        navbar.appendChild(hamburgerBtn);
        
        const navLinks = document.querySelector('.nav-links');
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const isOpen = navLinks.classList.contains('active');
            hamburgerBtn.innerHTML = isOpen 
                ? '<i class="fa-solid fa-xmark"></i>' 
                : '<i class="fa-solid fa-bars"></i>';
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburgerBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    // ==========================================================================
    // 2. INTERACTIVE ACADEMIC TABS (ACADEMICS PAGE)
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(targetTab)?.classList.add('active');
        });
    });

    // ==========================================================================
    // 3. ACCORDION SYSTEM (FAQ SECTION)
    // ==========================================================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const accordionBody = accordionItem.querySelector('.accordion-body');
            const isActive = accordionItem.classList.contains('active');

            // Close all other active items
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
                const body = item.querySelector('.accordion-body');
                if (body) body.style.maxHeight = null;
            });

            // Toggle current item
            if (!isActive) {
                accordionItem.classList.add('active');
                accordionBody.style.maxHeight = accordionBody.scrollHeight + "px";
            }
        });
    });
});


// ==========================================================================
    // 4. NATIVE SCROLL REVEAL ANIMATIONS (AOS/GSAP ALTERNATIVE)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.card, .section-title, .accordion-item, .vision-box, .subject-card, .gallery-item');

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================================================
    // 5. FILTERABLE GALLERY & LIGHTBOX MODAL
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');

    // Category Filtering Logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // Lightbox Modal Trigger
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('.gallery-overlay h4')?.innerText || '';
            
            if (lightbox && lightboxImg) {
                lightboxImg.src = img.src;
                if (lightboxCaption) lightboxCaption.innerText = title;
                lightbox.classList.add('active');
            }
        });
    });

    // Close Lightbox
    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.classList.remove('active');
        });
    }

// Portal Modal Trigger
const portalBtns = document.querySelectorAll('.portal-btn, .portal-nav-btn');
const portalModal = document.getElementById('portalModal');
const closePortalModal = document.getElementById('closePortalModal');

portalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (portalModal) portalModal.classList.add('active');
    });
});

if (closePortalModal) {
    closePortalModal.addEventListener('click', () => portalModal.classList.remove('active'));
}

if (portalModal) {
    portalModal.addEventListener('click', (e) => {
        if (e.target === portalModal) portalModal.classList.remove('active');
    });
}