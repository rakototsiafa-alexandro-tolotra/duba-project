/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Feu Arena
 *  Arène « Forge du Feu »
 * ============================================
 */

const FeuArena = (() => {
    'use strict';

    function build(scene) {
        SceneManager.setAmbiance(0x1a0500, 0.025, 0xaa3300, 0.6);

        /* Sol de roche volcanique */
        const floor = ArenaBuilder.createFloor(0x331100, 0xff2200, 0.25);
        scene.add(floor);

        /* Rivières de lave */
        for (let i = 0; i < 5; i++) {
            const geo = new THREE.PlaneGeometry(0.3 + Math.random() * 0.2, 6 + Math.random() * 6);
            const mat = new THREE.MeshBasicMaterial({
                color: 0xff4400,
                transparent: true,
                opacity: 0.7 + Math.random() * 0.3
            });
            const lava = new THREE.Mesh(geo, mat);
            lava.rotation.x = -Math.PI / 2;
            lava.position.set(
                (Math.random() - 0.5) * 14,
                0.02,
                (Math.random() - 0.5) * 8
            );
            lava.rotation.z = Math.random() * Math.PI;
            scene.add(lava);
        }

        /* Colonnes de feu (piliers lumineux) */
        const pillars = ArenaBuilder.createPillars(0x441100, 0xff3300, 4);
        scene.add(pillars);

        /* Murs brûlants */
        const walls = ArenaBuilder.createWalls(0x220500, 6, 0.12);
        scene.add(walls);

        /* Rochers volcaniques */
        for (let i = 0; i < 4; i++) {
            const geo = new THREE.DodecahedronGeometry(0.4 + Math.random() * 0.5, 1);
            const mat = new THREE.MeshPhongMaterial({
                color: 0x221100,
                emissive: 0xff2200,
                emissiveIntensity: 0.2,
                shininess: 5
            });
            const rock = new THREE.Mesh(geo, mat);
            const side = i % 2 === 0 ? -1 : 1;
            rock.position.set(side * (8 + Math.random()), 0.3, (Math.random() - 0.5) * 10);
            rock.castShadow = true;
            scene.add(rock);
        }

        /* Lumières rouge/orange */
        SceneManager.addPointLight(0xff2200, 2.0, 20, -4, 2, 0);
        SceneManager.addPointLight(0xff4400, 2.0, 20, 4, 2, 0);
        SceneManager.addPointLight(0xff6600, 1.5, 25, 0, 5, -3);
        SceneManager.addPointLight(0xff0000, 1.0, 15, 0, 0.5, 0);
    }

    return Object.freeze({ build });
})();
