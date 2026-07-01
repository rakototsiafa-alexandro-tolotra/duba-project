/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Air Arena
 *  Arène « Ciel d'Air »
 * ============================================
 */

const AirArena = (() => {
    'use strict';

    function build(scene) {
        SceneManager.setAmbiance(0x88ccff, 0.01, 0xaaddff, 1.0);

        /* Plateforme principale flottante */
        const floor = ArenaBuilder.createFloor(0xccddee, 0x88bbdd, 0.08);
        scene.add(floor);

        /* Bords lumineux de la plateforme */
        const edgeGeo = new THREE.BoxGeometry(GAME_CONSTANTS.ARENA_WIDTH + 0.5, 0.3, GAME_CONSTANTS.ARENA_DEPTH + 0.5);
        const edgeMat = new THREE.MeshPhongMaterial({
            color: 0x88ccff,
            emissive: 0x44aaff,
            emissiveIntensity: 0.4,
            transparent: true,
            opacity: 0.6
        });
        const edge = new THREE.Mesh(edgeGeo, edgeMat);
        edge.position.y = -0.15;
        scene.add(edge);

        /* Nuages décoratifs */
        for (let i = 0; i < 12; i++) {
            const cloudGroup = new THREE.Group();
            const count = 3 + Math.floor(Math.random() * 3);
            for (let j = 0; j < count; j++) {
                const size = 0.8 + Math.random() * 1.5;
                const geo = new THREE.SphereGeometry(size, 8, 6);
                const mat = new THREE.MeshPhongMaterial({
                    color: 0xffffff,
                    transparent: true,
                    opacity: 0.4 + Math.random() * 0.3,
                    shininess: 10
                });
                const puff = new THREE.Mesh(geo, mat);
                puff.position.set(
                    (Math.random() - 0.5) * 3,
                    (Math.random() - 0.5) * 0.8,
                    (Math.random() - 0.5) * 2
                );
                cloudGroup.add(puff);
            }
            cloudGroup.position.set(
                (Math.random() - 0.5) * 40,
                -3 + Math.random() * 15,
                -10 - Math.random() * 20
            );
            scene.add(cloudGroup);
        }

        /* Petites plateformes flottantes */
        for (let i = 0; i < 4; i++) {
            const geo = new THREE.CylinderGeometry(1, 1.2, 0.3, 8);
            const mat = new THREE.MeshPhongMaterial({
                color: 0xbbccdd,
                emissive: 0x88aacc,
                emissiveIntensity: 0.2
            });
            const plat = new THREE.Mesh(geo, mat);
            const angle = (i / 4) * Math.PI * 2;
            plat.position.set(
                Math.cos(angle) * 12,
                -1 + Math.random() * 3,
                Math.sin(angle) * 8 - 3
            );
            plat.castShadow = true;
            scene.add(plat);
        }

        /* Lumières célestes */
        SceneManager.addPointLight(0xffffff, 1.0, 30, 0, 10, 0);
        SceneManager.addPointLight(0x88ccff, 0.8, 20, -5, 5, 0);
        SceneManager.addPointLight(0xaaddff, 0.8, 20, 5, 5, 0);
    }

    return Object.freeze({ build });
})();
