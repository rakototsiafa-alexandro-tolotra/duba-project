/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Physics Engine
 *  Physique simplifiée : gravité et collisions
 * ============================================
 */

const Physics = (() => {
    'use strict';

    const GRAVITY   = GAME_CONSTANTS.GRAVITY;
    const GROUND_Y  = GAME_CONSTANTS.GROUND_Y;

    /* ---- AABB (Axis-Aligned Bounding Box) ---- */

    /**
     * Crée une boîte de collision
     * @param {Object} center - {x, y, z}
     * @param {Object} size   - {w, h, d}
     */
    function createAABB(center, size) {
        return {
            minX: center.x - size.w / 2,
            maxX: center.x + size.w / 2,
            minY: center.y,
            maxY: center.y + size.h,
            minZ: center.z - size.d / 2,
            maxZ: center.z + size.d / 2
        };
    }

    /** Teste l'intersection de deux AABB */
    function testAABB(a, b) {
        return (
            a.minX <= b.maxX && a.maxX >= b.minX &&
            a.minY <= b.maxY && a.maxY >= b.minY &&
            a.minZ <= b.maxZ && a.maxZ >= b.minZ
        );
    }

    /* ---- Hitbox d'attaque ---- */

    /**
     * Crée une hitbox d'attaque relative au combattant
     * @param {Object} fighter   - Combattant avec position et direction
     * @param {Object} attackDef - Définition de l'attaque (range, width, height)
     */
    function createAttackHitbox(fighter, attackDef) {
        const dir = fighter.facingRight ? 1 : -1;
        const offsetX = dir * (attackDef.range / 2 + 0.3);

        return createAABB(
            {
                x: fighter.position.x + offsetX,
                y: fighter.position.y + (attackDef.heightOffset || 0.5),
                z: fighter.position.z
            },
            {
                w: attackDef.range || 1.0,
                h: attackDef.height || 0.8,
                d: attackDef.width  || 0.8
            }
        );
    }

    /** Teste si une attaque touche un combattant */
    function testAttackHit(attackerFighter, attackDef, defenderFighter) {
        const attackBox = createAttackHitbox(attackerFighter, attackDef);
        const defenderBox = createAABB(
            defenderFighter.position,
            {
                w: GAME_CONSTANTS.HITBOX_WIDTH,
                h: GAME_CONSTANTS.HITBOX_HEIGHT,
                d: GAME_CONSTANTS.HITBOX_DEPTH
            }
        );
        return testAABB(attackBox, defenderBox);
    }

    /* ---- Application de la gravité ---- */
    function applyGravity(fighter, deltaTime) {
        if (fighter.position.y > GROUND_Y || fighter.velocity.y > 0) {
            fighter.velocity.y += GRAVITY * deltaTime;
            fighter.position.y += fighter.velocity.y * deltaTime;

            /* Contrainte au sol */
            if (fighter.position.y <= GROUND_Y) {
                fighter.position.y = GROUND_Y;
                fighter.velocity.y = 0;
                fighter.isAirborne = false;
            }
        } else {
            fighter.isAirborne = false;
        }
    }

    /* ---- Limites de l'arène ---- */
    function clampToArena(fighter) {
        const halfW = GAME_CONSTANTS.ARENA_WIDTH / 2;
        const halfD = GAME_CONSTANTS.ARENA_DEPTH / 2;

        fighter.position.x = Helpers.clamp(fighter.position.x, -halfW, halfW);
        fighter.position.z = Helpers.clamp(fighter.position.z, -halfD, halfD);
    }

    /* ---- Push-back après un coup ---- */
    function applyPushBack(attacker, defender, force) {
        const dir = attacker.position.x < defender.position.x ? 1 : -1;
        defender.position.x += dir * force;
        attacker.position.x -= dir * force * 0.3;

        clampToArena(attacker);
        clampToArena(defender);
    }

    /* ---- Collision entre deux combattants (corps à corps) ---- */
    function resolveBodyCollision(fighterA, fighterB) {
        const dist = Math.abs(fighterA.position.x - fighterB.position.x);
        const minDist = GAME_CONSTANTS.HITBOX_WIDTH * 1.2;

        if (dist < minDist) {
            const overlap = (minDist - dist) / 2;
            const dir = fighterA.position.x < fighterB.position.x ? -1 : 1;

            fighterA.position.x += dir * overlap;
            fighterB.position.x -= dir * overlap;

            clampToArena(fighterA);
            clampToArena(fighterB);
        }
    }

    /* ---- Mise à jour physique complète ---- */
    function update(fighters, deltaTime) {
        for (const fighter of fighters) {
            /* Gravité */
            applyGravity(fighter, deltaTime);

            /* Mouvement horizontal */
            fighter.position.x += fighter.velocity.x * deltaTime;
            fighter.position.z += fighter.velocity.z * deltaTime;

            /* Limites de l'arène */
            clampToArena(fighter);
        }

        /* Collision corps à corps */
        if (fighters.length >= 2) {
            resolveBodyCollision(fighters[0], fighters[1]);
        }
    }

    /* ---- API publique ---- */
    return Object.freeze({
        createAABB,
        testAABB,
        createAttackHitbox,
        testAttackHit,
        applyGravity,
        clampToArena,
        applyPushBack,
        resolveBodyCollision,
        update
    });
})();
