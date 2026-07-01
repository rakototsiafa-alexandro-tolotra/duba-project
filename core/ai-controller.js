/**
 * ============================================
 *  DUAL BATTLE (DuBa) — AI Controller
 *  Intelligence artificielle pour mode solo
 * ============================================
 */

const AIController = (() => {
    'use strict';

    const STATES = GAME_CONSTANTS.FIGHTER_STATES;

    /* ---- Profils de difficulté ---- */
    const PROFILES = {
        EASY: {
            reactionTime:   0.6,
            attackChance:   0.3,
            blockChance:    0.2,
            specialChance:  0.05,
            comboChance:    0.1,
            moveSpeed:      0.6
        },
        NORMAL: {
            reactionTime:   0.35,
            attackChance:   0.5,
            blockChance:    0.4,
            specialChance:  0.15,
            comboChance:    0.3,
            moveSpeed:      0.85
        },
        HARD: {
            reactionTime:   0.15,
            attackChance:   0.7,
            blockChance:    0.7,
            specialChance:  0.3,
            comboChance:    0.6,
            moveSpeed:      1.0
        }
    };

    let profile      = PROFILES.NORMAL;
    let decisionTimer = 0;
    let currentAction = 'idle';
    let actionTimer   = 0;

    /* ---- Configuration ---- */
    function setDifficulty(difficulty) {
        profile = PROFILES[difficulty] || PROFILES.NORMAL;
        Logger.info('AIController', `Difficulté IA: ${difficulty}`);
    }

    /* ---- Mise à jour IA ---- */
    function update(aiF, playerF, dt) {
        if (!Fighter.isAlive(aiF) || !Fighter.isAlive(playerF)) return;
        if (aiF.state === STATES.HIT_STUN || aiF.state === STATES.KNOCKED_DOWN) return;
        if (aiF.state === STATES.JUGGLE) return;

        /* Timer de décision */
        decisionTimer -= dt;
        if (decisionTimer > 0) {
            executeAction(aiF, playerF, dt);
            return;
        }

        /* Nouvelle décision */
        decisionTimer = profile.reactionTime + Math.random() * 0.2;
        decide(aiF, playerF);
        executeAction(aiF, playerF, dt);
    }

    /* ---- Prise de décision ---- */
    function decide(aiF, playerF) {
        const distance = Math.abs(aiF.position.x - playerF.position.x);
        const aiHealthRatio = aiF.health / aiF.maxHealth;
        const playerAttacking = playerF.state === STATES.ATTACK;

        /* --- Si le joueur attaque : tenter de bloquer --- */
        if (playerAttacking && Math.random() < profile.blockChance) {
            currentAction = 'block';
            actionTimer = 0.5;
            return;
        }

        /* --- Si très proche : attaquer ou reculer --- */
        if (distance < 2.0) {
            const roll = Math.random();

            /* Rage Art si possible */
            if (aiF.rageActive && !aiF.rageArtUsed && aiHealthRatio < 0.2 && roll < 0.5) {
                currentAction = 'rageArt';
                actionTimer = 0.8;
                return;
            }

            /* Heat Smash si disponible */
            if (aiF.heat >= GAME_CONSTANTS.HEAT_SMASH_COST && roll < profile.specialChance) {
                currentAction = 'heatSmash';
                actionTimer = 0.5;
                return;
            }

            /* Attaque normale */
            if (roll < profile.attackChance) {
                const attacks = aiF.attacks;
                if (attacks.length > 0) {
                    /* Choisir une attaque aléatoire */
                    const idx = Helpers.randomInt(0, Math.min(3, attacks.length - 1));
                    currentAction = `attack_${idx}`;
                    actionTimer = 0.4;
                    return;
                }
            }

            /* Reculer */
            currentAction = 'retreat';
            actionTimer = 0.3;
            return;
        }

        /* --- Si distance moyenne : approcher --- */
        if (distance < 4.0) {
            /* Heat Burst pour rush */
            if (aiF.heat >= GAME_CONSTANTS.HEAT_BURST_COST && Math.random() < profile.specialChance) {
                currentAction = 'heatBurst';
                actionTimer = 0.3;
                return;
            }

            if (Math.random() < 0.7) {
                currentAction = 'approach';
                actionTimer = 0.3 + Math.random() * 0.3;
            } else {
                currentAction = 'idle';
                actionTimer = 0.2;
            }
            return;
        }

        /* --- Si loin : approcher --- */
        currentAction = 'approach';
        actionTimer = 0.5 + Math.random() * 0.5;
    }

    /* ---- Exécution de l'action ---- */
    function executeAction(aiF, playerF, dt) {
        actionTimer -= dt;

        Fighter.faceOpponent(aiF, playerF);

        switch (currentAction) {
            case 'approach':
                Fighter.moveForward(aiF, GAME_CONSTANTS.MOVE_SPEED * profile.moveSpeed, dt);
                if (aiF.state !== STATES.ATTACK) Fighter.setState(aiF, STATES.WALK_FWD);
                break;

            case 'retreat':
                Fighter.moveBackward(aiF, GAME_CONSTANTS.MOVE_SPEED * profile.moveSpeed * 0.7, dt);
                if (aiF.state !== STATES.ATTACK) Fighter.setState(aiF, STATES.WALK_BACK);
                break;

            case 'block':
                Fighter.stopMovement(aiF);
                Fighter.setState(aiF, STATES.BLOCKING);
                break;

            case 'rageArt':
                CombatSystem.performRageArt(aiF, playerF);
                currentAction = 'idle';
                break;

            case 'heatBurst':
                CombatSystem.performHeatBurst(aiF);
                currentAction = 'approach';
                break;

            case 'heatSmash':
                CombatSystem.performHeatSmash(aiF, playerF);
                currentAction = 'idle';
                break;

            case 'idle':
                Fighter.stopMovement(aiF);
                if (aiF.state !== STATES.ATTACK) Fighter.setState(aiF, STATES.IDLE);
                break;

            default:
                /* Attaques normales : attack_0, attack_1, etc. */
                if (currentAction.startsWith('attack_')) {
                    const idx = parseInt(currentAction.split('_')[1], 10);
                    const attacks = aiF.attacks;
                    if (attacks[idx]) {
                        Fighter.startAttack(aiF, attacks[idx]);
                    }
                    currentAction = 'idle';
                }
                break;
        }

        if (actionTimer <= 0) {
            currentAction = 'idle';
        }
    }

    /* ---- Reset ---- */
    function reset() {
        decisionTimer = 0;
        currentAction = 'idle';
        actionTimer = 0;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        setDifficulty,
        update,
        reset
    });
})();
