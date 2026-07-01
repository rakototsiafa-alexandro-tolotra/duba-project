/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Helpers
 *  Fonctions utilitaires partagées
 * ============================================
 */

const Helpers = (() => {
    'use strict';

    /* ---- Mathématiques ---- */

    /** Limite une valeur entre min et max */
    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    /** Interpolation linéaire */
    function lerp(a, b, t) {
        return a + (b - a) * clamp(t, 0, 1);
    }

    /** Nombre aléatoire entre min et max (inclus) */
    function randomRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    /** Entier aléatoire entre min et max (inclus) */
    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /** Conversion degrés vers radians */
    function degToRad(degrees) {
        return degrees * (Math.PI / 180);
    }

    /** Distance entre deux points 3D */
    function distance3D(a, b) {
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dz = a.z - b.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }

    /** Distance entre deux points 2D (XZ plan) */
    function distanceXZ(a, b) {
        const dx = a.x - b.x;
        const dz = a.z - b.z;
        return Math.sqrt(dx * dx + dz * dz);
    }

    /* ---- Temps ---- */

    /** Formate des secondes en MM:SS */
    function formatTime(totalSeconds) {
        const mins = Math.floor(totalSeconds / 60);
        const secs = Math.floor(totalSeconds % 60);
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    /* ---- DOM ---- */

    /** Sélecteur court */
    function $(selector) {
        return document.querySelector(selector);
    }

    /** Sélecteur multiple */
    function $$(selector) {
        return document.querySelectorAll(selector);
    }

    /** Montre un élément */
    function showElement(el) {
        if (typeof el === 'string') el = $(el);
        if (el) el.style.display = '';
    }

    /** Cache un élément */
    function hideElement(el) {
        if (typeof el === 'string') el = $(el);
        if (el) el.style.display = 'none';
    }

    /** Ajoute / retire une classe CSS */
    function toggleClass(el, className, force) {
        if (typeof el === 'string') el = $(el);
        if (el) el.classList.toggle(className, force);
    }

    /* ---- Couleurs ---- */

    /** Convertit un hex (#rrggbb) en objet {r, g, b} (0-1) */
    function hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        if (!result) return { r: 1, g: 1, b: 1 };
        return {
            r: parseInt(result[1], 16) / 255,
            g: parseInt(result[2], 16) / 255,
            b: parseInt(result[3], 16) / 255
        };
    }

    /** Crée un THREE.Color à partir d'un hex */
    function threeColor(hex) {
        return new THREE.Color(hex);
    }

    /* ---- Divers ---- */

    /** Attend un nombre de millisecondes */
    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /** Génère un identifiant unique court */
    function uid() {
        return Math.random().toString(36).substring(2, 9);
    }

    /** Deep freeze d'un objet */
    function deepFreeze(obj) {
        Object.freeze(obj);
        Object.getOwnPropertyNames(obj).forEach(prop => {
            if (typeof obj[prop] === 'object' && obj[prop] !== null && !Object.isFrozen(obj[prop])) {
                deepFreeze(obj[prop]);
            }
        });
        return obj;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        clamp, lerp, randomRange, randomInt, degToRad,
        distance3D, distanceXZ, formatTime,
        $, $$, showElement, hideElement, toggleClass,
        hexToRgb, threeColor, wait, uid, deepFreeze
    });
})();
