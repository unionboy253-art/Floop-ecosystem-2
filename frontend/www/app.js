document.addEventListener('DOMContentLoaded', () => {
    // DISCOVER GRID DATA
    const discoverUsers = [
        { id: 1, name: "Julie", age: 20, online: true, distance: "2.1 km away", location: "Lagos, NG", bio: "Art enthusiast & student.", photos: ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"] },
        { id: 2, name: "Baby", age: 26, online: true, distance: "8.4 km away", location: "Lagos, NG", bio: "Fashion designer & traveler.", photos: ["https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"] },
        { id: 3, name: "Olivia Ken", age: 29, online: true, distance: "4.0 km away", location: "Abuja, NG", bio: "Coffee & Afrobeats lover.", photos: ["https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80"] },
        { id: 4, name: "Rose", age: 22, online: true, distance: "3.5 km away", location: "Lagos, NG", bio: "Model and content creator.", photos: ["https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80"] },
        { id: 5, name: "Oyo", age: 21, online: true, distance: "1.2 km away", location: "Ibadan, NG", bio: "Software engineering intern.", photos: ["https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"] },
        { id: 6, name: "Jojo", age: 22, online: true, distance: "6.0 km away", location: "California, US", bio: "Digital nomad & photographer.", photos: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"] },
        { id: 7, name: "Jenny", age: 25, online: true, distance: "5.5 km away", location: "Lagos, NG", bio: "Music producer & fitness fan.", photos: ["https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"] },
        { id: 8, name: "Beth", age: 29, online: false, distance: "12.0 km away", location: "London, UK", bio: "Architect & dog mom.", photos: ["https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"] },
        { id: 9, name: "Qween", age: 28, online: true, distance: "7.1 km away", location: "Lagos, NG", bio: "Entrepreneur & dancer.", photos: ["https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80"] },
        { id: 10, name: "Alicia Pius", age: 28, online: true, distance: "4.8 km away", location: "Port Harcourt, NG", bio: "Chef & food reviewer.", photos: ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"] },
        { id: 11, name: "Olivia Grey", age: 31, online: true, distance: "5.0 km away", location: "Lagos, Nigeria", bio: "Loves art, traveling, and deep tech conversations.", photos: ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"] },
        { id: 12, name: "Kelechi", age: 25, online: false, distance: "9.3 km away", location: "Enugu, NG", bio: "Game dev & strategist.", photos: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"] }
    ];

    // Render Discover Cards
    const gridContainer = document.getElementById('discover-grid-container');
    if (gridContainer) {
        gridContainer.innerHTML = discoverUsers.map(user => `
            <div class="user-card" data-user-id="${user.id}">
                <div class="card-img-box">
                    <img src="${user.photos[0]}" alt="${user.name}">
                    <span class="location-tag">${user.distance}</span>
                </div>
                <div class="card-footer-info">
                    <span>${user.name}, ${user.age}</span>
                    <span class="status-dot ${user.online ? 'online' : 'offline'}"></span>
                </div>
            </div>
        `).join('');
    }

    // LEFT SIDE SLIDE-OUT DRAWER ENGINE
    const sideDrawer = document.getElementById('side-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const openDrawerBtn = document.getElementById('open-drawer-btn');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');

    const toggleDrawer = (open) => {
        if (open) {
            sideDrawer.classList.add('open');
            drawerBackdrop.classList.add('active');
        } else {
            sideDrawer.classList.remove('open');
            drawerBackdrop.classList.remove('active');
        }
    };

    if (openDrawerBtn) openDrawerBtn.addEventListener('click', () => toggleDrawer(true));
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

    // Touch Swipe Edge Detection to slide open
    let touchStartX = 0;
    document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, false);
    document.addEventListener('touchend', e => {
        const touchEndX = e.changedTouches[0].screenX;
        if (touchStartX < 30 && touchEndX - touchStartX > 70) toggleDrawer(true);
        if (touchStartX > 200 && touchStartX - touchEndX > 70) toggleDrawer(false);
    }, false);

    // POPUP PROFILE MODAL ENGINE
    const profileModal = document.getElementById('user-profile-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    let currentModalUser = null;
    let currentPhotoIdx = 0;

    const openProfileModal = (user) => {
        currentModalUser = user;
        currentPhotoIdx = 0;
        
        document.getElementById('modal-bg-image').style.backgroundImage = `url(${user.photos[0]})`;
        document.getElementById('modal-user-name-age').innerText = `${user.name}, ${user.age}`;
        
        const statusDot = document.getElementById('modal-status-dot');
        statusDot.className = `status-dot ${user.online ? 'online' : 'offline'}`;

        document.getElementById('modal-distance-badge').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${user.distance}`;
        document.getElementById('modal-user-bio').innerText = user.bio;
        document.getElementById('modal-user-location').innerText = user.location;

        profileModal.classList.add('active');
    };

    if (gridContainer) {
        gridContainer.addEventListener('click', (e) => {
            const card = e.target.closest('.user-card');
            if (card) {
                const userId = parseInt(card.getAttribute('data-user-id'));
                const selectedUser = discoverUsers.find(u => u.id === userId);
                if (selectedUser) openProfileModal(selectedUser);
            }
        });
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', () => profileModal.classList.remove('active'));

    // Photo Carousel inside modal
    const prevPhotoBtn = document.getElementById('prev-photo-btn');
    const nextPhotoBtn = document.getElementById('next-photo-btn');

    if (prevPhotoBtn && nextPhotoBtn) {
        prevPhotoBtn.addEventListener('click', () => {
            if (!currentModalUser) return;
            currentPhotoIdx = (currentPhotoIdx - 1 + currentModalUser.photos.length) % currentModalUser.photos.length;
            document.getElementById('modal-bg-image').style.backgroundImage = `url(${currentModalUser.photos[currentPhotoIdx]})`;
        });

        nextPhotoBtn.addEventListener('click', () => {
            if (!currentModalUser) return;
            currentPhotoIdx = (currentPhotoIdx + 1) % currentModalUser.photos.length;
            document.getElementById('modal-bg-image').style.backgroundImage = `url(${currentModalUser.photos[currentPhotoIdx]})`;
        });
    }

    // STAR DUST INFINITY ENGINE & BOOT LOADER
    const canvas = document.getElementById('infinity-dust-canvas');
    const ctx = canvas.getContext('2d');
    const PARTICLE_COUNT = 90;
    let particles = [];

    function getInfinityPoint(t, scale = 32) {
        const denominator = 1 + Math.sin(t) * Math.sin(t);
        return {
            x: canvas.width / 2 + (scale * Math.cos(t)) / denominator,
            y: canvas.height / 2 + (scale * Math.sin(t) * Math.cos(t)) / denominator
        };
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const t = (i / PARTICLE_COUNT) * 2 * Math.PI;
            const targetPos = getInfinityPoint(t);
            particles.push({
                x: Math.random() * canvas.width, y: Math.random() * canvas.height,
                targetX: targetPos.x, targetY: targetPos.y,
                size: Math.random() * 2.2 + 1.2,
                color: i % 2 === 0 ? '#ff4e50' : '#f9d423',
                speed: 0.05 + Math.random() * 0.04
            });
        }
    }

    function renderParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += (p.targetX - p.x) * p.speed;
            p.y += (p.targetY - p.y) * p.speed;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color; ctx.shadowBlur = 6; ctx.shadowColor = p.color; ctx.fill();
        });
        requestAnimationFrame(renderParticles);
    }

    const splashOverlay = document.getElementById('floop-splash-overlay');
    const brandContainer = document.getElementById('splash-falling-brand');

    function triggerBootSequence(duration = 2400) {
        const html = brandContainer.innerHTML;
        brandContainer.innerHTML = '';
        void brandContainer.offsetWidth;
        brandContainer.innerHTML = html;
        particles.forEach(p => { p.x = Math.random() * canvas.width; p.y = Math.random() * canvas.height; });
        splashOverlay.classList.add('splash-active');
        setTimeout(() => splashOverlay.classList.remove('splash-active'), duration);
    }

    initParticles(); renderParticles(); triggerBootSequence(2400);

    // Tab Navigation Routing
    const allNavBtns = document.querySelectorAll('.nav-btn, .drawer-item');
    const viewSections = document.querySelectorAll('.view-section');

    allNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            toggleDrawer(false);

            allNavBtns.forEach(b => b.classList.remove('active'));
            viewSections.forEach(s => s.classList.remove('active'));

            document.querySelectorAll(`[data-tab="${targetTab}"]`).forEach(b => b.classList.add('active'));
            const targetSection = document.getElementById(`view-${targetTab}`);
            if (targetSection) targetSection.classList.add('active');
        });
    });

    const reloadBtn = document.getElementById('trigger-manual-reload-btn');
    if (reloadBtn) reloadBtn.addEventListener('click', () => triggerBootSequence(2400));
});