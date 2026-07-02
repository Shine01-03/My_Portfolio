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
    strings: ['Développeuse Full Stack', 'Spécialiste Flutter & Django', 'Community Manager', 'Créative numérique'],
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
        if (window.innerWidth <= 900 && navList.classList.contains('active')) {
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
            const increment = Math.max(1, Math.ceil(target / 40));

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

// ===== TOAST NOTIFICATION =====
function showToast(message, isError = false) {
    let toast = document.querySelector('.form-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'form-toast';
        toast.innerHTML = `<i class="fas fa-check-circle"></i><span></span>`;
        document.body.appendChild(toast);
    }
    toast.classList.toggle('error', isError);
    toast.querySelector('i').className = isError ? 'fas fa-circle-exclamation' : 'fas fa-check-circle';
    toast.querySelector('span').textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._hideTimeout);
    toast._hideTimeout = setTimeout(() => toast.classList.remove('show'), 4000);
}

// ===== CONTACT FORM (envoi reel via formsubmit.co) =====
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', async function(e) {
    e.preventDefault();
    const submitBtn = this.querySelector('.btn-submit');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Envoi en cours...';

    try {
        const formData = new FormData(this);
        const response = await fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            showToast('Message envoyé avec succès !');
            this.reset();
        } else {
            showToast('Une erreur est survenue. Réessayez ou écrivez directement par email.', true);
        }
    } catch (err) {
        showToast('Connexion impossible. Écrivez directement à winnershine01@gmail.com', true);
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
    }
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

    if (totalSpan) totalSpan.textContent = items.length;

    const updateDimensions = () => {
        const containerWidth = track.parentElement.offsetWidth;
        const gap = 32;

        if (window.innerWidth <= 768) {
            itemsPerView = 1;
            itemWidth = containerWidth - 80;
        } else if (window.innerWidth <= 1100) {
            itemsPerView = 2;
            itemWidth = (containerWidth - 80 - gap) / 2;
        } else {
            itemsPerView = Math.min(3, items.length);
            itemWidth = (containerWidth - 80 - (gap * (itemsPerView - 1))) / itemsPerView;
        }

        items.forEach(item => {
            item.style.flex = `0 0 ${itemWidth}px`;
        });

        currentIndex = Math.min(currentIndex, Math.max(0, items.length - itemsPerView));
        updateCarousel();
    };

    const updateCarousel = () => {
        const maxIndex = Math.max(0, items.length - itemsPerView);
        currentIndex = Math.min(Math.max(0, currentIndex), maxIndex);

        const translateX = -(currentIndex * (itemWidth + 32));
        track.style.transform = `translateX(${translateX}px)`;

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === maxIndex;

        if (progressFill) {
            const progress = ((currentIndex + 1) / (maxIndex + 1)) * 100;
            progressFill.style.width = `${progress}%`;
        }

        if (currentSpan) {
            currentSpan.textContent = currentIndex + 1;
        }
    };

    prevBtn.addEventListener('click', () => {
        currentIndex--;
        updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex++;
        updateCarousel();
    });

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

    window.addEventListener('keydown', (e) => {
        if (document.querySelector('.lightbox-modal.active')) return;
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
            <button class="lightbox-close" aria-label="Fermer">&times;</button>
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

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    updateDimensions();

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateDimensions, 100);
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPhotoGallery);
} else {
    initPhotoGallery();
}

// ===== TIKTOK EMBEDS =====
// Pour activer une vidéo : remplace data-video-id="PLACEHOLDER_ID_x" par le vrai ID
// numérique de la vidéo TikTok (visible dans son URL), dans index.html.
const initTiktokEmbeds = () => {
    const cards = document.querySelectorAll('.tiktok-card');
    cards.forEach(card => {
        const videoId = card.dataset.videoId;
        const isPlaceholder = !videoId || videoId.startsWith('PLACEHOLDER');
        if (isPlaceholder) return;

        const slot = card.querySelector('.tiktok-embed-slot');
        if (!slot) return;

        slot.innerHTML = `
            <blockquote class="tiktok-embed" cite="https://www.tiktok.com/video/${videoId}" data-video-id="${videoId}" style="max-width: 100%; min-width: 100%;">
                <section></section>
            </blockquote>
        `;
        card.classList.add('tiktok-active');

        const caption = card.querySelector('.tiktok-card-label');
        if (caption) caption.style.display = 'none';
    });

    // Demande au script TikTok de scanner et rendre les embeds nouvellement injectés
    if (window.tiktokEmbed && typeof window.tiktokEmbed.lib?.render === 'function') {
        window.tiktokEmbed.lib.render(document.querySelectorAll('.tiktok-embed'));
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTiktokEmbeds);
} else {
    initTiktokEmbeds();
}

setTimeout(() => curtain?.remove(), 1200);