/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Eau Arena
 *  Arène « Abysses d'Eau »
 * ============================================
 */

const EauArena = (() => {
    'use strict';

    function build(scene) {
        SceneManager.setAmbiance(0x001133, 0.035, 0x003366, 0.8);

        /* Sol marin */
        const floor = ArenaBuilder.createFloor(0x002244, 0x0044aa, 0.15);
        scene.add(floor);

        /* Colonnes coralliennes */
        for (let i = 0; i < 6; i++) {
            const h = 2 + Math.random() * 3;
            const geo = new THREE.CylinderGeometry(0.15, 0.25, h, 6);
            const mat = new THREE.MeshPhongMaterial({
                color: [0x00aa88, 0x0088aa, 0x44aacc, 0x008866][i % 4],
                emissive: 0x004466,
                emissiveIntensity: 0.2,
                shininess: 50
            });
            const coral = new THREE.Mesh(geo, mat);
            const side = i % 2 === 0 ? -1 : 1;
            coral.position.set(
                side * (6 + Math.random() * 3),
                h / 2,
                (Math.random() - 0.5) * 10
            );
            coral.rotation.z = (Math.random() - 0.5) * 0.2;
            coral.castShadow = true;
            scene.add(coral);
        }

        /* Bulles flottantes (sphères translucides) */
        for (let i = 0; i < 15; i++) {
            const size = 0.05 + Math.random() * 0.12;
            const geo = new THREE.SphereGeometry(size, 8, 8);
            const mat = new THREE.MeshPhongMaterial({
                color: 0x88ccff,
                transparent: true,
                opacity: 0.3,
                shininess: 100
            });
            const bubble = new THREE.Mesh(geo, mat);
            bubble.position.set(
                (Math.random() - 0.5) * 16,
                Math.random() * 6,
                (Math.random() - 0.5) * 10
            );
            scene.add(bubble);
        }

        /* Murs d'eau */
        const walls = ArenaBuilder.createWalls(0x003366, 6, 0.08);
        scene.add(walls);

        /* Piliers */
        const pillars = ArenaBuilder.createPillars(0x006699, 0x00aaff, 4);
        scene.add(pillars);

        /* Lumières bleues */
        SceneManager.addPointLight(0x0088ff, 1.5, 18, -3, 4, 0);
        SceneManager.addPointLight(0x00aaff, 1.5, 18, 3, 4, 0);
        SceneManager.addPointLight(0x0066cc, 1.0, 25, 0, 1, -4);
        SceneManager.addPointLight(0x00ccff, 0.6, 15, 0, 6, 2);
    }

    return Object.freeze({ build });
})();
