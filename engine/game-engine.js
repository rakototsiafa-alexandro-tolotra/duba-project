/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Game Engine
 *  Boucle de jeu principale
 * ============================================
 */

const GameEngine = (() => {
    'use strict';

    let running     = false;
    let paused      = false;
    let rafId       = null;
    let accumulator = 0;
    let lastTime    = 0;

    const TIMESTEP   = GAME_CONSTANTS.FIXED_TIMESTEP;
    const callbacks  = {
        fixedUpdate: [],
        update: [],
        lateUpdate: [],
        render: []
    };

    /* ---- Inscription aux callbacks ---- */
    function onFixedUpdate(fn)  { callbacks.fixedUpdate.push(fn); }
    function onUpdate(fn)       { callbacks.update.push(fn); }
    function onLateUpdate(fn)   { callbacks.lateUpdate.push(fn); }
    function onRender(fn)       { callbacks.render.push(fn); }

    /* ---- Suppression de callbacks ---- */
    function removeCallback(list, fn) {
        const idx = list.indexOf(fn);
        if (idx !== -1) list.splice(idx, 1);
    }

    function offFixedUpdate(fn) { removeCallback(callbacks.fixedUpdate, fn); }
    function offUpdate(fn)      { removeCallback(callbacks.update, fn); }

    /* ---- Boucle de jeu ---- */
    function gameLoop(currentTime) {
        if (!running) return;
        rafId = requestAnimationFrame(gameLoop);

        /* Delta time en secondes */
        const deltaTime = Math.min((currentTime - lastTime) / 1000, 0.1);
        lastTime = currentTime;

        if (paused) return;

        /* Fixed Update (physique, logique) */
        accumulator += deltaTime;
        while (accumulator >= TIMESTEP) {
            for (const fn of callbacks.fixedUpdate) {
                fn(TIMESTEP);
            }
            accumulator -= TIMESTEP;
        }

        /* Update variable (animations, interpolation) */
        for (const fn of callbacks.update) {
            fn(deltaTime);
        }

        /* Late Update (caméra, UI) */
        for (const fn of callbacks.lateUpdate) {
            fn(deltaTime);
        }

        /* Render */
        for (const fn of callbacks.render) {
            fn();
        }
    }

    /* ---- Contrôle ---- */
    function start() {
        if (running) return;
        running = true;
        paused  = false;
        lastTime = performance.now();
        accumulator = 0;
        rafId = requestAnimationFrame(gameLoop);
        Logger.info('GameEngine', 'Boucle de jeu démarrée');
    }

    function stop() {
        running = false;
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        Logger.info('GameEngine', 'Boucle de jeu arrêtée');
    }

    function pause()  { paused = true;  Logger.info('GameEngine', 'Jeu en pause'); }
    function resume() { paused = false; lastTime = performance.now(); Logger.info('GameEngine', 'Jeu repris'); }

    function isPaused()  { return paused; }
    function isRunning() { return running; }

    /* ---- Reset ---- */
    function clearCallbacks() {
        callbacks.fixedUpdate.length = 0;
        callbacks.update.length = 0;
        callbacks.lateUpdate.length = 0;
        callbacks.render.length = 0;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        start, stop, pause, resume,
        isPaused, isRunning,
        onFixedUpdate, onUpdate, onLateUpdate, onRender,
        offFixedUpdate, offUpdate,
        clearCallbacks
    });
})();
