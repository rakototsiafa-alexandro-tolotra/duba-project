/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Command List
 *  Mapping des actions vers les attaques
 * ============================================
 */

const CommandList = (() => {
    'use strict';

    /**
     * Résout une action d'input en données d'attaque
     * @param {string} action  - Action (LP, RP, LK, RK, SP1, SP2)
     * @param {Object} fighter - Données du combattant
     * @returns {Object|null}  - Données de l'attaque ou null
     */
    function resolveAttack(action, fighter) {
        const attacks = fighter.attacks;
        if (!attacks || attacks.length === 0) return null;

        switch (action) {
            case 'LP':  return attacks.find(a => a.key === 'LP')  || null;
            case 'RP':  return attacks.find(a => a.key === 'RP')  || null;
            case 'LK':  return attacks.find(a => a.key === 'LK')  || null;
            case 'RK':  return attacks.find(a => a.key === 'RK')  || null;
            case 'SP1': return attacks.find(a => a.key === 'SP1') || null;
            case 'SP2': return attacks.find(a => a.key === 'SP2') || null;
            default:    return null;
        }
    }

    /** Liste des actions d'attaque */
    const ATTACK_ACTIONS = Object.freeze(['LP', 'RP', 'LK', 'RK', 'SP1', 'SP2']);

    /** Liste des actions de mouvement */
    const MOVE_ACTIONS = Object.freeze(['UP', 'DOWN', 'LEFT', 'RIGHT']);

    /** Vérifie si une action est un mouvement */
    function isMoveAction(action) {
        return MOVE_ACTIONS.includes(action);
    }

    /** Vérifie si une action est une attaque */
    function isAttackAction(action) {
        return ATTACK_ACTIONS.includes(action);
    }

    return Object.freeze({
        resolveAttack,
        ATTACK_ACTIONS,
        MOVE_ACTIONS,
        isMoveAction,
        isAttackAction
    });
})();
