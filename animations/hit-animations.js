/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Hit Animations
 *  Animations de réception de coups
 * ============================================
 */

const HitAnimations = (() => {
    'use strict';

    /** Animation de hit stun (recul après un coup) */
    function animateHitStun(bp, t) {
        const shake = Math.sin(t * 30) * 0.05 * Math.max(0, 1 - t * 3);

        /* Torse recule et tremble */
        if (bp.torso) {
            bp.torso.rotation.x = 0.2;
            bp.torso.rotation.z = shake;
            bp.torso.position.y = 1.05;
        }

        /* Tête rejetée en arrière */
        if (bp.head) {
            bp.head.position.y = 1.55;
            bp.head.rotation.x = 0.3;
        }

        /* Bras relâchés */
        if (bp.armL) {
            bp.armL.rotation.x = 0.2 + shake;
            bp.armL.rotation.z = 0.5;
        }
        if (bp.armR) {
            bp.armR.rotation.x = 0.2 - shake;
            bp.armR.rotation.z = -0.5;
        }

        /* Jambes légèrement fléchies */
        if (bp.legL) bp.legL.rotation.x = -0.15;
        if (bp.legR) bp.legR.rotation.x = -0.1;
    }

    /** Animation de blocage */
    function animateBlock(bp, t) {
        const brace = Math.sin(t * 5) * 0.02;

        /* Garde haute — bras croisés */
        if (bp.armL) {
            bp.armL.rotation.x = -1.0;
            bp.armL.rotation.z = 0.1;
        }
        if (bp.armR) {
            bp.armR.rotation.x = -1.0;
            bp.armR.rotation.z = -0.1;
        }
        if (bp.forearmL) bp.forearmL.rotation.x = -1.4;
        if (bp.forearmR) bp.forearmR.rotation.x = -1.4;

        /* Posture défensive légèrement accroupie */
        if (bp.torso) {
            bp.torso.position.y = 1.05 + brace;
            bp.torso.rotation.x = 0.1;
        }

        if (bp.legL) bp.legL.rotation.x = -0.2;
        if (bp.legR) bp.legR.rotation.x = -0.2;
    }

    /** Animation de knockdown (au sol) */
    function animateKnockdown(bp, t) {
        /* Transition vers le sol */
        const fall = Math.min(t * 3, 1);

        if (bp.torso) {
            bp.torso.rotation.x = Helpers.lerp(0, 1.5, fall);
            bp.torso.position.y = Helpers.lerp(1.1, 0.3, fall);
        }

        if (bp.head) {
            bp.head.position.y = Helpers.lerp(1.6, 0.4, fall);
            bp.head.rotation.x = Helpers.lerp(0, -0.3, fall);
        }
        if (bp.hair) bp.hair.position.y = Helpers.lerp(1.7, 0.5, fall);

        /* Bras étalés */
        if (bp.armL) {
            bp.armL.rotation.z = Helpers.lerp(0.3, 1.2, fall);
            bp.armL.rotation.x = 0;
        }
        if (bp.armR) {
            bp.armR.rotation.z = Helpers.lerp(-0.3, -1.2, fall);
            bp.armR.rotation.x = 0;
        }

        /* Jambes relâchées */
        if (bp.legL) bp.legL.rotation.x = Helpers.lerp(0, 0.3, fall);
        if (bp.legR) bp.legR.rotation.x = Helpers.lerp(0, 0.1, fall);
    }

    /** Animation de juggle (en l'air après un launcher) */
    function animateJuggle(bp, t) {
        const spin = t * 5;

        /* Rotation du corps en l'air */
        if (bp.torso) {
            bp.torso.rotation.x = spin;
            bp.torso.rotation.z = Math.sin(spin) * 0.3;
        }

        /* Membres relâchés */
        if (bp.armL) {
            bp.armL.rotation.z = 0.8 + Math.sin(spin * 2) * 0.3;
            bp.armL.rotation.x = Math.cos(spin) * 0.5;
        }
        if (bp.armR) {
            bp.armR.rotation.z = -0.8 - Math.sin(spin * 2) * 0.3;
            bp.armR.rotation.x = Math.cos(spin) * 0.5;
        }

        if (bp.legL) bp.legL.rotation.x = Math.sin(spin) * 0.4;
        if (bp.legR) bp.legR.rotation.x = -Math.sin(spin) * 0.4;
    }

    return Object.freeze({
        animateHitStun,
        animateBlock,
        animateKnockdown,
        animateJuggle
    });
})();
