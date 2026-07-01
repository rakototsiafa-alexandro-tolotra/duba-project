/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Error Handler
 *  Gestion centralisée des erreurs
 * ============================================
 */

const ErrorHandler = (() => {
    'use strict';

    /* ---- Niveaux d'erreur ---- */
    const Level = Object.freeze({
        INFO:    'INFO',
        WARN:    'WARN',
        ERROR:   'ERROR',
        FATAL:   'FATAL'
    });

    /* ---- Journal interne ---- */
    const errorLog = [];
    const MAX_LOG_SIZE = 200;

    /* ---- Overlay d'erreur (UI) ---- */
    let overlayEl = null;

    function createOverlay() {
        if (overlayEl) return;

        overlayEl = document.createElement('div');
        overlayEl.id = 'duba-error-overlay';
        overlayEl.style.cssText = `
            position: fixed; inset: 0; z-index: 99999;
            background: rgba(0,0,0,0.85);
            color: #ff4444; font-family: monospace;
            padding: 2rem; overflow-y: auto;
            display: none; flex-direction: column; gap: 1rem;
        `;

        const title = document.createElement('h2');
        title.textContent = '⚠ DUAL BATTLE — Erreur Fatale';
        title.style.cssText = 'color:#ff6666; margin:0;';

        const messageEl = document.createElement('pre');
        messageEl.id = 'duba-error-message';
        messageEl.style.cssText = 'white-space:pre-wrap; color:#ffaaaa; font-size:14px;';

        const closeBtn = document.createElement('button');
        closeBtn.textContent = 'Fermer';
        closeBtn.style.cssText = `
            padding: 10px 24px; background: #ff4444; color: #000;
            border: none; cursor: pointer; font-weight: bold;
            font-size: 16px; border-radius: 4px; align-self: flex-start;
        `;
        closeBtn.addEventListener('click', hideOverlay);

        overlayEl.append(title, messageEl, closeBtn);
        document.body.appendChild(overlayEl);
    }

    function showOverlay(message) {
        createOverlay();
        const msgEl = document.getElementById('duba-error-message');
        if (msgEl) msgEl.textContent = message;
        overlayEl.style.display = 'flex';
    }

    function hideOverlay() {
        if (overlayEl) overlayEl.style.display = 'none';
    }

    /* ---- Enregistrement d'erreur ---- */
    function log(level, source, message, data = null) {
        const entry = {
            timestamp: new Date().toISOString(),
            level,
            source,
            message,
            data
        };

        errorLog.push(entry);
        if (errorLog.length > MAX_LOG_SIZE) {
            errorLog.shift();
        }

        /* Sortie console */
        const prefix = `[DuBa:${level}] [${source}]`;
        switch (level) {
            case Level.INFO:  console.info(prefix, message, data || '');  break;
            case Level.WARN:  console.warn(prefix, message, data || '');  break;
            case Level.ERROR: console.error(prefix, message, data || ''); break;
            case Level.FATAL:
                console.error(prefix, message, data || '');
                showOverlay(`${source}\n\n${message}\n\n${data ? JSON.stringify(data, null, 2) : ''}`);
                break;
        }

        return entry;
    }

    /* ---- Raccourcis ---- */
    function info(source, msg, data)  { return log(Level.INFO, source, msg, data);  }
    function warn(source, msg, data)  { return log(Level.WARN, source, msg, data);  }
    function error(source, msg, data) { return log(Level.ERROR, source, msg, data); }
    function fatal(source, msg, data) { return log(Level.FATAL, source, msg, data); }

    /* ---- Capture globale ---- */
    function init() {
        window.onerror = (message, source, lineno, colno, err) => {
            log(Level.ERROR, 'GlobalHandler', `${message} (${source}:${lineno}:${colno})`, err?.stack);
            return false;
        };

        window.addEventListener('unhandledrejection', (event) => {
            log(Level.ERROR, 'PromiseHandler', 'Promesse rejetée non gérée', event.reason);
        });

        info('ErrorHandler', 'Système de gestion d\'erreurs initialisé');
    }

    /* ---- API publique ---- */
    return Object.freeze({
        Level,
        init,
        log,
        info,
        warn,
        error,
        fatal,
        getLog: () => [...errorLog],
        clearLog: () => { errorLog.length = 0; }
    });
})();
