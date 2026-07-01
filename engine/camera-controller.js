/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Camera Controller
 *  Caméra 3D dynamique style Tekken
 * ============================================
 */

const CameraController = (() => {
    'use strict';

    let camera       = null;
    let targetPos    = { x: 0, y: 0, z: 0 };
    let currentPos   = { x: 0, y: 4, z: 8 };
    let shakeAmount  = 0;
    let shakeDuration = 0;
    let shakeTimer   = 0;
    let introMode    = false;
    let introTimer   = 0;

    /* ---- Initialisation ---- */
    function init(cam) {
        camera = cam;
        currentPos = { x: 0, y: GAME_CONSTANTS.CAMERA_HEIGHT, z: GAME_CONSTANTS.CAMERA_DISTANCE };
        Logger.info('CameraController', 'Caméra initialisée');
    }

    /* ---- Mise à jour (appelée chaque frame) ---- */
    function update(fighterA, fighterB, deltaTime) {
        if (!camera) return;

        if (introMode) {
            updateIntro(deltaTime);
            return;
        }

        /* Centre entre les deux combattants */
        const centerX = (fighterA.position.x + fighterB.position.x) / 2;
        const centerY = Math.max(fighterA.position.y, fighterB.position.y) * 0.3 + 1.0;
        const centerZ = (fighterA.position.z + fighterB.position.z) / 2;

        /* Distance entre les combattants → ajuste le zoom */
        const dist = Math.abs(fighterA.position.x - fighterB.position.x);
        const zoomFactor = Helpers.clamp(dist * 0.6 + 4, 5, 14);

        /* Position cible de la caméra */
        targetPos.x = centerX;
        targetPos.y = GAME_CONSTANTS.CAMERA_HEIGHT + centerY * 0.3;
        targetPos.z = centerZ + zoomFactor;

        /* Interpolation fluide */
        const lerpSpeed = GAME_CONSTANTS.CAMERA_LERP_SPEED;
        currentPos.x = Helpers.lerp(currentPos.x, targetPos.x, lerpSpeed);
        currentPos.y = Helpers.lerp(currentPos.y, targetPos.y, lerpSpeed);
        currentPos.z = Helpers.lerp(currentPos.z, targetPos.z, lerpSpeed);

        /* Tremblement (screen shake) */
        let shakeX = 0, shakeY = 0;
        if (shakeTimer > 0) {
            shakeTimer -= deltaTime;
            const intensity = (shakeTimer / shakeDuration) * shakeAmount;
            shakeX = (Math.random() - 0.5) * intensity;
            shakeY = (Math.random() - 0.5) * intensity;
        }

        /* Appliquer la position */
        camera.position.set(
            currentPos.x + shakeX,
            currentPos.y + shakeY,
            currentPos.z
        );

        /* Regarder le centre */
        camera.lookAt(centerX, centerY, centerZ);
    }

    /* ---- Mode Introduction ---- */
    function startIntro(duration) {
        introMode = true;
        introTimer = 0;
        shakeDuration = duration || 3.0;
    }

    function updateIntro(deltaTime) {
        introTimer += deltaTime;
        const t = introTimer / shakeDuration;

        /* Rotation autour de l'arène */
        const angle = t * Math.PI * 0.5;
        const radius = 12 - t * 4;

        camera.position.set(
            Math.sin(angle) * radius,
            6 - t * 2,
            Math.cos(angle) * radius
        );
        camera.lookAt(0, 1, 0);

        if (t >= 1.0) {
            introMode = false;
        }
    }

    /* ---- Tremblement d'écran ---- */
    function shake(amount, duration) {
        shakeAmount  = amount || 0.3;
        shakeDuration = duration || 0.2;
        shakeTimer   = shakeDuration;
    }

    /* ---- Reset ---- */
    function reset() {
        currentPos = { x: 0, y: GAME_CONSTANTS.CAMERA_HEIGHT, z: GAME_CONSTANTS.CAMERA_DISTANCE };
        shakeTimer = 0;
        introMode = false;
        introTimer = 0;
        if (camera) {
            camera.position.set(currentPos.x, currentPos.y, currentPos.z);
            camera.lookAt(0, 1, 0);
        }
    }

    /* ---- API publique ---- */
    return Object.freeze({
        init,
        update,
        shake,
        startIntro,
        reset
    });
})();
