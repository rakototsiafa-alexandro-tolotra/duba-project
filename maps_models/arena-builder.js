/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Arena Builder
 *  Construction commune des arènes 3D
 * ============================================
 */

const ArenaBuilder = (() => {
    'use strict';

    let currentArena = null;

    /** Crée le sol de base d'une arène */
    function createFloor(color, emissive, emissiveIntensity) {
        const geo = new THREE.PlaneGeometry(
            GAME_CONSTANTS.ARENA_WIDTH,
            GAME_CONSTANTS.ARENA_DEPTH,
            20, 20
        );
        const mat = new THREE.MeshPhongMaterial({
            color: color,
            emissive: emissive || 0x000000,
            emissiveIntensity: emissiveIntensity || 0,
            shininess: 40,
            side: THREE.DoubleSide
        });
        const floor = new THREE.Mesh(geo, mat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = 0;
        floor.receiveShadow = true;

        return floor;
    }

    /** Crée les murs/limites d'une arène */
    function createWalls(color, height, opacity) {
        const walls = new THREE.Group();
        const h = height || 5;

        const wallMat = new THREE.MeshPhongMaterial({
            color: color,
            transparent: true,
            opacity: opacity || 0.15,
            side: THREE.DoubleSide
        });

        const halfW = GAME_CONSTANTS.ARENA_WIDTH / 2;
        const halfD = GAME_CONSTANTS.ARENA_DEPTH / 2;

        /* Mur gauche */
        const wallGeo = new THREE.PlaneGeometry(GAME_CONSTANTS.ARENA_DEPTH, h);
        const wallL = new THREE.Mesh(wallGeo, wallMat);
        wallL.position.set(-halfW, h / 2, 0);
        wallL.rotation.y = Math.PI / 2;
        walls.add(wallL);

        /* Mur droit */
        const wallR = new THREE.Mesh(wallGeo.clone(), wallMat);
        wallR.position.set(halfW, h / 2, 0);
        wallR.rotation.y = -Math.PI / 2;
        walls.add(wallR);

        /* Mur arrière */
        const backGeo = new THREE.PlaneGeometry(GAME_CONSTANTS.ARENA_WIDTH, h);
        const wallB = new THREE.Mesh(backGeo, wallMat);
        wallB.position.set(0, h / 2, -halfD);
        walls.add(wallB);

        return walls;
    }

    /** Crée des piliers décoratifs */
    function createPillars(color, emissive, count) {
        const group = new THREE.Group();
        const halfW = GAME_CONSTANTS.ARENA_WIDTH / 2 - 0.5;

        for (let i = 0; i < (count || 4); i++) {
            const geo = new THREE.CylinderGeometry(0.3, 0.35, 4, 8);
            const mat = new THREE.MeshPhongMaterial({
                color: color,
                emissive: emissive || 0x000000,
                emissiveIntensity: 0.3,
                shininess: 60
            });
            const pillar = new THREE.Mesh(geo, mat);

            const side = i % 2 === 0 ? -1 : 1;
            const depth = i < 2 ? -3 : 3;
            pillar.position.set(side * halfW, 2, depth);
            pillar.castShadow = true;
            group.add(pillar);

            /* Sommet du pilier */
            const topGeo = new THREE.SphereGeometry(0.4, 8, 8);
            const topMat = new THREE.MeshPhongMaterial({
                color: emissive || color,
                emissive: emissive || color,
                emissiveIntensity: 0.6
            });
            const top = new THREE.Mesh(topGeo, topMat);
            top.position.set(side * halfW, 4.2, depth);
            group.add(top);
        }

        return group;
    }

    /** Construit une arène par ID */
    function build(arenaId) {
        const scene = SceneManager.getScene();
        if (!scene) {
            ErrorHandler.error('ArenaBuilder', 'Scène non disponible');
            return;
        }

        switch (arenaId) {
            case 'terre':   TerreArena.build(scene);   break;
            case 'feu':     FeuArena.build(scene);     break;
            case 'eau':     EauArena.build(scene);     break;
            case 'air':     AirArena.build(scene);     break;
            case 'spacial': SpacialArena.build(scene); break;
            case 'neant':   NeantArena.build(scene);   break;
            default:
                ErrorHandler.warn('ArenaBuilder', `Arène inconnue: ${arenaId}, fallback Terre`);
                TerreArena.build(scene);
                break;
        }

        currentArena = arenaId;
        Logger.info('ArenaBuilder', `Arène "${arenaId}" construite`);
    }

    /** Données de toutes les arènes */
    function getArenaList() {
        return [
            { id: 'terre',   name: 'Temple de la Terre',  element: 'earth',  color: '#886622', description: 'Ruines volcaniques et sol fissuré' },
            { id: 'feu',     name: 'Forge du Feu',        element: 'fire',   color: '#ff3c00', description: 'Lave et flammes intenses' },
            { id: 'eau',     name: 'Abysses d\'Eau',      element: 'water',  color: '#0044cc', description: 'Temple sous-marin mystérieux' },
            { id: 'air',     name: 'Ciel d\'Air',         element: 'air',    color: '#00ccff', description: 'Plateformes flottantes dans les nuages' },
            { id: 'spacial', name: 'Station Spatiale',    element: 'space',  color: '#6600cc', description: 'Espace intersidéral et néons' },
            { id: 'neant',   name: 'Néant',               element: 'void',   color: '#1a1a2e', description: 'Le vide dimensionnel absolu' }
        ];
    }

    function getCurrentArena() { return currentArena; }

    return Object.freeze({
        createFloor, createWalls, createPillars,
        build, getArenaList, getCurrentArena
    });
})();
