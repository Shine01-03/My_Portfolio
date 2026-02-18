const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');
const curtain = document.querySelector('.curtain');

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
    menuToggle.classList.toggle('open');
    
    if (menuToggle.classList.contains('open')) {
        menuToggle.children[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        menuToggle.children[1].style.opacity = '0';
        menuToggle.children[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
        navList.style.cssText = 'display: flex; position: fixed; top: 80px; left: 0; width: 100%; background: var(--white); flex-direction: column; align-items: center; padding: 2rem; box-shadow: 0 10px 30px rgba(0,0,0,0.1); z-index: 999;';
    } else {
        menuToggle.children[0].style.transform = 'none';
        menuToggle.children[1].style.opacity = '1';
        menuToggle.children[2].style.transform = 'none';
        navList.style.cssText = 'display: none;';
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
        navList.style.cssText = '';
        navList.classList.remove('active');
        menuToggle.classList.remove('open');
        menuToggle.children[0].style.transform = 'none';
        menuToggle.children[1].style.opacity = '1';
        menuToggle.children[2].style.transform = 'none';
    }
});

new Typed('.typed-text', {
    strings: ['Développeuse logiciel', 'Community Manager', 'Présentatrice tech', 'Créative numérique'],
    typeSpeed: 60,
    backSpeed: 40,
    backDelay: 2000,
    loop: true,
    cursorChar: '|'
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        if (window.innerWidth <= 900) {
            menuToggle.click();
        }
    });
});

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

const stats = document.querySelectorAll('.stat-number');
const statsSection = document.querySelector('.stats');
let animated = false;

window.addEventListener('scroll', () => {
    if (!statsSection || animated) return;
    
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        stats.forEach(stat => {
            const target = parseInt(stat.dataset.count);
            let current = 0;
            const increment = Math.ceil(target / 40);
            
            const update = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = current;
                    requestAnimationFrame(update);
                } else {
                    stat.innerText = target;
                }
            };
            update();
        });
        animated = true;
    }
});

const metricFills = document.querySelectorAll('.metric-fill');
const aboutSection = document.querySelector('.about');
let barsFilled = false;

window.addEventListener('scroll', () => {
    if (!aboutSection || barsFilled) return;
    
    const rect = aboutSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
        metricFills.forEach(fill => {
            const width = fill.style.width;
            fill.style.width = '0';
            setTimeout(() => fill.style.width = width, 200);
        });
        barsFilled = true;
    }
});

document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Message envoyé ! ✨');
    this.reset();
});


// ===== CERTIFICATIONS PHOTO GALLERY =====
const initPhotoGallery = () => {
    const track = document.getElementById('galleryTrack');
    const prevBtn = document.getElementById('prevGallery');
    const nextBtn = document.getElementById('nextGallery');
    const progressFill = document.getElementById('galleryProgress');
    const currentSpan = document.getElementById('currentSlide');
    const totalSpan = document.getElementById('totalSlides');
    
    if (!track || !prevBtn || !nextBtn) return;
    
    const items = Array.from(track.children);
    let currentIndex = 0;
    let itemWidth = 0;
    let itemsPerView = 3;
    
    // Set total slides
    if (totalSpan) totalSpan.textContent = items.length;
    
    const updateDimensions = () => {
        const containerWidth = track.parentElement.offsetWidth;
        const gap = 32; // 2rem = 32px
        
        if (window.innerWidth <= 768) {
            itemsPerView = 1;
            itemWidth = containerWidth - 80;
        } else if (window.innerWidth <= 1100) {
            itemsPerView = 2;
            itemWidth = (containerWidth - 80 - gap) / 2;
        } else {
            itemsPerView = 3;
            itemWidth = (containerWidth - 80 - (gap * 2)) / 3;
        }
        
        // Set width for each item
        items.forEach(item => {
            item.style.flex = `0 0 ${itemWidth}px`;
        });
        
        // Reset position
        currentIndex = Math.min(currentIndex, Math.max(0, items.length - itemsPerView));
        updateCarousel();
    };
    
    const updateCarousel = () => {
        const maxIndex = Math.max(0, items.length - itemsPerView);
        currentIndex = Math.min(Math.max(0, currentIndex), maxIndex);
        
        const translateX = -(currentIndex * (itemWidth + 32));
        track.style.transform = `translateX(${translateX}px)`;
        
        // Update buttons
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === maxIndex;
        
        // Update progress bar
        if (progressFill) {
            const progress = ((currentIndex + 1) / (maxIndex + 1)) * 100;
            progressFill.style.width = `${progress}%`;
        }
        
        // Update counter
        if (currentSpan) {
            currentSpan.textContent = currentIndex + 1;
        }
    };
    
    // Event listeners
    prevBtn.addEventListener('click', () => {
        currentIndex--;
        updateCarousel();
    });
    
    nextBtn.addEventListener('click', () => {
        currentIndex++;
        updateCarousel();
    });
    
    // Touch/Swipe support
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let startTranslate = 0;
    
    track.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.pageX;
        startTranslate = currentIndex * (itemWidth + 32);
        track.style.transition = 'none';
        track.style.cursor = 'grabbing';
        e.preventDefault();
    });
    
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const deltaX = e.pageX - startX;
        currentTranslate = startTranslate - deltaX;
        
        const maxTranslate = Math.max(0, (items.length - itemsPerView) * (itemWidth + 32));
        currentTranslate = Math.min(Math.max(0, currentTranslate), maxTranslate);
        
        track.style.transform = `translateX(-${currentTranslate}px)`;
    });
    
    window.addEventListener('mouseup', () => {
        if (!isDragging) return;
        
        isDragging = false;
        track.style.transition = 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        track.style.cursor = 'grab';
        
        const newIndex = Math.round(currentTranslate / (itemWidth + 32));
        currentIndex = Math.min(Math.max(0, newIndex), items.length - itemsPerView);
        updateCarousel();
    });
    
    // Touch events
    track.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].pageX;
        startTranslate = currentIndex * (itemWidth + 32);
        track.style.transition = 'none';
    });
    
    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const deltaX = e.touches[0].pageX - startX;
        currentTranslate = startTranslate - deltaX;
        
        const maxTranslate = Math.max(0, (items.length - itemsPerView) * (itemWidth + 32));
        currentTranslate = Math.min(Math.max(0, currentTranslate), maxTranslate);
        
        track.style.transform = `translateX(-${currentTranslate}px)`;
    });
    
    window.addEventListener('touchend', () => {
        if (!isDragging) return;
        
        isDragging = false;
        track.style.transition = 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        const newIndex = Math.round(currentTranslate / (itemWidth + 32));
        currentIndex = Math.min(Math.max(0, newIndex), items.length - itemsPerView);
        updateCarousel();
    });
    
    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        }
    });
    
    // Lightbox functionality
    const zoomButtons = document.querySelectorAll('.certificate-zoom');
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-modal';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close">&times;</button>
            <img src="" alt="">
        </div>
    `;
    document.body.appendChild(lightbox);
    
    zoomButtons.forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const img = items[index].querySelector('img');
            const lightboxImg = lightbox.querySelector('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target.classList.contains('lightbox-modal') || e.target.classList.contains('lightbox-close')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Initialize
    updateDimensions();
    
    // Debounced resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateDimensions, 100);
    });
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPhotoGallery);
} else {
    initPhotoGallery();
}

setTimeout(() => curtain?.remove(), 1200);