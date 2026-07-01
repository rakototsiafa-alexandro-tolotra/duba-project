/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Attack Animations
 *  Animations de coups (poings et pieds)
 * ============================================
 */

const AttackAnimations = (() => {
    'use strict';

    /**
     * Anime un coup en fonction de la touche
     */
    function animate(bp, fighter, t) {
        if (!fighter.currentAttack) {
            IdleAnimations.animate(bp, t);
            return;
        }

        const key   = fighter.currentAttack.key;
        const phase = fighter.attackPhase;
        const timer = fighter.attackTimer;

        switch (key) {
            case 'LP': animateLeftPunch(bp, phase, timer);   break;
            case 'RP': animateRightPunch(bp, phase, timer);  break;
            case 'LK': animateLeftKick(bp, phase, timer);    break;
            case 'RK': animateRightKick(bp, phase, timer);   break;
            case 'SP1': animateSpecial1(bp, phase, timer);   break;
            case 'SP2': animateSpecial2(bp, phase, timer);   break;
            default:   IdleAnimations.animate(bp, t);        break;
        }
    }

    /* ---- Poing Gauche ---- */
    function animateLeftPunch(bp, phase, t) {
        if (phase === 'startup') {
            /* Préparation : bras recule */
            if (bp.armL)     bp.armL.rotation.x = -0.6 - t * 3;
            if (bp.forearmL) bp.forearmL.rotation.x = -1.2;
            if (bp.torso)    bp.torso.rotation.z = 0.1;
        } else if (phase === 'active') {
            /* Frappe : bras propulsé en avant */
            if (bp.armL)     bp.armL.rotation.x = -1.5;
            if (bp.forearmL) bp.forearmL.rotation.x = -0.2;
            if (bp.fistL)    bp.fistL.position.z = 0.3;
            if (bp.torso)    bp.torso.rotation.z = -0.15;
        } else {
            /* Recovery : retour */
            const r = Math.min(t * 4, 1);
            if (bp.armL)     bp.armL.rotation.x = Helpers.lerp(-1.5, -0.4, r);
            if (bp.forearmL) bp.forearmL.rotation.x = Helpers.lerp(-0.2, -0.8, r);
            if (bp.fistL)    bp.fistL.position.z = Helpers.lerp(0.3, 0, r);
            if (bp.torso)    bp.torso.rotation.z = Helpers.lerp(-0.15, 0, r);
        }
    }

    /* ---- Poing Droit ---- */
    function animateRightPunch(bp, phase, t) {
        if (phase === 'startup') {
            if (bp.armR)     bp.armR.rotation.x = -0.6 - t * 3;
            if (bp.forearmR) bp.forearmR.rotation.x = -1.2;
            if (bp.torso)    bp.torso.rotation.z = -0.1;
        } else if (phase === 'active') {
            if (bp.armR)     bp.armR.rotation.x = -1.5;
            if (bp.forearmR) bp.forearmR.rotation.x = -0.2;
            if (bp.fistR)    bp.fistR.position.z = 0.3;
            if (bp.torso)    bp.torso.rotation.z = 0.15;
        } else {
            const r = Math.min(t * 4, 1);
            if (bp.armR)     bp.armR.rotation.x = Helpers.lerp(-1.5, -0.4, r);
            if (bp.forearmR) bp.forearmR.rotation.x = Helpers.lerp(-0.2, -0.8, r);
            if (bp.fistR)    bp.fistR.position.z = Helpers.lerp(0.3, 0, r);
            if (bp.torso)    bp.torso.rotation.z = Helpers.lerp(0.15, 0, r);
        }
    }

    /* ---- Coup de Pied Gauche ---- */
    function animateLeftKick(bp, phase, t) {
        if (phase === 'startup') {
            if (bp.legL)  bp.legL.rotation.x = -0.3 - t * 3;
            if (bp.shinL) bp.shinL.rotation.x = 0.5;
        } else if (phase === 'active') {
            if (bp.legL)  bp.legL.rotation.x = -1.2;
            if (bp.shinL) bp.shinL.rotation.x = 0.1;
            if (bp.torso) bp.torso.rotation.z = 0.1;
        } else {
            const r = Math.min(t * 3, 1);
            if (bp.legL)  bp.legL.rotation.x = Helpers.lerp(-1.2, 0, r);
            if (bp.shinL) bp.shinL.rotation.x = Helpers.lerp(0.1, 0, r);
            if (bp.torso) bp.torso.rotation.z = Helpers.lerp(0.1, 0, r);
        }
    }

    /* ---- Coup de Pied Droit ---- */
    function animateRightKick(bp, phase, t) {
        if (phase === 'startup') {
            if (bp.legR)  bp.legR.rotation.x = -0.3 - t * 3;
            if (bp.shinR) bp.shinR.rotation.x = 0.5;
        } else if (phase === 'active') {
            if (bp.legR)  bp.legR.rotation.x = -1.3;
            if (bp.shinR) bp.shinR.rotation.x = 0.1;
            if (bp.torso) bp.torso.rotation.z = -0.12;
        } else {
            const r = Math.min(t * 3, 1);
            if (bp.legR)  bp.legR.rotation.x = Helpers.lerp(-1.3, 0, r);
            if (bp.shinR) bp.shinR.rotation.x = Helpers.lerp(0.1, 0, r);
            if (bp.torso) bp.torso.rotation.z = Helpers.lerp(-0.12, 0, r);
        }
    }

    /* ---- Spécial 1 (coup de force) ---- */
    function animateSpecial1(bp, phase, t) {
        if (phase === 'startup') {
            /* Les deux bras se préparent */
            if (bp.armL) { bp.armL.rotation.x = -1.0; bp.armL.rotation.z = 0.8; }
            if (bp.armR) { bp.armR.rotation.x = -1.0; bp.armR.rotation.z = -0.8; }
            if (bp.torso) bp.torso.rotation.x = 0.15;
        } else if (phase === 'active') {
            /* Frappe double en avant */
            if (bp.armL) { bp.armL.rotation.x = -1.5; bp.armL.rotation.z = 0.2; }
            if (bp.armR) { bp.armR.rotation.x = -1.5; bp.armR.rotation.z = -0.2; }
            if (bp.torso) bp.torso.rotation.x = -0.2;
        } else {
            const r = Math.min(t * 3, 1);
            if (bp.armL) {
                bp.armL.rotation.x = Helpers.lerp(-1.5, -0.4, r);
                bp.armL.rotation.z = Helpers.lerp(0.2, 0.3, r);
            }
            if (bp.armR) {
                bp.armR.rotation.x = Helpers.lerp(-1.5, -0.4, r);
                bp.armR.rotation.z = Helpers.lerp(-0.2, -0.3, r);
            }
            if (bp.torso) bp.torso.rotation.x = Helpers.lerp(-0.2, 0, r);
        }
    }

    /* ---- Spécial 2 (uppercut / launcher) ---- */
    function animateSpecial2(bp, phase, t) {
        if (phase === 'startup') {
            /* Accroupissement */
            if (bp.torso) bp.torso.position.y = 0.9;
            if (bp.legL)  bp.legL.rotation.x = -0.4;
            if (bp.legR)  bp.legR.rotation.x = -0.4;
            if (bp.armR)  bp.armR.rotation.x = 0.3;
        } else if (phase === 'active') {
            /* Uppercut montant */
            if (bp.torso) bp.torso.position.y = 1.3;
            if (bp.armR)  { bp.armR.rotation.x = -2.2; bp.armR.rotation.z = -0.5; }
            if (bp.fistR) bp.fistR.position.y = 1.5;
            if (bp.legL)  bp.legL.rotation.x = 0;
            if (bp.legR)  bp.legR.rotation.x = 0;
        } else {
            const r = Math.min(t * 2.5, 1);
            if (bp.torso) bp.torso.position.y = Helpers.lerp(1.3, 1.1, r);
            if (bp.armR) {
                bp.armR.rotation.x = Helpers.lerp(-2.2, -0.4, r);
                bp.armR.rotation.z = Helpers.lerp(-0.5, -0.3, r);
            }
            if (bp.fistR) bp.fistR.position.y = Helpers.lerp(1.5, 0.7, r);
        }
    }

    return Object.freeze({ animate });
})();
