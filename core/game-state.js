/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Game State
 *  Machine à états globale du jeu
 * ============================================
 */

const GameState = (() => {
    'use strict';

    const STATES = GAME_CONSTANTS.GAME_STATES;
    let currentState  = STATES.BOOT;
    let previousState = null;
    const listeners   = {};

    /* ---- Données partagées du jeu ---- */
    const data = {
        player1: {
            characterId: null,
            skinId: 0,
            roundsWon: 0,
            isAI: false
        },
        player2: {
            characterId: null,
            skinId: 0,
            roundsWon: 0,
            isAI: true
        },
        arenaId:      null,
        currentRound: 1,
        gameMode:     'VS_CPU',  /* VS_CPU, VS_LOCAL */
        difficulty:   'NORMAL',  /* EASY, NORMAL, HARD */
        winner:       null
    };

    /* ---- Transition d'état ---- */
    function setState(newState) {
        if (!Object.values(STATES).includes(newState)) {
            ErrorHandler.error('GameState', `État inconnu : ${newState}`);
            return;
        }

        if (newState === currentState) return;

        previousState = currentState;
        currentState  = newState;

        Logger.info('GameState', `Transition : ${previousState} → ${currentState}`);

        /* Notifier les écouteurs */
        emit('stateChange', { from: previousState, to: currentState });
        emit(newState, data);
    }

    /* ---- Écouteurs d'événements ---- */
    function on(event, callback) {
        if (!listeners[event]) listeners[event] = [];
        listeners[event].push(callback);
    }

    function off(event, callback) {
        if (!listeners[event]) return;
        const idx = listeners[event].indexOf(callback);
        if (idx !== -1) listeners[event].splice(idx, 1);
    }

    function emit(event, payload) {
        if (!listeners[event]) return;
        for (const cb of listeners[event]) {
            try {
                cb(payload);
            } catch (err) {
                ErrorHandler.error('GameState', `Erreur dans listener ${event}`, err.message);
            }
        }
    }

    /* ---- Accesseurs ---- */
    function getState()         { return currentState; }
    function getPreviousState() { return previousState; }
    function getData()          { return data; }
    function is(state)          { return currentState === state; }

    /* ---- Reset pour une nouvelle partie ---- */
    function resetMatch() {
        data.player1.roundsWon = 0;
        data.player2.roundsWon = 0;
        data.currentRound = 1;
        data.winner = null;
    }

    function resetAll() {
        resetMatch();
        data.player1.characterId = null;
        data.player2.characterId = null;
        data.arenaId = null;
        currentState = STATES.MENU;
        previousState = null;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        STATES,
        setState,
        getState,
        getPreviousState,
        getData,
        is,
        on, off, emit,
        resetMatch,
        resetAll
    });
})();
