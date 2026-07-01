/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Animation Manager
 *  Gestionnaire central des animations 3D
 * ============================================
 */

const AnimationManager = (() => {
    'use strict';

    const STATES = GAME_CONSTANTS.FIGHTER_STATES;

    /**
     * Met à jour l'animation d'un combattant
     * @param {Object} fighter - Données du combattant
     * @param {Object} model   - { group, bodyParts }
     * @param {number} dt      - Delta time
     */
    function update(fighter, model, dt) {
        if (!model || !model.bodyParts) return;

        fighter.animTimer += dt;
        const t = fighter.animTimer;

        switch (fighter.state) {
            case STATES.IDLE:
                IdleAnimations.animate(model.bodyParts, t);
                break;

            case STATES.WALK_FWD:
            case STATES.WALK_BACK:
                IdleAnimations.animateWalk(model.bodyParts, t);
                break;

            case STATES.JUMP:
                IdleAnimations.animateJump(model.bodyParts, t);
                break;

            case STATES.ATTACK:
                AttackAnimations.animate(model.bodyParts, fighter, t);
                break;

            case STATES.BLOCKING:
                HitAnimations.animateBlock(model.bodyParts, t);
                break;

            case STATES.HIT_STUN:
                HitAnimations.animateHitStun(model.bodyParts, t);
                break;

            case STATES.KNOCKED_DOWN:
                HitAnimations.animateKnockdown(model.bodyParts, t);
                break;

            case STATES.JUGGLE:
                HitAnimations.animateJuggle(model.bodyParts, t);
                break;

            case STATES.RAGE_ART:
            case STATES.HEAT_BURST:
            case STATES.HEAT_SMASH:
                SpecialAnimations.animate(model.bodyParts, fighter.state, t);
                break;

            case STATES.VICTORY:
                SpecialAnimations.animateVictory(model.bodyParts, t);
                break;

            case STATES.DEFEAT:
                SpecialAnimations.animateDefeat(model.bodyParts, t);
                break;

            default:
                IdleAnimations.animate(model.bodyParts, t);
                break;
        }
    }

    /** Reset toutes les rotations à zéro */
    function resetPose(bodyParts) {
        for (const key of Object.keys(bodyParts)) {
            const part = bodyParts[key];
            if (part && part.rotation) {
                part.rotation.x = 0;
                part.rotation.z = key === 'armL' ? 0.3 : key === 'armR' ? -0.3 : 0;
            }
        }
    }

    return Object.freeze({ update, resetPose });
})();
