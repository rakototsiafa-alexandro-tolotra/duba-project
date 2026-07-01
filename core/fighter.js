/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Fighter
 *  Classe Fighter : état, vie, position, hitbox
 * ============================================
 */

const Fighter = (() => {
    'use strict';

    const STATES = GAME_CONSTANTS.FIGHTER_STATES;

    /**
     * Crée un combattant
     * @param {Object} charData - Données du personnage (depuis CharacterData)
     * @param {number} playerIndex - 0 ou 1
     */
    function create(charData, playerIndex) {
        const startX = playerIndex === 0 ? -3 : 3;

        return {
            /* Identité */
            id:           charData.id,
            name:         charData.name,
            playerIndex:  playerIndex,

            /* Position & mouvement */
            position:   { x: startX, y: 0, z: 0 },
            velocity:   { x: 0, y: 0, z: 0 },
            facingRight: playerIndex === 0,
            isAirborne:  false,

            /* Stats */
            health:      GAME_CONSTANTS.MAX_HEALTH,
            maxHealth:   GAME_CONSTANTS.MAX_HEALTH,
            heat:        0,
            maxHeat:     GAME_CONSTANTS.MAX_HEAT,

            /* État */
            state:       STATES.IDLE,
            prevState:   STATES.IDLE,

            /* Combat */
            currentAttack:    null,
            attackTimer:      0,
            attackPhase:      'none',   /* startup, active, recovery */
            comboCount:       0,
            comboTimer:       0,
            lastHitTime:      0,
            stunTimer:        0,
            blockStunTimer:   0,
            knockdownTimer:   0,

            /* Système Rage */
            rageActive:    false,
            rageArtUsed:   false,

            /* Système Heat */
            heatActive:    false,
            heatTimer:     0,

            /* Stats du personnage */
            stats: { ...charData.stats },
            attacks: charData.attacks ? [...charData.attacks] : [],
            element: charData.element,

            /* Modèle 3D (assigné plus tard) */
            mesh: null,
            bodyParts: {},

            /* Animation */
            animState: 'idle',
            animTimer: 0
        };
    }

    /* ---- Changement d'état ---- */
    function setState(fighter, newState) {
        if (fighter.state === newState) return;
        fighter.prevState = fighter.state;
        fighter.state = newState;
        fighter.animTimer = 0;
    }

    /* ---- Santé ---- */
    function takeDamage(fighter, amount) {
        fighter.health = Math.max(0, fighter.health - amount);

        /* Activation du Rage */
        if (!fighter.rageActive && fighter.health <= fighter.maxHealth * GAME_CONSTANTS.RAGE_THRESHOLD) {
            fighter.rageActive = true;
            Logger.info('Fighter', `${fighter.name} entre en RAGE !`);
        }

        return fighter.health <= 0;
    }

    function heal(fighter, amount) {
        fighter.health = Math.min(fighter.maxHealth, fighter.health + amount);
    }

    /* ---- Heat ---- */
    function addHeat(fighter, amount) {
        fighter.heat = Math.min(fighter.maxHeat, fighter.heat + amount);
    }

    function useHeat(fighter, cost) {
        if (fighter.heat < cost) return false;
        fighter.heat -= cost;
        return true;
    }

    /* ---- Mouvement ---- */
    function moveForward(fighter, speed, dt) {
        const dir = fighter.facingRight ? 1 : -1;
        fighter.velocity.x = dir * speed;
    }

    function moveBackward(fighter, speed, dt) {
        const dir = fighter.facingRight ? -1 : 1;
        fighter.velocity.x = dir * speed;
    }

    function jump(fighter) {
        if (!fighter.isAirborne) {
            fighter.velocity.y = GAME_CONSTANTS.JUMP_FORCE;
            fighter.isAirborne = true;
            setState(fighter, STATES.JUMP);
        }
    }

    function stopMovement(fighter) {
        fighter.velocity.x = 0;
        fighter.velocity.z = 0;
    }

    /* ---- Face à l'adversaire ---- */
    function faceOpponent(fighter, opponent) {
        fighter.facingRight = fighter.position.x < opponent.position.x;
    }

    /* ---- Attaque ---- */
    function startAttack(fighter, attackData) {
        if (fighter.state === STATES.ATTACK && fighter.attackPhase !== 'recovery') return false;
        if (fighter.state === STATES.HIT_STUN || fighter.state === STATES.KNOCKED_DOWN) return false;

        setState(fighter, STATES.ATTACK);
        fighter.currentAttack = attackData;
        fighter.attackTimer = 0;
        fighter.attackPhase = 'startup';
        stopMovement(fighter);

        return true;
    }

    /* ---- Mise à jour de l'attaque ---- */
    function updateAttack(fighter, dt) {
        if (fighter.state !== STATES.ATTACK || !fighter.currentAttack) return null;

        fighter.attackTimer += dt;
        const atk = fighter.currentAttack;

        /* Phases : startup → active → recovery */
        if (fighter.attackPhase === 'startup' && fighter.attackTimer >= atk.startup) {
            fighter.attackPhase = 'active';
            fighter.attackTimer = 0;
            return 'active'; /* On peut tester le hit */
        }

        if (fighter.attackPhase === 'active' && fighter.attackTimer >= atk.active) {
            fighter.attackPhase = 'recovery';
            fighter.attackTimer = 0;
        }

        if (fighter.attackPhase === 'recovery' && fighter.attackTimer >= atk.recovery) {
            fighter.attackPhase = 'none';
            fighter.currentAttack = null;
            setState(fighter, STATES.IDLE);
        }

        return fighter.attackPhase;
    }

    /* ---- Reset pour un nouveau round ---- */
    function resetForRound(fighter) {
        const startX = fighter.playerIndex === 0 ? -3 : 3;

        fighter.position = { x: startX, y: 0, z: 0 };
        fighter.velocity = { x: 0, y: 0, z: 0 };
        fighter.facingRight = fighter.playerIndex === 0;
        fighter.isAirborne = false;

        fighter.health = fighter.maxHealth;
        fighter.heat = 0;

        fighter.state = STATES.IDLE;
        fighter.prevState = STATES.IDLE;
        fighter.currentAttack = null;
        fighter.attackTimer = 0;
        fighter.attackPhase = 'none';
        fighter.comboCount = 0;
        fighter.comboTimer = 0;
        fighter.stunTimer = 0;
        fighter.blockStunTimer = 0;
        fighter.knockdownTimer = 0;

        fighter.rageActive = false;
        fighter.rageArtUsed = false;
        fighter.heatActive = false;
        fighter.heatTimer = 0;
        fighter.animState = 'idle';
        fighter.animTimer = 0;
    }

    /* ---- Vérifications d'état ---- */
    function canAct(fighter) {
        return (
            fighter.state === STATES.IDLE ||
            fighter.state === STATES.WALK_FWD ||
            fighter.state === STATES.WALK_BACK ||
            (fighter.state === STATES.ATTACK && fighter.attackPhase === 'recovery')
        );
    }

    function canBlock(fighter) {
        return (
            fighter.state !== STATES.ATTACK &&
            fighter.state !== STATES.HIT_STUN &&
            fighter.state !== STATES.KNOCKED_DOWN &&
            fighter.state !== STATES.JUGGLE
        );
    }

    function isAlive(fighter) {
        return fighter.health > 0;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        create,
        STATES,
        setState,
        takeDamage, heal,
        addHeat, useHeat,
        moveForward, moveBackward, jump, stopMovement,
        faceOpponent,
        startAttack, updateAttack,
        resetForRound,
        canAct, canBlock, isAlive
    });
})();
