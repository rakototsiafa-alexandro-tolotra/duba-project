/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Character Builder
 *  Construction 3D des personnages (Three.js)
 * ============================================
 */

const CharacterBuilder = (() => {
    'use strict';

    /**
     * Construit un modèle 3D de personnage articulé
     * @param {Object} charData - Données du personnage
     * @returns {Object} { group, bodyParts }
     */
    function build(charData) {
        const scene = SceneManager.getScene();
        if (!scene) {
            ErrorHandler.error('CharacterBuilder', 'Scène non disponible');
            return null;
        }

        const group = new THREE.Group();
        const colors = charData.colors;
        const bodyParts = {};

        /* ---- Matériaux ---- */
        const skinMat = new THREE.MeshPhongMaterial({
            color: colors.skin,
            shininess: 30
        });
        const clothMat = new THREE.MeshPhongMaterial({
            color: colors.primary,
            shininess: 60,
            emissive: colors.primary,
            emissiveIntensity: 0.1
        });
        const accentMat = new THREE.MeshPhongMaterial({
            color: colors.accent,
            shininess: 80,
            emissive: colors.accent,
            emissiveIntensity: 0.15
        });
        const hairMat = new THREE.MeshPhongMaterial({
            color: colors.hair,
            shininess: 20
        });

        /* ---- Corps (Torse) ---- */
        const torsoGeo = new THREE.BoxGeometry(0.55, 0.6, 0.3);
        bodyParts.torso = new THREE.Mesh(torsoGeo, clothMat);
        bodyParts.torso.position.y = 1.1;
        bodyParts.torso.castShadow = true;
        group.add(bodyParts.torso);

        /* ---- Ventre ---- */
        const bellyGeo = new THREE.BoxGeometry(0.45, 0.25, 0.25);
        bodyParts.belly = new THREE.Mesh(bellyGeo, clothMat);
        bodyParts.belly.position.y = 0.75;
        bodyParts.belly.castShadow = true;
        group.add(bodyParts.belly);

        /* ---- Tête ---- */
        const headGeo = new THREE.SphereGeometry(0.18, 12, 10);
        bodyParts.head = new THREE.Mesh(headGeo, skinMat);
        bodyParts.head.position.y = 1.6;
        bodyParts.head.castShadow = true;
        group.add(bodyParts.head);

        /* ---- Cheveux ---- */
        const hairGeo = new THREE.SphereGeometry(0.2, 10, 8);
        bodyParts.hair = new THREE.Mesh(hairGeo, hairMat);
        bodyParts.hair.position.y = 1.7;
        bodyParts.hair.scale.set(1, 0.8, 1);
        group.add(bodyParts.hair);

        /* ---- Bras gauche ---- */
        const armGeo = new THREE.CylinderGeometry(0.07, 0.06, 0.45, 8);
        bodyParts.armL = new THREE.Mesh(armGeo, skinMat);
        bodyParts.armL.position.set(-0.38, 1.1, 0);
        bodyParts.armL.rotation.z = 0.3;
        bodyParts.armL.castShadow = true;
        group.add(bodyParts.armL);

        /* ---- Bras droit ---- */
        bodyParts.armR = new THREE.Mesh(armGeo.clone(), skinMat);
        bodyParts.armR.position.set(0.38, 1.1, 0);
        bodyParts.armR.rotation.z = -0.3;
        bodyParts.armR.castShadow = true;
        group.add(bodyParts.armR);

        /* ---- Avant-bras gauche ---- */
        const forearmGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.35, 8);
        bodyParts.forearmL = new THREE.Mesh(forearmGeo, skinMat);
        bodyParts.forearmL.position.set(-0.48, 0.75, 0);
        bodyParts.forearmL.castShadow = true;
        group.add(bodyParts.forearmL);

        /* ---- Avant-bras droit ---- */
        bodyParts.forearmR = new THREE.Mesh(forearmGeo.clone(), skinMat);
        bodyParts.forearmR.position.set(0.48, 0.75, 0);
        bodyParts.forearmR.castShadow = true;
        group.add(bodyParts.forearmR);

        /* ---- Poings (gantelets) ---- */
        const fistGeo = new THREE.SphereGeometry(0.07, 8, 8);
        bodyParts.fistL = new THREE.Mesh(fistGeo, accentMat);
        bodyParts.fistL.position.set(-0.48, 0.55, 0);
        group.add(bodyParts.fistL);

        bodyParts.fistR = new THREE.Mesh(fistGeo.clone(), accentMat);
        bodyParts.fistR.position.set(0.48, 0.55, 0);
        group.add(bodyParts.fistR);

        /* ---- Jambe gauche ---- */
        const legGeo = new THREE.CylinderGeometry(0.08, 0.07, 0.5, 8);
        bodyParts.legL = new THREE.Mesh(legGeo, clothMat);
        bodyParts.legL.position.set(-0.15, 0.4, 0);
        bodyParts.legL.castShadow = true;
        group.add(bodyParts.legL);

        /* ---- Jambe droite ---- */
        bodyParts.legR = new THREE.Mesh(legGeo.clone(), clothMat);
        bodyParts.legR.position.set(0.15, 0.4, 0);
        bodyParts.legR.castShadow = true;
        group.add(bodyParts.legR);

        /* ---- Tibia gauche ---- */
        const shinGeo = new THREE.CylinderGeometry(0.07, 0.05, 0.4, 8);
        bodyParts.shinL = new THREE.Mesh(shinGeo, clothMat);
        bodyParts.shinL.position.set(-0.15, 0.0, 0);
        bodyParts.shinL.castShadow = true;
        group.add(bodyParts.shinL);

        /* ---- Tibia droit ---- */
        bodyParts.shinR = new THREE.Mesh(shinGeo.clone(), clothMat);
        bodyParts.shinR.position.set(0.15, 0.0, 0);
        bodyParts.shinR.castShadow = true;
        group.add(bodyParts.shinR);

        /* ---- Pieds ---- */
        const footGeo = new THREE.BoxGeometry(0.1, 0.06, 0.18);
        bodyParts.footL = new THREE.Mesh(footGeo, accentMat);
        bodyParts.footL.position.set(-0.15, -0.17, 0.04);
        group.add(bodyParts.footL);

        bodyParts.footR = new THREE.Mesh(footGeo.clone(), accentMat);
        bodyParts.footR.position.set(0.15, -0.17, 0.04);
        group.add(bodyParts.footR);

        /* ---- Bande / Ceinture d'élément ---- */
        const beltGeo = new THREE.TorusGeometry(0.28, 0.03, 8, 16);
        const beltMat = new THREE.MeshPhongMaterial({
            color: colors.secondary,
            emissive: colors.secondary,
            emissiveIntensity: 0.4,
            shininess: 100
        });
        bodyParts.belt = new THREE.Mesh(beltGeo, beltMat);
        bodyParts.belt.position.y = 0.65;
        bodyParts.belt.rotation.x = Math.PI / 2;
        group.add(bodyParts.belt);

        /* ---- Épaules (protection) ---- */
        const shoulderGeo = new THREE.SphereGeometry(0.1, 8, 8);
        bodyParts.shoulderL = new THREE.Mesh(shoulderGeo, accentMat);
        bodyParts.shoulderL.position.set(-0.35, 1.35, 0);
        group.add(bodyParts.shoulderL);

        bodyParts.shoulderR = new THREE.Mesh(shoulderGeo.clone(), accentMat);
        bodyParts.shoulderR.position.set(0.35, 1.35, 0);
        group.add(bodyParts.shoulderR);

        /* ---- Ajout à la scène ---- */
        group.castShadow = true;
        scene.add(group);

        Logger.info('CharacterBuilder', `Modèle 3D construit pour ${charData.name}`);

        return { group, bodyParts };
    }

    /**
     * Supprime un modèle 3D
     */
    function dispose(model) {
        if (!model || !model.group) return;

        const scene = SceneManager.getScene();
        model.group.traverse(child => {
            if (child.geometry) child.geometry.dispose();
            if (child.material) child.material.dispose();
        });
        if (scene) scene.remove(model.group);
    }

    /**
     * Met à jour la position et l'orientation d'un modèle
     */
    function updateTransform(model, fighter) {
        if (!model || !model.group) return;

        model.group.position.set(
            fighter.position.x,
            fighter.position.y,
            fighter.position.z
        );

        /* Orientation (face à l'adversaire) */
        model.group.scale.x = fighter.facingRight ? 1 : -1;
    }

    /* ---- API publique ---- */
    return Object.freeze({
        build,
        dispose,
        updateTransform
    });
})();
