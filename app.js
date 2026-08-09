// ==========================================
// 1. FLOOP END-TO-END ENCRYPTION (E2EE) ENGINE
// ==========================================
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

// ==========================================
// 2. MAIN APPLICATION LOGIC
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {

    // E2EE INITIALIZATION TEST
    try {
        const testKeys = await FloopCrypto.generateKeyPair();
        const pubKeyStr = await FloopCrypto.exportPublicKey(testKeys.publicKey);
        const pubKey = await FloopCrypto.importPublicKey(pubKeyStr);
        const encrypted = await FloopCrypto.encryptMessage("Floop E2EE Active", pubKey);
        const decrypted = await FloopCrypto.decryptMessage(encrypted, testKeys.privateKey);
        console.log("🔒 E2EE Status:", decrypted);
    } catch (e) {
        console.warn("E2EE Init Notice:", e);
    }

    // BACKGROUND WALLPAPER PRESET ENGINE
    const bgLayer = document.getElementById('app-background-layer');
    const bgOverlayTint = document.getElementById('bg-overlay-tint');
    const tintSlider = document.getElementById('tint-opacity-slider');
    const bgFileInput = document.getElementById('bg-file-input');
    const presetContainer = document.getElementById('bg-preset-container');

    const defaultPresets = [
        { id: 'p1', name: 'Floop Mesh', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80' },
        { id: 'p2', name: 'Wallpaper 1', url: 'images/wallpaper1.jpeg' },
        { id: 'p3', name: 'Wallpaper 2', url: 'images/wallpaper2.jpeg' },
        { id: 'p4', name: 'Wallpaper 3', url: 'images/wallpaper3.jpeg' }
    ];

    const applyBackgroundUrl = (url) => {
        if (bgLayer) bgLayer.style.background = `url('${url}') center/cover no-repeat fixed`;
    };

    if (presetContainer) {
        presetContainer.innerHTML = defaultPresets.map((preset, idx) => `
            <div class="preset-card-item ${idx === 0 ? 'active' : ''}" data-url="${preset.url}" style="background: url('${preset.url}') center/cover no-repeat;">
                <span class="preset-card-label">${preset.name}</span>
            </div>
        `).join('');

        applyBackgroundUrl(defaultPresets[0].url);

        presetContainer.addEventListener('click', (e) => {
            const thumb = e.target.closest('.preset-card-item');
            if (thumb) {
                document.querySelectorAll('.preset-card-item').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                applyBackgroundUrl(thumb.getAttribute('data-url'));
            }
        });
    }

    if (bgFileInput) {
        bgFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (evt) => applyBackgroundUrl(evt.target.result);
                reader.readAsDataURL(file);
            }
        });
    }

    if (tintSlider && bgOverlayTint) {
        tintSlider.addEventListener('input', (e) => {
            bgOverlayTint.style.backgroundColor = `rgba(0, 0, 0, ${e.target.value / 100})`;
        });
    }

    // WEBRTC LIVE AUDIO & VIDEO CALL ENGINE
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
            const isVideo = callBtn.querySelector('.fa-video') || callBtn.classList.contains('active-call');
            startLiveCall(Boolean(isVideo));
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

    // SIDE DRAWER & TAB ROUTING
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
});
