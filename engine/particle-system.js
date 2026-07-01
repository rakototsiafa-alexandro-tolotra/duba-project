/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Particle System
 *  Effets de particules pour impacts et pouvoirs
 * ============================================
 */

const ParticleSystem = (() => {
    'use strict';

    const particles = [];
    const MAX = GAME_CONSTANTS.MAX_PARTICLES;

    /* ---- Classe Particle ---- */
    class Particle {
        constructor(mesh, velocity, lifetime, fadeOut, scaleDecay) {
            this.mesh      = mesh;
            this.velocity  = velocity;
            this.lifetime  = lifetime;
            this.maxLife   = lifetime;
            this.fadeOut   = fadeOut !== false;
            this.scaleDecay = scaleDecay !== false;
            this.alive     = true;
        }

        update(dt) {
            if (!this.alive) return;

            this.lifetime -= dt;
            if (this.lifetime <= 0) {
                this.alive = false;
                return;
            }

            /* Mouvement */
            this.mesh.position.x += this.velocity.x * dt;
            this.mesh.position.y += this.velocity.y * dt;
            this.mesh.position.z += this.velocity.z * dt;

            /* Gravité légère */
            this.velocity.y -= 5 * dt;

            /* Fade-out */
            const ratio = this.lifetime / this.maxLife;
            if (this.fadeOut && this.mesh.material) {
                this.mesh.material.opacity = ratio;
            }
            if (this.scaleDecay) {
                const s = ratio;
                this.mesh.scale.set(s, s, s);
            }
        }
    }

    /* ---- Spawn de particules ---- */

    /** Particule unique */
    function spawn(position, color, size, velocity, lifetime) {
        if (particles.length >= MAX) {
            cleanup();
            if (particles.length >= MAX) return null;
        }

        const scene = SceneManager.getScene();
        if (!scene) return null;

        const geometry = new THREE.SphereGeometry(size || 0.08, 6, 6);
        const material = new THREE.MeshBasicMaterial({
            color: color || 0xffffff,
            transparent: true,
            opacity: 1
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(position.x, position.y, position.z);
        scene.add(mesh);

        const particle = new Particle(
            mesh,
            velocity || { x: 0, y: 1, z: 0 },
            lifetime || GAME_CONSTANTS.PARTICLE_LIFETIME
        );
        particles.push(particle);
        return particle;
    }

    /** Éclat d'impact (burst de particules) */
    function burstImpact(position, color, count) {
        count = count || 15;
        for (let i = 0; i < count; i++) {
            const vel = {
                x: (Math.random() - 0.5) * 8,
                y: Math.random() * 6 + 1,
                z: (Math.random() - 0.5) * 4
            };
            spawn(position, color, 0.06 + Math.random() * 0.06, vel, 0.5 + Math.random() * 0.5);
        }
    }

    /** Traînée de Rage (aura rouge) */
    function rageAura(position) {
        for (let i = 0; i < 5; i++) {
            const vel = {
                x: (Math.random() - 0.5) * 1.5,
                y: Math.random() * 3 + 1,
                z: (Math.random() - 0.5) * 1.5
            };
            spawn(position, 0xff1a1a, 0.1, vel, 0.4);
        }
    }

    /** Effet Heat (particules oranges) */
    function heatEffect(position) {
        for (let i = 0; i < 8; i++) {
            const vel = {
                x: (Math.random() - 0.5) * 2,
                y: Math.random() * 4 + 2,
                z: (Math.random() - 0.5) * 2
            };
            const color = Math.random() > 0.5 ? 0xff8800 : 0xffcc00;
            spawn(position, color, 0.08, vel, 0.6);
        }
    }

    /** Étincelles au sol */
    function groundSparks(position) {
        for (let i = 0; i < 10; i++) {
            const vel = {
                x: (Math.random() - 0.5) * 6,
                y: Math.random() * 2 + 0.5,
                z: (Math.random() - 0.5) * 3
            };
            spawn(position, 0xffdd44, 0.04, vel, 0.3);
        }
    }

    /* ---- Mise à jour ---- */
    function update(deltaTime) {
        for (const p of particles) {
            p.update(deltaTime);
        }
        cleanup();
    }

    /* ---- Nettoyage ---- */
    function cleanup() {
        const scene = SceneManager.getScene();
        for (let i = particles.length - 1; i >= 0; i--) {
            if (!particles[i].alive) {
                const p = particles.splice(i, 1)[0];
                if (scene) scene.remove(p.mesh);
                p.mesh.geometry.dispose();
                p.mesh.material.dispose();
            }
        }
    }

    /** Supprime toutes les particules */
    function clearAll() {
        const scene = SceneManager.getScene();
        for (const p of particles) {
            if (scene) scene.remove(p.mesh);
            p.mesh.geometry.dispose();
            p.mesh.material.dispose();
        }
        particles.length = 0;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        spawn,
        burstImpact,
        rageAura,
        heatEffect,
        groundSparks,
        update,
        clearAll
    });
})();
