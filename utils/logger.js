/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Logger
 *  Système de journalisation avec niveaux
 * ============================================
 */

const Logger = (() => {
    'use strict';

    const LogLevel = Object.freeze({
        DEBUG: 0,
        INFO:  1,
        WARN:  2,
        ERROR: 3,
        NONE:  4
    });

    let currentLevel = LogLevel.DEBUG;

    const COLORS = {
        [LogLevel.DEBUG]: '#888888',
        [LogLevel.INFO]:  '#4fc3f7',
        [LogLevel.WARN]:  '#ffa726',
        [LogLevel.ERROR]: '#ef5350'
    };

    /* ---- Formatage ---- */
    function timestamp() {
        const d = new Date();
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const ss = String(d.getSeconds()).padStart(2, '0');
        const ms = String(d.getMilliseconds()).padStart(3, '0');
        return `${hh}:${mm}:${ss}.${ms}`;
    }

    function output(level, label, module, message, data) {
        if (level < currentLevel) return;

        const color = COLORS[level] || '#ffffff';
        const time  = timestamp();

        console.log(
            `%c[${time}] %c[${label}] %c[${module}] %c${message}`,
            'color:#666',
            `color:${color}; font-weight:bold`,
            'color:#aaa',
            'color:#eee',
            data !== undefined ? data : ''
        );
    }

    /* ---- API publique ---- */
    return Object.freeze({
        LogLevel,

        setLevel(level) {
            currentLevel = level;
        },

        debug(module, msg, data) { output(LogLevel.DEBUG, 'DEBUG', module, msg, data); },
        info(module, msg, data)  { output(LogLevel.INFO,  'INFO',  module, msg, data); },
        warn(module, msg, data)  { output(LogLevel.WARN,  'WARN',  module, msg, data); },
        error(module, msg, data) { output(LogLevel.ERROR, 'ERROR', module, msg, data); }
    });
})();
