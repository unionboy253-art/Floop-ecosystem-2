// =============================================================
// 1. FLOOP END-TO-END ENCRYPTION (E2EE) ENGINE
// =============================================================
const FloopCrypto = {
    async generateKeyPair() {
        return await window.crypto.subtle.generateKey(
            { name: "RSA-OAEP", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
            true,
            ["encrypt", "decrypt"]
        );
    },
    async exportPublicKey(key) {
        const exported = await window.crypto.subtle.exportKey("jwk", key);
        return JSON.stringify(exported);
    },
    async importPublicKey(jwkString) {
        return await window.crypto.subtle.importKey(
            "jwk", JSON.parse(jwkString),
            { name: "RSA-OAEP", hash: "SHA-256" }, true, ["encrypt"]
        );
    },
    async exportPrivateKey(key) {
        const exported = await window.crypto.subtle.exportKey("jwk", key);
        return JSON.stringify(exported);
    },
    async importPrivateKey(jwkString) {
        return await window.crypto.subtle.importKey(
            "jwk", JSON.parse(jwkString),
            { name: "RSA-OAEP", hash: "SHA-256" }, true, ["decrypt"]
        );
    },
    async encryptMessage(plainText, recipientPublicKey) {
        const data = new TextEncoder().encode(plainText);
        const encrypted = await window.crypto.subtle.encrypt({ name: "RSA-OAEP" }, recipientPublicKey, data);
        return btoa(String.fromCharCode(...new Uint8Array(encrypted)));
    },
    async decryptMessage(base64Ciphertext, userPrivateKey) {
        const binary = atob(base64Ciphertext);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const decrypted = await window.crypto.subtle.decrypt({ name: "RSA-OAEP" }, userPrivateKey, bytes.buffer);
        return new TextDecoder().decode(decrypted);
    }
};

// =============================================================
// 2. MAIN APPLICATION INITIALIZATION
// =============================================================
document.addEventListener('DOMContentLoaded', async () => {

    // --- E2EE INITIALIZATION TEST ---
    try {
        const testKeys = await FloopCrypto.generateKeyPair();
        const pubKeyStr = await FloopCrypto.exportPublicKey(testKeys.publicKey);
        const pubKey = await FloopCrypto.importPublicKey(pubKeyStr);
        const encrypted = await FloopCrypto.encryptMessage("Floop E2EE Active", pubKey);
        const decrypted = await FloopCrypto.decryptMessage(encrypted, testKeys.privateKey);
        console.log("🔒 Floop E2EE Status:", decrypted);
    } catch (e) {
        console.warn("Floop E2EE Init Notice:", e);
    }

    // =============================================================
    // 3. DISCOVER GRID DATA & POPUP PROFILE MODAL ENGINE
    // =============================================================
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

    const profileModal = document.getElementById('user-profile-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    let currentModalUser = null;
    let currentPhotoIdx = 0;

    const openProfileModal = (user) => {
        if (!profileModal) return;
        currentModalUser = user;
        currentPhotoIdx = 0;
        const bgImg = document.getElementById('modal-bg-image');
        if (bgImg) bgImg.style.backgroundImage = `url(${user.photos[0]})`;
        const nameAge = document.getElementById('modal-user-name-age');
        if (nameAge) nameAge.innerText = `${user.name}, ${user.age}`;
        const statusDot = document.getElementById('modal-status-dot');
        if (statusDot) statusDot.className = `status-dot ${user.online ? 'online' : 'offline'}`;
        const distBadge = document.getElementById('modal-distance-badge');
        if (distBadge) distBadge.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${user.distance}`;
        const bioEl = document.getElementById('modal-user-bio');
        if (bioEl) bioEl.innerText = user.bio;
        const locEl = document.getElementById('modal-user-location');
        if (locEl) locEl.innerText = user.location;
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

    if (closeModalBtn && profileModal) {
        closeModalBtn.addEventListener('click', () => profileModal.classList.remove('active'));
    }

    const prevPhotoBtn = document.getElementById('prev-photo-btn');
    const nextPhotoBtn = document.getElementById('next-photo-btn');
    if (prevPhotoBtn && nextPhotoBtn) {
        prevPhotoBtn.addEventListener('click', () => {
            if (!currentModalUser) return;
            currentPhotoIdx = (currentPhotoIdx - 1 + currentModalUser.photos.length) % currentModalUser.photos.length;
            const bgImg = document.getElementById('modal-bg-image');
            if (bgImg) bgImg.style.backgroundImage = `url(${currentModalUser.photos[currentPhotoIdx]})`;
        });
        nextPhotoBtn.addEventListener('click', () => {
            if (!currentModalUser) return;
            currentPhotoIdx = (currentPhotoIdx + 1) % currentModalUser.photos.length;
            const bgImg = document.getElementById('modal-bg-image');
            if (bgImg) bgImg.style.backgroundImage = `url(${currentModalUser.photos[currentPhotoIdx]})`;
        });
    }

    // =============================================================
    // 4. STAR DUST INFINITY ENGINE & BOOT LOADER
    // =============================================================
    const canvas = document.getElementById('infinity-dust-canvas');
    if (canvas) {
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
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    targetX: targetPos.x,
                    targetY: targetPos.y,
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
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.shadowBlur = 6;
                ctx.shadowColor = p.color;
                ctx.fill();
            });
            requestAnimationFrame(renderParticles);
        }

        const splashOverlay = document.getElementById('floop-splash-overlay');
        const brandContainer = document.getElementById('splash-falling-brand');

        function triggerBootSequence(duration = 2400) {
            if (!splashOverlay) return;
            if (brandContainer) {
                const html = brandContainer.innerHTML;
                brandContainer.innerHTML = '';
                void brandContainer.offsetWidth;
                brandContainer.innerHTML = html;
            }
            particles.forEach(p => { p.x = Math.random() * canvas.width; p.y = Math.random() * canvas.height; });
            splashOverlay.classList.add('splash-active');
            setTimeout(() => splashOverlay.classList.remove('splash-active'), duration);
        }

        initParticles();
        renderParticles();
        triggerBootSequence(2400);

        const reloadBtn = document.getElementById('trigger-manual-reload-btn');
        if (reloadBtn) reloadBtn.addEventListener('click', () => triggerBootSequence(2400));
    }

    // =============================================================
    // 5. SIDE DRAWER & TAB NAVIGATION ROUTING
    // =============================================================
    const sideDrawer = document.getElementById('side-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const openDrawerBtn = document.getElementById('open-drawer-btn');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');

    const toggleDrawer = (open) => {
        if (sideDrawer) sideDrawer.classList.toggle('open', open);
        if (drawerBackdrop) drawerBackdrop.classList.toggle('active', open);
    };

    if (openDrawerBtn) openDrawerBtn.addEventListener('click', () => toggleDrawer(true));
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

    // Touch Swipe Edge Detection to slide open/close
    let touchStartX = 0;
    document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, false);
    document.addEventListener('touchend', e => {
        const touchEndX = e.changedTouches[0].screenX;
        if (touchStartX < 30 && touchEndX - touchStartX > 70) toggleDrawer(true);
        if (touchStartX > 200 && touchStartX - touchEndX > 70) toggleDrawer(false);
    }, false);

    const allNavBtns = document.querySelectorAll('.nav-btn, .drawer-item:not(.logout-btn)');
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

    // =============================================================
    // 6. FLOATING VOICE PLAYER WIDGET CONTROLS
    // =============================================================
    const playerWidget = document.getElementById('voice-player-widget');
    const triggerVnBtn = document.getElementById('trigger-vn-btn');
    const sampleChatVn = document.getElementById('sample-chat-vn');
    const playerCloseBtn = document.getElementById('player-close-btn');
    const playerToggleBtn = document.getElementById('player-toggle-btn');
    const playerToggleIcon = document.getElementById('player-toggle-icon');

    const openPlayer = () => {
        if (playerWidget) {
            playerWidget.classList.remove('hidden');
            playerWidget.classList.remove('mode-minimized');
            playerWidget.classList.add('mode-maximized');
            if (playerToggleIcon) playerToggleIcon.className = 'fa-solid fa-compress';
        }
    };

    if (triggerVnBtn) triggerVnBtn.addEventListener('click', openPlayer);
    if (sampleChatVn) sampleChatVn.addEventListener('click', openPlayer);
    if (playerCloseBtn && playerWidget) {
        playerCloseBtn.addEventListener('click', () => playerWidget.classList.add('hidden'));
    }
    if (playerToggleBtn && playerWidget) {
        playerToggleBtn.addEventListener('click', () => {
            playerWidget.classList.toggle('mode-maximized');
            playerWidget.classList.toggle('mode-minimized');
            if (playerToggleIcon) {
                playerToggleIcon.className = playerWidget.classList.contains('mode-minimized') 
                    ? 'fa-solid fa-expand' 
                    : 'fa-solid fa-compress';
            }
        });
    }

    // =============================================================
    // 7. WEBRTC LIVE AUDIO & VIDEO CALL ENGINE
    // =============================================================
    let localStream = null;
    let callTimerInterval = null;
    let callSeconds = 0;
    const callModal = document.getElementById('floop-call-modal');
    const localVideo = document.getElementById('local-video-stream');
    const btnToggleMic = document.getElementById('btn-toggle-mic');
    const btnToggleCam = document.getElementById('btn-toggle-cam');
    const btnEndCall = document.getElementById('btn-end-call');
    const callTimerEl = document.getElementById('call-timer');

    async function startLiveCall(isVideo = true) {
        if (!callModal) return;
        callModal.classList.add('active');
        callSeconds = 0;
        if (callTimerEl) callTimerEl.textContent = "00:00";
        try {
            localStream = await navigator.mediaDevices.getUserMedia({ video: isVideo, audio: true });
            if (localVideo) localVideo.srcObject = localStream;
            callTimerInterval = setInterval(() => {
                callSeconds++;
                const mins = String(Math.floor(callSeconds / 60)).padStart(2, '0');
                const secs = String(callSeconds % 60).padStart(2, '0');
                if (callTimerEl) callTimerEl.textContent = `${mins}:${secs}`;
            }, 1000);
        } catch (err) {
            console.warn("Camera/Microphone access skipped or unavailable:", err);
        }
    }

    function stopLiveCall() {
        if (callTimerInterval) clearInterval(callTimerInterval);
        if (localStream) {
            localStream.getTracks().forEach(track => track.stop());
            localStream = null;
        }
        if (callModal) callModal.classList.remove('active');
    }

    document.body.addEventListener('click', (e) => {
        const callBtn = e.target.closest('.group-tool-btn, .action-call-btn');
        if (callBtn) {
            const isVideo = Boolean(callBtn.querySelector('.fa-video') || callBtn.classList.contains('active-call'));
            startLiveCall(isVideo);
        }
    });

    if (btnToggleMic) {
        btnToggleMic.addEventListener('click', () => {
            if (localStream) {
                const track = localStream.getAudioTracks()[0];
                if (track) {
                    track.enabled = !track.enabled;
                    btnToggleMic.classList.toggle('muted', !track.enabled);
                }
            }
        });
    }

    if (btnToggleCam) {
        btnToggleCam.addEventListener('click', () => {
            if (localStream) {
                const track = localStream.getVideoTracks()[0];
                if (track) {
                    track.enabled = !track.enabled;
                    btnToggleCam.classList.toggle('muted', !track.enabled);
                }
            }
        });
    }

    if (btnEndCall) btnEndCall.addEventListener('click', stopLiveCall);

    // =============================================================
    // 8. THEME WALLPAPER & BACKGROUND PRESET ENGINE
    // =============================================================
    const bgLayer = document.getElementById('app-background-layer');
    const themeCards = document.querySelectorAll('.theme-card');
    const customBgFile = document.getElementById('custom-bg-file') || document.getElementById('bg-file-input');

    themeCards.forEach(card => {
        card.addEventListener('click', () => {
            themeCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            if (bgLayer) {
                bgLayer.style.backgroundImage = '';
                bgLayer.className = '';
                if (card.id === 'theme-green') bgLayer.classList.add('bg-preset-green');
                else if (card.id === 'theme-vibrant') bgLayer.classList.add('bg-preset-vibrant');
                else if (card.id === 'theme-dark') bgLayer.classList.add('bg-preset-dark');
            }
        });
    });

    if (customBgFile && bgLayer) {
        customBgFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (evt) => {
                    bgLayer.className = '';
                    bgLayer.style.backgroundImage = `url('${evt.target.result}')`;
                    themeCards.forEach(c => c.classList.remove('active'));
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Glassmorphism vs Solid Mode Toggle
    const btnGlass = document.getElementById('btn-style-glass');
    const btnSolid = document.getElementById('btn-style-solid');
    if (btnGlass && btnSolid) {
        btnGlass.addEventListener('click', () => {
            document.body.classList.remove('mode-solid');
            btnGlass.classList.add('active');
            btnSolid.classList.remove('active');
        });
        btnSolid.addEventListener('click', () => {
            document.body.classList.add('mode-solid');
            btnSolid.classList.add('active');
            btnGlass.classList.remove('active');
        });
    }

    // =============================================================
    // 9. MULTI-ENGINE SEARCH SELECTOR & REDIRECTOR
    // =============================================================
    let currentEngine = 'google';
    const engineChips = document.querySelectorAll('.engine-chip');
    const searchInput = document.getElementById('multi-search-input');
    const searchBtn = document.getElementById('execute-search-btn');

    engineChips.forEach(chip => {
        chip.addEventListener('click', () => {
            engineChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentEngine = chip.getAttribute('data-engine');
        });
    });

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const query = encodeURIComponent(searchInput.value.trim());
            if (!query) return;
            let targetUrl = '';
            switch (currentEngine) {
                case 'facebook': targetUrl = `https://www.facebook.com/search/top?q=${query}`; break;
                case 'instagram': targetUrl = `https://www.instagram.com/explore/tags/${query}/`; break;
                case 'threads': targetUrl = `https://www.threads.net/search?q=${query}`; break;
                case 'badoo': targetUrl = `https://badoo.com/search?q=${query}`; break;
                default: targetUrl = `https://www.google.com/search?q=${query}`; break;
            }
            window.open(targetUrl, '_blank');
        });
    }

    // =============================================================
    // 10. FLASK BACKEND COMMUNICATION TEST LOGIC
    // =============================================================
    const testButton = document.getElementById('test-backend-btn');
    const statusMessage = document.getElementById('status-message');
    const BACKEND_URL = 'http://127.0.0.1:5001';

    if (testButton && statusMessage) {
        testButton.addEventListener('click', async () => {
            statusMessage.textContent = 'Connecting to Flask backend...';
            statusMessage.className = 'status-box';
            try {
                const response = await fetch(`${BACKEND_URL}/`);
                if (!response.ok) throw new Error(`Server status: ${response.status}`);
                const data = await response.text();
                statusMessage.textContent = `Success! Backend says: "${data}"`;
                statusMessage.className = 'status-box status-success';
            } catch (error) {
                statusMessage.textContent = 'Could not connect. Ensure Floop backend server is active on Port 5001.';
                statusMessage.className = 'status-box status-error';
            }
        });
    }
});