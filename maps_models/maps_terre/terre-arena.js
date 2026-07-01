/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Terre Arena
 *  Arène « Temple de la Terre »
 * ============================================
 */

const TerreArena = (() => {
    'use strict';

    function build(scene) {
        /* Ambiance : lueur orange, brume terreuse */
        SceneManager.setAmbiance(0x1a0f05, 0.03, 0x886644, 0.7);

        /* Sol craquelé */
        const floor = ArenaBuilder.createFloor(0x664422, 0x331100, 0.15);
        scene.add(floor);

        /* Grille de fissures sur le sol */
        for (let i = 0; i < 8; i++) {
            const geo = new THREE.BoxGeometry(
                0.05 + Math.random() * 0.03,
                0.02,
                2 + Math.random() * 4
            );
            const mat = new THREE.MeshBasicMaterial({ color: 0xff6600, transparent: true, opacity: 0.5 });
            const crack = new THREE.Mesh(geo, mat);
            crack.position.set(
                (Math.random() - 0.5) * 16,
                0.01,
                (Math.random() - 0.5) * 10
            );
            crack.rotation.y = Math.random() * Math.PI;
            scene.add(crack);
        }

        /* Piliers de pierre */
        const pillars = ArenaBuilder.createPillars(0x554433, 0xff6600, 4);
        scene.add(pillars);

        /* Murs */
        const walls = ArenaBuilder.createWalls(0x443322, 5, 0.1);
        scene.add(walls);

        /* Rochers décoratifs */
        for (let i = 0; i < 6; i++) {
            const size = 0.3 + Math.random() * 0.6;
            const geo = new THREE.DodecahedronGeometry(size, 0);
            const mat = new THREE.MeshPhongMaterial({
                color: 0x665544,
                shininess: 10
            });
            const rock = new THREE.Mesh(geo, mat);
            rock.position.set(
                (Math.random() > 0.5 ? 1 : -1) * (7 + Math.random() * 2),
                size * 0.5,
                (Math.random() - 0.5) * 10
            );
            rock.rotation.set(Math.random(), Math.random(), Math.random());
            rock.castShadow = true;
            scene.add(rock);
        }

        /* Lumières chaudes */
        SceneManager.addPointLight(0xff6600, 1.5, 15, -5, 3, 0);
        SceneManager.addPointLight(0xff4400, 1.5, 15, 5, 3, 0);
        SceneManager.addPointLight(0xffaa00, 0.8, 20, 0, 6, -5);
    }

    return Object.freeze({ build });
})();
