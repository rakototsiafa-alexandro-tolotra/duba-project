/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Combat System
 *  Système de combat : dégâts, blocage, Rage, Heat
 * ============================================
 */

const CombatSystem = (() => {
    'use strict';

    const STATES = GAME_CONSTANTS.FIGHTER_STATES;

    /* ---- Résolution d'un coup ---- */
    function resolveHit(attacker, defender, attackData) {
        const result = {
            hit:      false,
            blocked:  false,
            damage:   0,
            combo:    false,
            juggle:   false
        };

        /* Vérification de la portée (collision) */
        const inRange = Physics.testAttackHit(attacker, attackData, defender);
        if (!inRange) return result;

        /* Vérification du blocage */
        if (defender.state === STATES.BLOCKING && attackData.type !== GAME_CONSTANTS.ATTACK_TYPES.UNBLOCKABLE) {
            const blockSuccess = canBlockAttack(defender, attackData);
            if (blockSuccess) {
                result.blocked = true;
                result.damage = Math.floor(attackData.damage * GAME_CONSTANTS.BLOCK_DAMAGE_RATIO);

                Fighter.takeDamage(defender, result.damage);
                defender.blockStunTimer = attackData.blockStun || 0.2;

                /* Push-back réduit */
                Physics.applyPushBack(attacker, defender, GAME_CONSTANTS.PUSH_BACK_FORCE * 0.5);
                AudioManager.playBlock();

                return result;
            }
        }

        /* Coup touché */
        result.hit = true;

        /* Calcul des dégâts */
        let damage = attackData.damage;

        /* Bonus de Rage */
        if (attacker.rageActive) {
            damage = Math.floor(damage * (1 + GAME_CONSTANTS.RAGE_DAMAGE_BONUS));
        }

        /* Bonus de Heat */
        if (attacker.heatActive) {
            damage = Math.floor(damage * 1.15);
        }

        /* Scaling de combo (dégâts réduits dans les combos) */
        if (attacker.comboCount > 0) {
            const scaling = Math.max(0.3, 1 - attacker.comboCount * 0.1);
            damage = Math.floor(damage * scaling);
        }

        result.damage = damage;

        /* Appliquer les dégâts */
        const isKO = Fighter.takeDamage(defender, damage);

        /* Stun */
        Fighter.setState(defender, STATES.HIT_STUN);
        defender.stunTimer = attackData.hitStun || 0.3;
        Fighter.stopMovement(defender);

        /* Juggle (lancement en l'air) */
        if (attackData.launcher) {
            result.juggle = true;
            Fighter.setState(defender, STATES.JUGGLE);
            defender.velocity.y = attackData.launchForce || 8;
            defender.isAirborne = true;
        }

        /* Combo tracking */
        attacker.comboCount++;
        attacker.comboTimer = GAME_CONSTANTS.COMBO_WINDOW_MS / 1000;
        result.combo = attacker.comboCount > 1;

        /* Push-back */
        Physics.applyPushBack(attacker, defender, GAME_CONSTANTS.PUSH_BACK_FORCE);

        /* Heat gain */
        Fighter.addHeat(attacker, GAME_CONSTANTS.HEAT_PER_HIT);

        /* Effets visuels */
        const hitPos = {
            x: (attacker.position.x + defender.position.x) / 2,
            y: defender.position.y + 1,
            z: defender.position.z
        };
        ParticleSystem.burstImpact(hitPos, attackData.color || 0xffffff, 12);
        CameraController.shake(0.2 + damage * 0.01, 0.15);

        /* Son */
        AudioManager.playHit(damage / 20);

        return result;
    }

    /* ---- Vérification du type de blocage ---- */
    function canBlockAttack(defender, attackData) {
        /* Simplifié : blocage debout bloque HIGH et MID, blocage accroupi bloque LOW et MID */
        if (attackData.type === GAME_CONSTANTS.ATTACK_TYPES.UNBLOCKABLE) return false;

        /* Pour l'instant : blocage simple = tout bloquer sauf unblockable */
        return true;
    }

    /* ---- Rage Art ---- */
    function performRageArt(attacker, defender) {
        if (!attacker.rageActive || attacker.rageArtUsed) return false;

        attacker.rageArtUsed = true;
        attacker.rageActive = false;

        Fighter.setState(attacker, STATES.RAGE_ART);

        /* Dégâts massifs */
        const damage = 35;
        const isKO = Fighter.takeDamage(defender, damage);

        Fighter.setState(defender, STATES.KNOCKED_DOWN);
        defender.knockdownTimer = 1.5;
        defender.velocity.y = 6;
        defender.velocity.x = attacker.facingRight ? 5 : -5;
        defender.isAirborne = true;

        /* Effets spectaculaires */
        const pos = { x: defender.position.x, y: 1.5, z: 0 };
        ParticleSystem.burstImpact(pos, 0xff1a1a, 40);
        CameraController.shake(0.8, 0.5);
        AudioManager.playSpecial();

        Logger.info('CombatSystem', `${attacker.name} RAGE ART ! Dégâts: ${damage}`);

        return true;
    }

    /* ---- Heat Burst (dash offensif) ---- */
    function performHeatBurst(attacker) {
        if (!Fighter.useHeat(attacker, GAME_CONSTANTS.HEAT_BURST_COST)) return false;

        Fighter.setState(attacker, STATES.HEAT_BURST);
        attacker.heatActive = true;
        attacker.heatTimer = 10;

        const dir = attacker.facingRight ? 1 : -1;
        attacker.velocity.x = dir * GAME_CONSTANTS.DASH_SPEED;

        ParticleSystem.heatEffect(attacker.position);
        AudioManager.playSpecial();

        Logger.info('CombatSystem', `${attacker.name} HEAT BURST !`);
        return true;
    }

    /* ---- Heat Smash (coup dévastateur) ---- */
    function performHeatSmash(attacker, defender) {
        if (!Fighter.useHeat(attacker, GAME_CONSTANTS.HEAT_SMASH_COST)) return false;

        Fighter.setState(attacker, STATES.HEAT_SMASH);
        attacker.heatActive = false;

        const damage = 28;
        Fighter.takeDamage(defender, damage);
        Fighter.setState(defender, STATES.KNOCKED_DOWN);
        defender.knockdownTimer = 1.2;

        const pos = { x: defender.position.x, y: 1.5, z: 0 };
        ParticleSystem.burstImpact(pos, 0xff8800, 30);
        ParticleSystem.heatEffect(pos);
        CameraController.shake(0.6, 0.4);
        AudioManager.playSpecial();

        Logger.info('CombatSystem', `${attacker.name} HEAT SMASH ! Dégâts: ${damage}`);
        return true;
    }

    /* ---- Mise à jour des timers de combat ---- */
    function updateTimers(fighter, dt) {
        /* Stun */
        if (fighter.stunTimer > 0) {
            fighter.stunTimer -= dt;
            if (fighter.stunTimer <= 0) {
                fighter.stunTimer = 0;
                if (fighter.state === STATES.HIT_STUN) {
                    Fighter.setState(fighter, STATES.IDLE);
                }
            }
        }

        /* Block stun */
        if (fighter.blockStunTimer > 0) {
            fighter.blockStunTimer -= dt;
            if (fighter.blockStunTimer <= 0) {
                fighter.blockStunTimer = 0;
            }
        }

        /* Knockdown */
        if (fighter.knockdownTimer > 0) {
            fighter.knockdownTimer -= dt;
            if (fighter.knockdownTimer <= 0 && !fighter.isAirborne) {
                fighter.knockdownTimer = 0;
                Fighter.setState(fighter, STATES.IDLE);
            }
        }

        /* Combo window */
        if (fighter.comboTimer > 0) {
            fighter.comboTimer -= dt;
            if (fighter.comboTimer <= 0) {
                fighter.comboCount = 0;
            }
        }

        /* Heat timer */
        if (fighter.heatActive && fighter.heatTimer > 0) {
            fighter.heatTimer -= dt;
            if (fighter.heatTimer <= 0) {
                fighter.heatActive = false;
            }
        }

        /* Rage aura particles */
        if (fighter.rageActive) {
            ParticleSystem.rageAura({
                x: fighter.position.x,
                y: fighter.position.y + 0.5,
                z: fighter.position.z
            });
        }
    }

    /* ---- API publique ---- */
    return Object.freeze({
        resolveHit,
        performRageArt,
        performHeatBurst,
        performHeatSmash,
        updateTimers
    });
})();
