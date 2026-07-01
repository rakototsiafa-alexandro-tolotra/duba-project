/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Power Effects
 *  Effets visuels 3D des pouvoirs spéciaux
 * ============================================
 */

const PowerEffects = (() => {
    'use strict';

    /** Crée un effet de sphère d'énergie */
    function energySphere(position, color, radius, duration) {
        const scene = SceneManager.getScene();
        if (!scene) return null;

        const geo = new THREE.SphereGeometry(radius || 0.5, 16, 16);
        const mat = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: 0.7,
            side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(position.x, position.y, position.z);
        scene.add(mesh);

        /* Animation d'expansion et disparition */
        const startTime = performance.now();
        const dur = (duration || 0.5) * 1000;

        function animate() {
            const elapsed = performance.now() - startTime;
            const t = elapsed / dur;

            if (t >= 1) {
                scene.remove(mesh);
                geo.dispose();
                mat.dispose();
                return;
            }

            const scale = 1 + t * 2;
            mesh.scale.set(scale, scale, scale);
            mat.opacity = 0.7 * (1 - t);

            requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);

        return mesh;
    }

    /** Effet de traînée d'élément */
    function elementTrail(fighter, color, count) {
        const pos = fighter.position;
        for (let i = 0; i < (count || 5); i++) {
            const offset = {
                x: pos.x + (Math.random() - 0.5) * 0.5,
                y: pos.y + 0.5 + Math.random() * 1.0,
                z: pos.z + (Math.random() - 0.5) * 0.3
            };
            const vel = {
                x: (Math.random() - 0.5) * 2,
                y: Math.random() * 3 + 1,
                z: (Math.random() - 0.5) * 1
            };
            ParticleSystem.spawn(offset, color, 0.06 + Math.random() * 0.05, vel, 0.6);
        }
    }

    /** Onde de choc au sol */
    function shockwave(position, color, maxRadius) {
        const scene = SceneManager.getScene();
        if (!scene) return;

        const geo = new THREE.RingGeometry(0.1, 0.3, 32);
        const mat = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: 0.8,
            side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(geo, mat);
        ring.position.set(position.x, 0.05, position.z);
        ring.rotation.x = -Math.PI / 2;
        scene.add(ring);

        const startTime = performance.now();
        const dur = 600;
        const maxR = maxRadius || 3;

        function animate() {
            const elapsed = performance.now() - startTime;
            const t = elapsed / dur;

            if (t >= 1) {
                scene.remove(ring);
                geo.dispose();
                mat.dispose();
                return;
            }

            const scale = 1 + t * maxR * 3;
            ring.scale.set(scale, scale, scale);
            mat.opacity = 0.8 * (1 - t);

            requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);
    }

    /** Effet de Rage Art (aura + flash) */
    function rageArtEffect(fighter, color) {
        /* Aura intense */
        for (let i = 0; i < 30; i++) {
            const angle = (i / 30) * Math.PI * 2;
            const r = 0.5 + Math.random() * 0.5;
            const vel = {
                x: Math.cos(angle) * r * 3,
                y: Math.random() * 6 + 3,
                z: Math.sin(angle) * r * 2
            };
            const pos = {
                x: fighter.position.x,
                y: fighter.position.y + 0.5,
                z: fighter.position.z
            };
            ParticleSystem.spawn(pos, color, 0.1 + Math.random() * 0.08, vel, 1.0);
        }

        /* Onde de choc */
        shockwave(fighter.position, color, 4);

        /* Sphère d'énergie */
        energySphere(
            { x: fighter.position.x, y: fighter.position.y + 1, z: fighter.position.z },
            color, 0.8, 0.8
        );
    }

    /** Effet Heat Burst (traînée + flammes) */
    function heatBurstEffect(fighter) {
        for (let i = 0; i < 20; i++) {
            const vel = {
                x: (fighter.facingRight ? -1 : 1) * (Math.random() * 3 + 1),
                y: Math.random() * 2,
                z: (Math.random() - 0.5) * 2
            };
            const pos = {
                x: fighter.position.x,
                y: fighter.position.y + 0.5 + Math.random() * 0.5,
                z: fighter.position.z
            };
            const color = Math.random() > 0.5 ? 0xff8800 : 0xffcc00;
            ParticleSystem.spawn(pos, color, 0.08, vel, 0.5);
        }
    }

    return Object.freeze({
        energySphere,
        elementTrail,
        shockwave,
        rageArtEffect,
        heatBurstEffect
    });
})();
