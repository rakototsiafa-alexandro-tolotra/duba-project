/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Round Manager
 *  Gestion des rounds, timer, victoire
 * ============================================
 */

const RoundManager = (() => {
    'use strict';

    const STATES = GAME_CONSTANTS.GAME_STATES;
    let timer         = GAME_CONSTANTS.ROUND_TIME;
    let roundActive   = false;
    let introTimer    = 0;
    let introPhase    = 0; /* 0=round#, 1=fight!, 2=go */
    let koTimer       = 0;
    let matchOver     = false;

    /* ---- Démarrage d'un round ---- */
    function startRound() {
        const data = GameState.getData();
        timer = GAME_CONSTANTS.ROUND_TIME;
        roundActive = false;
        introTimer = 0;
        introPhase = 0;
        koTimer = 0;
        matchOver = false;

        /* Afficher "Round X" */
        HUDController.showAnnouncement(`ROUND ${data.currentRound}`, 1.5);
        AudioManager.playRoundAnnounce();

        GameState.setState(STATES.FIGHT_INTRO);
        Logger.info('RoundManager', `Début du Round ${data.currentRound}`);
    }

    /* ---- Mise à jour ---- */
    function update(fighter1, fighter2, dt) {
        const state = GameState.getState();

        /* Phase d'intro */
        if (state === STATES.FIGHT_INTRO) {
            updateIntro(dt);
            return;
        }

        /* Phase de KO */
        if (state === STATES.ROUND_END) {
            updateKO(dt);
            return;
        }

        /* Combat actif */
        if (state !== STATES.FIGHTING) return;

        /* Timer du round */
        timer -= dt;
        HUDController.updateTimer(Math.ceil(timer));

        /* Time over */
        if (timer <= 0) {
            timer = 0;
            endRound(fighter1, fighter2, 'TIMEOUT');
            return;
        }

        /* Vérification KO */
        if (fighter1.health <= 0) {
            endRound(fighter1, fighter2, 'KO');
            return;
        }
        if (fighter2.health <= 0) {
            endRound(fighter1, fighter2, 'KO');
            return;
        }
    }

    /* ---- Phase d'introduction ---- */
    function updateIntro(dt) {
        introTimer += dt;

        if (introPhase === 0 && introTimer >= 1.5) {
            introPhase = 1;
            HUDController.showAnnouncement('FIGHT!', 1.0);
        }

        if (introPhase === 1 && introTimer >= 2.5) {
            introPhase = 2;
            HUDController.hideAnnouncement();
            roundActive = true;
            GameState.setState(STATES.FIGHTING);
            Logger.info('RoundManager', 'FIGHT!');
        }
    }

    /* ---- Fin de round ---- */
    function endRound(fighter1, fighter2, reason) {
        roundActive = false;
        GameState.setState(STATES.ROUND_END);
        koTimer = 0;

        /* Déterminer le gagnant */
        let winner = null;
        if (reason === 'KO') {
            winner = fighter1.health > 0 ? fighter1 : fighter2;
            HUDController.showAnnouncement('K.O.!', 2.0);
            AudioManager.playKO();

            /* Animation de victoire / défaite */
            Fighter.setState(winner, GAME_CONSTANTS.FIGHTER_STATES.VICTORY);
            const loser = winner === fighter1 ? fighter2 : fighter1;
            Fighter.setState(loser, GAME_CONSTANTS.FIGHTER_STATES.DEFEAT);

        } else if (reason === 'TIMEOUT') {
            winner = fighter1.health >= fighter2.health ? fighter1 : fighter2;
            HUDController.showAnnouncement('TIME OVER', 2.0);
        }

        /* Comptage des rounds */
        const data = GameState.getData();
        if (winner.playerIndex === 0) {
            data.player1.roundsWon++;
        } else {
            data.player2.roundsWon++;
        }

        HUDController.updateRounds(data.player1.roundsWon, data.player2.roundsWon);

        Logger.info('RoundManager', `Round terminé — Gagnant: ${winner.name} (${reason})`);
    }

    /* ---- Phase de KO (pause avant prochain round) ---- */
    function updateKO(dt) {
        koTimer += dt;

        if (koTimer >= GAME_CONSTANTS.KO_PAUSE_MS / 1000) {
            const data = GameState.getData();

            /* Vérifier si le match est terminé */
            if (data.player1.roundsWon >= GAME_CONSTANTS.ROUNDS_TO_WIN) {
                matchOver = true;
                data.winner = 'player1';
                GameState.setState(STATES.MATCH_END);
                Logger.info('RoundManager', 'Match terminé — Victoire Joueur 1');
                return;
            }

            if (data.player2.roundsWon >= GAME_CONSTANTS.ROUNDS_TO_WIN) {
                matchOver = true;
                data.winner = 'player2';
                GameState.setState(STATES.MATCH_END);
                Logger.info('RoundManager', 'Match terminé — Victoire Joueur 2');
                return;
            }

            /* Prochain round */
            data.currentRound++;
            GameState.emit('newRound', data.currentRound);
        }
    }

    /* ---- Accesseurs ---- */
    function getTimer()     { return timer; }
    function isActive()     { return roundActive; }
    function isMatchOver()  { return matchOver; }

    /* ---- Reset ---- */
    function reset() {
        timer = GAME_CONSTANTS.ROUND_TIME;
        roundActive = false;
        introTimer = 0;
        introPhase = 0;
        koTimer = 0;
        matchOver = false;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        startRound,
        update,
        getTimer,
        isActive,
        isMatchOver,
        reset
    });
})();
