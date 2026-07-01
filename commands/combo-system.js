/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Combo System
 *  Détection et suivi des combos
 * ============================================
 */

const ComboSystem = (() => {
    'use strict';

    const COMBO_WINDOW = GAME_CONSTANTS.COMBO_WINDOW_MS;

    /* ---- Historique des inputs par joueur ---- */
    const inputHistory = [[], []]; /* [player0, player1] */
    const MAX_HISTORY  = 10;

    /**
     * Enregistre un input
     */
    function recordInput(playerIndex, action) {
        const history = inputHistory[playerIndex];
        history.push({
            action: action,
            time: performance.now()
        });

        /* Limiter la taille */
        if (history.length > MAX_HISTORY) {
            history.shift();
        }
    }

    /**
     * Vérifie si une séquence de combo est valide
     * @param {number} playerIndex
     * @param {string[]} sequence - Ex: ['LP', 'LP', 'RP']
     * @returns {boolean}
     */
    function checkSequence(playerIndex, sequence) {
        const history = inputHistory[playerIndex];
        if (history.length < sequence.length) return false;

        const now = performance.now();
        const recent = history.slice(-sequence.length);

        /* Vérifier que les actions correspondent */
        for (let i = 0; i < sequence.length; i++) {
            if (recent[i].action !== sequence[i]) return false;
        }

        /* Vérifier le timing */
        const first = recent[0].time;
        const last  = recent[recent.length - 1].time;
        return (last - first) <= COMBO_WINDOW * sequence.length;
    }

    /**
     * Retourne le nombre de coups dans le combo actuel
     */
    function getCurrentCombo(playerIndex) {
        const history = inputHistory[playerIndex];
        if (history.length === 0) return 0;

        const now = performance.now();
        let count = 0;

        for (let i = history.length - 1; i >= 0; i--) {
            if (now - history[i].time <= COMBO_WINDOW * (history.length - i)) {
                count++;
            } else {
                break;
            }
        }

        return count;
    }

    /**
     * Nettoie l'historique expiré
     */
    function cleanup(playerIndex) {
        const history = inputHistory[playerIndex];
        const now = performance.now();
        const cutoff = now - COMBO_WINDOW * MAX_HISTORY;

        while (history.length > 0 && history[0].time < cutoff) {
            history.shift();
        }
    }

    /** Réinitialise l'historique */
    function reset() {
        inputHistory[0].length = 0;
        inputHistory[1].length = 0;
    }

    return Object.freeze({
        recordInput,
        checkSequence,
        getCurrentCombo,
        cleanup,
        reset
    });
})();
