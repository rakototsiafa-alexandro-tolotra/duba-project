/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Character Data
 *  Données de tous les personnages jouables
 * ============================================
 */

const CharacterData = (() => {
    'use strict';

    const ATK = GAME_CONSTANTS.ATTACK_TYPES;

    /* ---- Définitions des personnages ---- */
    const characters = [
        {
            id: 'kaelen',
            name: 'KAELEN',
            title: 'Le Poing de Feu',
            element: 'fire',
            style: 'Arts Martiaux Mixtes',
            description: 'Un guerrier maîtrisant le feu, inspiré des arts martiaux traditionnels.',
            colors: {
                primary:   0xff3c00,
                secondary: 0xff8800,
                accent:    0xffcc00,
                skin:      0xd4a574,
                hair:      0x1a1a1a
            },
            stats: {
                power:   8,
                speed:   6,
                defense: 7,
                range:   5
            },
            attacks: [
                {
                    name: 'Poing Gauche',
                    key: 'LP',
                    damage: 8,
                    type: ATK.HIGH,
                    startup: 0.05,
                    active: 0.08,
                    recovery: 0.12,
                    hitStun: 0.2,
                    blockStun: 0.1,
                    range: 1.0,
                    height: 0.5,
                    width: 0.6,
                    heightOffset: 1.0,
                    color: 0xff6600
                },
                {
                    name: 'Poing Droit',
                    key: 'RP',
                    damage: 12,
                    type: ATK.HIGH,
                    startup: 0.08,
                    active: 0.1,
                    recovery: 0.15,
                    hitStun: 0.3,
                    blockStun: 0.15,
                    range: 1.2,
                    height: 0.5,
                    width: 0.6,
                    heightOffset: 1.0,
                    color: 0xff4400
                },
                {
                    name: 'Coup de Pied Gauche',
                    key: 'LK',
                    damage: 10,
                    type: ATK.MID,
                    startup: 0.07,
                    active: 0.1,
                    recovery: 0.14,
                    hitStun: 0.25,
                    blockStun: 0.12,
                    range: 1.3,
                    height: 0.6,
                    width: 0.7,
                    heightOffset: 0.5,
                    color: 0xff8800
                },
                {
                    name: 'Coup de Pied Droit',
                    key: 'RK',
                    damage: 14,
                    type: ATK.LOW,
                    startup: 0.1,
                    active: 0.12,
                    recovery: 0.18,
                    hitStun: 0.35,
                    blockStun: 0.15,
                    range: 1.4,
                    height: 0.6,
                    width: 0.8,
                    heightOffset: 0.3,
                    color: 0xff2200
                },
                {
                    name: 'Flamme Furieuse',
                    key: 'SP1',
                    damage: 18,
                    type: ATK.MID,
                    startup: 0.15,
                    active: 0.15,
                    recovery: 0.25,
                    hitStun: 0.4,
                    blockStun: 0.2,
                    range: 1.8,
                    height: 1.0,
                    width: 1.0,
                    heightOffset: 0.5,
                    launcher: false,
                    color: 0xff3300
                },
                {
                    name: 'Uppercut Infernal',
                    key: 'SP2',
                    damage: 20,
                    type: ATK.HIGH,
                    startup: 0.12,
                    active: 0.12,
                    recovery: 0.3,
                    hitStun: 0.5,
                    blockStun: 0.25,
                    range: 1.0,
                    height: 1.2,
                    width: 0.8,
                    heightOffset: 0.8,
                    launcher: true,
                    launchForce: 10,
                    color: 0xff0000
                }
            ]
        },

        {
            id: 'nyra',
            name: 'NYRA',
            title: 'La Tempête du Ciel',
            element: 'air',
            style: 'Capoeira / Acrobatique',
            description: 'Combattante agile utilisant des mouvements acrobatiques liés au vent.',
            colors: {
                primary:   0x00ccff,
                secondary: 0x88eeff,
                accent:    0xffffff,
                skin:      0x8b6f47,
                hair:      0xeeeeff
            },
            stats: {
                power:   5,
                speed:   9,
                defense: 5,
                range:   7
            },
            attacks: [
                {
                    name: 'Jab Rapide',
                    key: 'LP',
                    damage: 6,
                    type: ATK.HIGH,
                    startup: 0.03,
                    active: 0.06,
                    recovery: 0.08,
                    hitStun: 0.15,
                    blockStun: 0.08,
                    range: 0.9,
                    height: 0.4,
                    width: 0.5,
                    heightOffset: 1.0,
                    color: 0x66ddff
                },
                {
                    name: 'Crochet Aérien',
                    key: 'RP',
                    damage: 10,
                    type: ATK.HIGH,
                    startup: 0.06,
                    active: 0.08,
                    recovery: 0.12,
                    hitStun: 0.25,
                    blockStun: 0.12,
                    range: 1.1,
                    height: 0.5,
                    width: 0.6,
                    heightOffset: 1.1,
                    color: 0x44ccee
                },
                {
                    name: 'Coup de Pied Circulaire',
                    key: 'LK',
                    damage: 9,
                    type: ATK.MID,
                    startup: 0.05,
                    active: 0.1,
                    recovery: 0.1,
                    hitStun: 0.2,
                    blockStun: 0.1,
                    range: 1.5,
                    height: 0.6,
                    width: 0.8,
                    heightOffset: 0.6,
                    color: 0x88eeff
                },
                {
                    name: 'Balayage Tempête',
                    key: 'RK',
                    damage: 12,
                    type: ATK.LOW,
                    startup: 0.08,
                    active: 0.12,
                    recovery: 0.15,
                    hitStun: 0.3,
                    blockStun: 0.12,
                    range: 1.6,
                    height: 0.4,
                    width: 1.0,
                    heightOffset: 0.1,
                    color: 0x00aadd
                },
                {
                    name: 'Tornade Foudroyante',
                    key: 'SP1',
                    damage: 16,
                    type: ATK.MID,
                    startup: 0.1,
                    active: 0.2,
                    recovery: 0.2,
                    hitStun: 0.35,
                    blockStun: 0.18,
                    range: 2.0,
                    height: 1.5,
                    width: 1.2,
                    heightOffset: 0.3,
                    color: 0x00ccff
                },
                {
                    name: 'Cyclone Ascendant',
                    key: 'SP2',
                    damage: 22,
                    type: ATK.MID,
                    startup: 0.12,
                    active: 0.15,
                    recovery: 0.28,
                    hitStun: 0.45,
                    blockStun: 0.22,
                    range: 1.2,
                    height: 2.0,
                    width: 1.0,
                    heightOffset: 0.2,
                    launcher: true,
                    launchForce: 12,
                    color: 0x00eeff
                }
            ]
        },

        {
            id: 'gorath',
            name: 'GORATH',
            title: 'Le Titan de la Terre',
            element: 'earth',
            style: 'Lutte / Force Brute',
            description: 'Colosse puissant qui écrase ses adversaires avec la force de la terre.',
            colors: {
                primary:   0x886622,
                secondary: 0x554411,
                accent:    0xddaa33,
                skin:      0xc49a6c,
                hair:      0x332211
            },
            stats: {
                power:   10,
                speed:   4,
                defense: 9,
                range:   4
            },
            attacks: [
                {
                    name: 'Marteau Gauche',
                    key: 'LP',
                    damage: 10,
                    type: ATK.HIGH,
                    startup: 0.08,
                    active: 0.1,
                    recovery: 0.15,
                    hitStun: 0.3,
                    blockStun: 0.15,
                    range: 1.0,
                    height: 0.6,
                    width: 0.7,
                    heightOffset: 1.0,
                    color: 0xaa8833
                },
                {
                    name: 'Écrasement',
                    key: 'RP',
                    damage: 16,
                    type: ATK.HIGH,
                    startup: 0.12,
                    active: 0.12,
                    recovery: 0.2,
                    hitStun: 0.4,
                    blockStun: 0.2,
                    range: 1.1,
                    height: 0.7,
                    width: 0.8,
                    heightOffset: 0.8,
                    color: 0x886622
                },
                {
                    name: 'Coup de Genou',
                    key: 'LK',
                    damage: 12,
                    type: ATK.MID,
                    startup: 0.08,
                    active: 0.1,
                    recovery: 0.15,
                    hitStun: 0.3,
                    blockStun: 0.15,
                    range: 0.9,
                    height: 0.5,
                    width: 0.6,
                    heightOffset: 0.5,
                    color: 0x997733
                },
                {
                    name: 'Stomp Sismique',
                    key: 'RK',
                    damage: 15,
                    type: ATK.LOW,
                    startup: 0.15,
                    active: 0.15,
                    recovery: 0.22,
                    hitStun: 0.4,
                    blockStun: 0.2,
                    range: 1.5,
                    height: 0.3,
                    width: 1.5,
                    heightOffset: 0.0,
                    color: 0x664411
                },
                {
                    name: 'Charge Tellurique',
                    key: 'SP1',
                    damage: 22,
                    type: ATK.MID,
                    startup: 0.2,
                    active: 0.18,
                    recovery: 0.3,
                    hitStun: 0.5,
                    blockStun: 0.25,
                    range: 1.5,
                    height: 1.2,
                    width: 1.2,
                    heightOffset: 0.3,
                    color: 0xddaa33
                },
                {
                    name: 'Séisme Dévastateur',
                    key: 'SP2',
                    damage: 25,
                    type: ATK.UNBLOCKABLE,
                    startup: 0.3,
                    active: 0.2,
                    recovery: 0.4,
                    hitStun: 0.6,
                    blockStun: 0.3,
                    range: 2.0,
                    height: 0.5,
                    width: 2.0,
                    heightOffset: 0.0,
                    launcher: true,
                    launchForce: 8,
                    color: 0xff8800
                }
            ]
        },

        {
            id: 'liora',
            name: 'LIORA',
            title: 'L\'Ombre de l\'Eau',
            element: 'water',
            style: 'Ninjutsu / Vitesse',
            description: 'Ninja furtive qui frappe comme l\'eau, fluide et mortelle.',
            colors: {
                primary:   0x0044cc,
                secondary: 0x0088ff,
                accent:    0x00ffcc,
                skin:      0xfce4c7,
                hair:      0x000044
            },
            stats: {
                power:   6,
                speed:   10,
                defense: 4,
                range:   8
            },
            attacks: [
                {
                    name: 'Frappe Rapide',
                    key: 'LP',
                    damage: 7,
                    type: ATK.HIGH,
                    startup: 0.03,
                    active: 0.05,
                    recovery: 0.07,
                    hitStun: 0.15,
                    blockStun: 0.07,
                    range: 1.0,
                    height: 0.4,
                    width: 0.5,
                    heightOffset: 1.0,
                    color: 0x0088ff
                },
                {
                    name: 'Lame d\'Eau',
                    key: 'RP',
                    damage: 11,
                    type: ATK.MID,
                    startup: 0.06,
                    active: 0.08,
                    recovery: 0.1,
                    hitStun: 0.25,
                    blockStun: 0.1,
                    range: 1.4,
                    height: 0.5,
                    width: 0.6,
                    heightOffset: 0.8,
                    color: 0x0066dd
                },
                {
                    name: 'Coup de Pied Glissant',
                    key: 'LK',
                    damage: 9,
                    type: ATK.LOW,
                    startup: 0.05,
                    active: 0.08,
                    recovery: 0.1,
                    hitStun: 0.2,
                    blockStun: 0.1,
                    range: 1.5,
                    height: 0.3,
                    width: 0.8,
                    heightOffset: 0.1,
                    color: 0x0044cc
                },
                {
                    name: 'Cascade Tranchante',
                    key: 'RK',
                    damage: 13,
                    type: ATK.HIGH,
                    startup: 0.07,
                    active: 0.1,
                    recovery: 0.13,
                    hitStun: 0.3,
                    blockStun: 0.12,
                    range: 1.3,
                    height: 0.8,
                    width: 0.7,
                    heightOffset: 0.8,
                    color: 0x00aaff
                },
                {
                    name: 'Vague Assassine',
                    key: 'SP1',
                    damage: 17,
                    type: ATK.MID,
                    startup: 0.08,
                    active: 0.12,
                    recovery: 0.18,
                    hitStun: 0.35,
                    blockStun: 0.15,
                    range: 2.0,
                    height: 0.8,
                    width: 1.0,
                    heightOffset: 0.5,
                    color: 0x00ccff
                },
                {
                    name: 'Raz-de-Marée',
                    key: 'SP2',
                    damage: 23,
                    type: ATK.MID,
                    startup: 0.12,
                    active: 0.15,
                    recovery: 0.25,
                    hitStun: 0.5,
                    blockStun: 0.22,
                    range: 1.5,
                    height: 1.5,
                    width: 1.2,
                    heightOffset: 0.3,
                    launcher: true,
                    launchForce: 11,
                    color: 0x0055ff
                }
            ]
        }
    ];

    /* ---- Accesseurs ---- */
    function getAll()        { return characters; }
    function getById(id)     { return characters.find(c => c.id === id) || null; }
    function getByIndex(idx) { return characters[idx] || null; }
    function getCount()      { return characters.length; }

    /* ---- API publique ---- */
    return Object.freeze({ getAll, getById, getByIndex, getCount });
})();
