/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Idle Animations
 *  Animations au repos, marche et saut
 * ============================================
 */

const IdleAnimations = (() => {
    'use strict';

    /** Respiration + balancement au repos */
    function animate(bp, t) {
        const breathe = Math.sin(t * 2.5) * 0.02;
        const sway    = Math.sin(t * 1.8) * 0.015;

        /* Torse monte/descend légèrement */
        if (bp.torso) {
            bp.torso.position.y = 1.1 + breathe;
            bp.torso.rotation.z = sway;
        }

        /* Tête suit le torse */
        if (bp.head)  bp.head.position.y = 1.6 + breathe;
        if (bp.hair)  bp.hair.position.y = 1.7 + breathe;

        /* Bras en garde */
        if (bp.armL) {
            bp.armL.rotation.z = 0.3 + Math.sin(t * 2) * 0.05;
            bp.armL.rotation.x = -0.4;
        }
        if (bp.armR) {
            bp.armR.rotation.z = -0.3 - Math.sin(t * 2) * 0.05;
            bp.armR.rotation.x = -0.4;
        }

        /* Avant-bras pliés en garde */
        if (bp.forearmL) {
            bp.forearmL.rotation.x = -0.8 + Math.sin(t * 2.5) * 0.05;
            bp.forearmL.position.y = 0.85;
        }
        if (bp.forearmR) {
            bp.forearmR.rotation.x = -0.8 - Math.sin(t * 2.5) * 0.05;
            bp.forearmR.position.y = 0.85;
        }

        /* Poings */
        if (bp.fistL) bp.fistL.position.y = 0.7 + breathe;
        if (bp.fistR) bp.fistR.position.y = 0.7 + breathe;

        /* Jambes stables */
        if (bp.legL)  bp.legL.rotation.x = 0;
        if (bp.legR)  bp.legR.rotation.x = 0;
        if (bp.shinL) bp.shinL.rotation.x = 0;
        if (bp.shinR) bp.shinR.rotation.x = 0;
    }

    /** Animation de marche */
    function animateWalk(bp, t) {
        const stride = Math.sin(t * 8) * 0.35;
        const arm    = Math.sin(t * 8) * 0.25;

        /* Jambes en mouvement */
        if (bp.legL)  bp.legL.rotation.x  =  stride;
        if (bp.legR)  bp.legR.rotation.x  = -stride;
        if (bp.shinL) bp.shinL.rotation.x = Math.max(0, -stride) * 0.5;
        if (bp.shinR) bp.shinR.rotation.x = Math.max(0,  stride) * 0.5;

        /* Bras balancent opposé aux jambes */
        if (bp.armL) {
            bp.armL.rotation.x = -0.3 - arm;
            bp.armL.rotation.z = 0.3;
        }
        if (bp.armR) {
            bp.armR.rotation.x = -0.3 + arm;
            bp.armR.rotation.z = -0.3;
        }

        /* Torse léger balancement */
        if (bp.torso) {
            bp.torso.rotation.z = Math.sin(t * 8) * 0.02;
            bp.torso.position.y = 1.1 + Math.abs(Math.sin(t * 8)) * 0.02;
        }

        if (bp.head) bp.head.position.y = 1.6 + Math.abs(Math.sin(t * 8)) * 0.02;
        if (bp.hair) bp.hair.position.y = 1.7 + Math.abs(Math.sin(t * 8)) * 0.02;
    }

    /** Animation de saut */
    function animateJump(bp, t) {
        /* Jambes repliées */
        if (bp.legL)  bp.legL.rotation.x  = -0.5;
        if (bp.legR)  bp.legR.rotation.x  = -0.3;
        if (bp.shinL) bp.shinL.rotation.x = 0.8;
        if (bp.shinR) bp.shinR.rotation.x = 0.6;

        /* Bras en l'air */
        if (bp.armL) {
            bp.armL.rotation.x = -0.8;
            bp.armL.rotation.z = 0.6;
        }
        if (bp.armR) {
            bp.armR.rotation.x = -0.8;
            bp.armR.rotation.z = -0.6;
        }
    }

    return Object.freeze({ animate, animateWalk, animateJump });
})();
