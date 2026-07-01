/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Input Handler
 *  Capture clavier pour 2 joueurs
 * ============================================
 */

const InputHandler = (() => {
    'use strict';

    const keysDown    = new Set();
    const keysPressed = new Set();
    let enabled       = false;

    /* ---- Mapping Joueur 1 ---- */
    const P1_MAP = Object.freeze({
        'KeyW':    'UP',
        'KeyS':    'DOWN',
        'KeyA':    'LEFT',
        'KeyD':    'RIGHT',
        'KeyG':    'LP',
        'KeyH':    'RP',
        'KeyB':    'LK',
        'KeyN':    'RK',
        'KeyT':    'SP1',
        'KeyY':    'SP2',
        'Space':   'BLOCK'
    });

    /* ---- Mapping Joueur 2 ---- */
    const P2_MAP = Object.freeze({
        'ArrowUp':    'UP',
        'ArrowDown':  'DOWN',
        'ArrowLeft':  'LEFT',
        'ArrowRight': 'RIGHT',
        'Numpad4':    'LP',
        'Numpad5':    'RP',
        'Numpad1':    'LK',
        'Numpad2':    'RK',
        'Numpad7':    'SP1',
        'Numpad8':    'SP2',
        'Numpad0':    'BLOCK'
    });

    /* ---- Handlers ---- */
    function onKeyDown(e) {
        if (!enabled) return;

        /* Empêcher le scroll avec les flèches et space */
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
            e.preventDefault();
        }

        if (!keysDown.has(e.code)) {
            keysPressed.add(e.code);
        }
        keysDown.add(e.code);
    }

    function onKeyUp(e) {
        keysDown.delete(e.code);
    }

    /* ---- Initialisation ---- */
    function init() {
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);
        enabled = true;
        Logger.info('InputHandler', 'Système d\'entrée initialisé');
    }

    /* ---- Interrogation des entrées ---- */

    /** Vérifie si une touche est maintenue */
    function isDown(playerIndex, action) {
        const map = playerIndex === 0 ? P1_MAP : P2_MAP;
        for (const [code, act] of Object.entries(map)) {
            if (act === action && keysDown.has(code)) return true;
        }
        return false;
    }

    /** Vérifie si une touche vient d'être pressée (ce frame) */
    function isPressed(playerIndex, action) {
        const map = playerIndex === 0 ? P1_MAP : P2_MAP;
        for (const [code, act] of Object.entries(map)) {
            if (act === action && keysPressed.has(code)) return true;
        }
        return false;
    }

    /** Retourne toutes les actions actives d'un joueur */
    function getActiveActions(playerIndex) {
        const map = playerIndex === 0 ? P1_MAP : P2_MAP;
        const actions = [];
        for (const [code, action] of Object.entries(map)) {
            if (keysDown.has(code)) {
                actions.push(action);
            }
        }
        return actions;
    }

    /** Retourne les actions nouvellement pressées */
    function getNewActions(playerIndex) {
        const map = playerIndex === 0 ? P1_MAP : P2_MAP;
        const actions = [];
        for (const [code, action] of Object.entries(map)) {
            if (keysPressed.has(code)) {
                actions.push(action);
            }
        }
        return actions;
    }

    /** Nettoie les pressed de ce frame (appeler en fin de frame) */
    function clearPressed() {
        keysPressed.clear();
    }

    /** Vérifie si une touche brute est enfoncée */
    function isRawKeyDown(code) {
        return keysDown.has(code);
    }

    /* ---- Contrôle ---- */
    function enable()  { enabled = true; }
    function disable() { enabled = false; keysDown.clear(); keysPressed.clear(); }

    function destroy() {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        keysDown.clear();
        keysPressed.clear();
        enabled = false;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        init, destroy,
        enable, disable,
        isDown, isPressed,
        getActiveActions, getNewActions,
        clearPressed, isRawKeyDown,
        P1_MAP, P2_MAP
    });
})();
