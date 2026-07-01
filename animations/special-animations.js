/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Special Animations
 *  Animations Rage Art, Heat, Victoire, Défaite
 * ============================================
 */

const SpecialAnimations = (() => {
    'use strict';

    const STATES = GAME_CONSTANTS.FIGHTER_STATES;

    /** Animation des coups spéciaux (Rage Art, Heat) */
    function animate(bp, state, t) {
        switch (state) {
            case STATES.RAGE_ART:   animateRageArt(bp, t);   break;
            case STATES.HEAT_BURST: animateHeatBurst(bp, t); break;
            case STATES.HEAT_SMASH: animateHeatSmash(bp, t); break;
        }
    }

    /** Rage Art — Pose puissante + frappe */
    function animateRageArt(bp, t) {
        if (t < 0.5) {
            /* Phase de charge — accroupissement */
            const p = t / 0.5;
            if (bp.torso) {
                bp.torso.position.y = Helpers.lerp(1.1, 0.85, p);
                bp.torso.rotation.x = Helpers.lerp(0, 0.3, p);
            }
            if (bp.armL) { bp.armL.rotation.x = Helpers.lerp(-0.4, -0.8, p); bp.armL.rotation.z = Helpers.lerp(0.3, 0.8, p); }
            if (bp.armR) { bp.armR.rotation.x = Helpers.lerp(-0.4, -0.8, p); bp.armR.rotation.z = Helpers.lerp(-0.3, -0.8, p); }
            if (bp.legL) bp.legL.rotation.x = Helpers.lerp(0, -0.5, p);
            if (bp.legR) bp.legR.rotation.x = Helpers.lerp(0, -0.5, p);
        } else if (t < 1.0) {
            /* Phase de frappe — propulsion */
            const p = (t - 0.5) / 0.5;
            if (bp.torso) {
                bp.torso.position.y = Helpers.lerp(0.85, 1.2, p);
                bp.torso.rotation.x = Helpers.lerp(0.3, -0.3, p);
            }
            if (bp.armR) {
                bp.armR.rotation.x = Helpers.lerp(-0.8, -2.5, p);
                bp.armR.rotation.z = Helpers.lerp(-0.8, -0.2, p);
            }
            if (bp.armL) { bp.armL.rotation.x = -0.5; bp.armL.rotation.z = 0.5; }
            if (bp.legL) bp.legL.rotation.x = Helpers.lerp(-0.5, 0.3, p);
        } else {
            /* Recovery */
            const p = Math.min((t - 1.0) * 2, 1);
            if (bp.torso) bp.torso.position.y = Helpers.lerp(1.2, 1.1, p);
            if (bp.armR) bp.armR.rotation.x = Helpers.lerp(-2.5, -0.4, p);
        }
    }

    /** Heat Burst — Dash offensif avec aura */
    function animateHeatBurst(bp, t) {
        const lean = Math.min(t * 5, 1);

        /* Inclinaison vers l'avant */
        if (bp.torso) bp.torso.rotation.x = -0.4 * lean;

        /* Bras en arrière */
        if (bp.armL) { bp.armL.rotation.x = 0.6 * lean; bp.armL.rotation.z = 0.6; }
        if (bp.armR) { bp.armR.rotation.x = 0.6 * lean; bp.armR.rotation.z = -0.6; }

        /* Jambes en course */
        if (bp.legL) bp.legL.rotation.x = Math.sin(t * 15) * 0.5;
        if (bp.legR) bp.legR.rotation.x = -Math.sin(t * 15) * 0.5;
    }

    /** Heat Smash — Coup dévastateur */
    function animateHeatSmash(bp, t) {
        if (t < 0.3) {
            /* Préparation */
            const p = t / 0.3;
            if (bp.armR) { bp.armR.rotation.x = Helpers.lerp(-0.4, 0.5, p); bp.armR.rotation.z = Helpers.lerp(-0.3, -1.0, p); }
            if (bp.torso) bp.torso.rotation.z = Helpers.lerp(0, -0.2, p);
        } else if (t < 0.6) {
            /* Frappe */
            const p = (t - 0.3) / 0.3;
            if (bp.armR) { bp.armR.rotation.x = Helpers.lerp(0.5, -2.0, p); bp.armR.rotation.z = Helpers.lerp(-1.0, 0, p); }
            if (bp.torso) bp.torso.rotation.z = Helpers.lerp(-0.2, 0.2, p);
        } else {
            /* Recovery */
            const p = Math.min((t - 0.6) * 2, 1);
            if (bp.armR) bp.armR.rotation.x = Helpers.lerp(-2.0, -0.4, p);
            if (bp.torso) bp.torso.rotation.z = Helpers.lerp(0.2, 0, p);
        }
    }

    /** Victoire — Pose héroïque */
    function animateVictory(bp, t) {
        const p = Math.min(t * 2, 1);
        const pump = Math.sin(t * 3) * 0.05;

        /* Bras levé en victoire */
        if (bp.armR) {
            bp.armR.rotation.x = Helpers.lerp(-0.4, -2.8, p);
            bp.armR.rotation.z = Helpers.lerp(-0.3, -0.3, p) + pump;
        }
        if (bp.fistR) bp.fistR.position.y = Helpers.lerp(0.7, 1.8, p);

        /* Autre bras sur la hanche */
        if (bp.armL) {
            bp.armL.rotation.x = 0;
            bp.armL.rotation.z = Helpers.lerp(0.3, 0.6, p);
        }

        /* Torse droit et fier */
        if (bp.torso) {
            bp.torso.rotation.x = -0.1 * p;
            bp.torso.position.y = 1.1 + pump;
        }
    }

    /** Défaite — Effondrement */
    function animateDefeat(bp, t) {
        const p = Math.min(t, 1);

        /* Torse s'affaisse */
        if (bp.torso) {
            bp.torso.position.y = Helpers.lerp(1.1, 0.6, p);
            bp.torso.rotation.x = Helpers.lerp(0, 0.5, p);
        }

        /* Tête baissée */
        if (bp.head) {
            bp.head.position.y = Helpers.lerp(1.6, 0.9, p);
            bp.head.rotation.x = Helpers.lerp(0, 0.5, p);
        }
        if (bp.hair) bp.hair.position.y = Helpers.lerp(1.7, 1.0, p);

        /* Bras pendants */
        if (bp.armL) { bp.armL.rotation.x = 0.3 * p; bp.armL.rotation.z = 0.4 + 0.4 * p; }
        if (bp.armR) { bp.armR.rotation.x = 0.3 * p; bp.armR.rotation.z = -0.4 - 0.4 * p; }

        /* Genoux fléchis */
        if (bp.legL) bp.legL.rotation.x = -0.4 * p;
        if (bp.legR) bp.legR.rotation.x = -0.3 * p;
    }

    return Object.freeze({
        animate,
        animateVictory,
        animateDefeat
    });
})();
