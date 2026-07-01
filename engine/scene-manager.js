/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Scene Manager
 *  Initialisation et gestion de la scène Three.js
 * ============================================
 */

const SceneManager = (() => {
    'use strict';

    let renderer  = null;
    let scene     = null;
    let camera    = null;
    let container = null;
    let clock     = null;

    /* ---- Lumières ---- */
    let ambientLight     = null;
    let directionalLight = null;
    let pointLights      = [];

    /* ---- Initialisation ---- */
    function init(containerId) {
        try {
            container = document.getElementById(containerId);
            if (!container) {
                throw new Error(`Conteneur #${containerId} introuvable`);
            }

            /* Horloge */
            clock = new THREE.Clock();

            /* Renderer */
            renderer = new THREE.WebGLRenderer({
                antialias: true,
                alpha: false
            });
            renderer.setSize(container.clientWidth, container.clientHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.2;
            renderer.outputEncoding = THREE.sRGBEncoding;
            container.appendChild(renderer.domElement);

            /* Scène */
            scene = new THREE.Scene();
            scene.fog = new THREE.FogExp2(0x0a0a1a, 0.02);

            /* Caméra */
            const aspect = container.clientWidth / container.clientHeight;
            camera = new THREE.PerspectiveCamera(
                GAME_CONSTANTS.CAMERA_FOV,
                aspect,
                GAME_CONSTANTS.CAMERA_NEAR,
                GAME_CONSTANTS.CAMERA_FAR
            );
            camera.position.set(0, GAME_CONSTANTS.CAMERA_HEIGHT, GAME_CONSTANTS.CAMERA_DISTANCE);
            camera.lookAt(0, 1, 0);

            /* Lumières */
            setupLights();

            /* Redimensionnement */
            window.addEventListener('resize', onResize);

            Logger.info('SceneManager', 'Scène Three.js initialisée avec succès');
            return true;

        } catch (err) {
            ErrorHandler.fatal('SceneManager', 'Échec d\'initialisation de la scène 3D', err.message);
            return false;
        }
    }

    /* ---- Configuration des lumières ---- */
    function setupLights() {
        /* Ambiante */
        ambientLight = new THREE.AmbientLight(0x334466, 0.6);
        scene.add(ambientLight);

        /* Directionnelle (soleil) */
        directionalLight = new THREE.DirectionalLight(0xffeedd, 1.2);
        directionalLight.position.set(5, 10, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width  = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far  = 50;
        directionalLight.shadow.camera.left   = -15;
        directionalLight.shadow.camera.right  =  15;
        directionalLight.shadow.camera.top    =  15;
        directionalLight.shadow.camera.bottom = -15;
        scene.add(directionalLight);
    }

    /* ---- Gestion du redimensionnement ---- */
    function onResize() {
        if (!container || !camera || !renderer) return;

        const w = container.clientWidth;
        const h = container.clientHeight;

        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    /* ---- Rendu ---- */
    function render() {
        if (renderer && scene && camera) {
            renderer.render(scene, camera);
        }
    }

    /* ---- Nettoyage de la scène ---- */
    function clearScene() {
        while (scene.children.length > 0) {
            const child = scene.children[0];
            if (child.geometry)  child.geometry.dispose();
            if (child.material) {
                if (Array.isArray(child.material)) {
                    child.material.forEach(m => m.dispose());
                } else {
                    child.material.dispose();
                }
            }
            scene.remove(child);
        }
        pointLights = [];
        setupLights();
    }

    /* ---- Ajout de lumière ponctuelle ---- */
    function addPointLight(color, intensity, distance, x, y, z) {
        const light = new THREE.PointLight(color, intensity, distance);
        light.position.set(x, y, z);
        scene.add(light);
        pointLights.push(light);
        return light;
    }

    /* ---- Configuration de l'ambiance ---- */
    function setAmbiance(fogColor, fogDensity, ambientColor, ambientIntensity) {
        scene.fog = new THREE.FogExp2(fogColor, fogDensity);
        scene.background = new THREE.Color(fogColor);
        ambientLight.color.set(ambientColor);
        ambientLight.intensity = ambientIntensity;
    }

    /* ---- Accesseurs ---- */
    function getRenderer()  { return renderer; }
    function getScene()     { return scene; }
    function getCamera()    { return camera; }
    function getClock()     { return clock; }
    function getDeltaTime() { return clock ? clock.getDelta() : 0; }

    /* ---- Destruction ---- */
    function dispose() {
        window.removeEventListener('resize', onResize);
        clearScene();
        if (renderer) {
            renderer.dispose();
            if (container && renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        }
        renderer = null;
        scene = null;
        camera = null;
        Logger.info('SceneManager', 'Scène détruite');
    }

    /* ---- API publique ---- */
    return Object.freeze({
        init, render, clearScene, dispose,
        addPointLight, setAmbiance,
        getRenderer, getScene, getCamera, getClock, getDeltaTime
    });
})();
