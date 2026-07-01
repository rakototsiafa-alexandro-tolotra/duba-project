/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Audio Manager
 *  Gestion des sons et musique (Web Audio API)
 * ============================================
 */

const AudioManager = (() => {
    'use strict';

    let audioCtx   = null;
    let masterGain = null;
    let sfxGain    = null;
    let musicGain  = null;
    let initialized = false;

    /* ---- Initialisation ---- */
    function init() {
        try {
            audioCtx   = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = audioCtx.createGain();
            sfxGain    = audioCtx.createGain();
            musicGain  = audioCtx.createGain();

            sfxGain.connect(masterGain);
            musicGain.connect(masterGain);
            masterGain.connect(audioCtx.destination);

            masterGain.gain.value = 0.7;
            sfxGain.gain.value    = 1.0;
            musicGain.gain.value  = 0.5;

            initialized = true;
            Logger.info('AudioManager', 'Audio initialisé');
        } catch (err) {
            ErrorHandler.warn('AudioManager', 'Web Audio API non disponible', err.message);
        }
    }

    /* ---- Reprendre le contexte audio (après interaction utilisateur) ---- */
    function resume() {
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    /* ---- Synthèse de sons procéduraux ---- */

    /** Son de coup (impact) */
    function playHit(intensity) {
        if (!initialized) return;
        resume();

        const osc  = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const now  = audioCtx.currentTime;

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150 + intensity * 100, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.15);

        gain.gain.setValueAtTime(0.4 * (intensity || 1), now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.2);
    }

    /** Son de blocage */
    function playBlock() {
        if (!initialized) return;
        resume();

        const osc  = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const now  = audioCtx.currentTime;

        osc.type = 'square';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.08);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    /** Son de coup spécial */
    function playSpecial() {
        if (!initialized) return;
        resume();

        const now = audioCtx.currentTime;

        /* Fréquence montante */
        const osc1 = audioCtx.createOscillator();
        const gain1 = audioCtx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(200, now);
        osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.3);
        gain1.gain.setValueAtTime(0.3, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc1.connect(gain1);
        gain1.connect(sfxGain);
        osc1.start(now);
        osc1.stop(now + 0.4);

        /* Impact bass */
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.type = 'sawtooth';
        osc2.frequency.setValueAtTime(80, now + 0.2);
        osc2.frequency.exponentialRampToValueAtTime(30, now + 0.5);
        gain2.gain.setValueAtTime(0.5, now + 0.2);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc2.connect(gain2);
        gain2.connect(sfxGain);
        osc2.start(now + 0.2);
        osc2.stop(now + 0.5);
    }

    /** Son d'annonce de round */
    function playRoundAnnounce() {
        if (!initialized) return;
        resume();

        const now = audioCtx.currentTime;
        const notes = [440, 554, 659, 880];

        notes.forEach((freq, i) => {
            const osc  = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            const t = now + i * 0.15;

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.25, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

            osc.connect(gain);
            gain.connect(sfxGain);
            osc.start(t);
            osc.stop(t + 0.3);
        });
    }

    /** Son de KO */
    function playKO() {
        if (!initialized) return;
        resume();

        const now = audioCtx.currentTime;
        const osc  = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.8);

        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 1.0);
    }

    /** Son de menu (navigation) */
    function playMenuSelect() {
        if (!initialized) return;
        resume();

        const osc  = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const now  = audioCtx.currentTime;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.setValueAtTime(900, now + 0.05);

        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    /* ---- Volume ---- */
    function setMasterVolume(v) { if (masterGain) masterGain.gain.value = Helpers.clamp(v, 0, 1); }
    function setSfxVolume(v)    { if (sfxGain)    sfxGain.gain.value    = Helpers.clamp(v, 0, 1); }
    function setMusicVolume(v)  { if (musicGain)  musicGain.gain.value  = Helpers.clamp(v, 0, 1); }

    /* ---- API publique ---- */
    return Object.freeze({
        init, resume,
        playHit, playBlock, playSpecial,
        playRoundAnnounce, playKO, playMenuSelect,
        setMasterVolume, setSfxVolume, setMusicVolume
    });
})();
