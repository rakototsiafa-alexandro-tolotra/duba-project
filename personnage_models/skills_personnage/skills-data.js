/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Skills Data
 *  Données des compétences spéciales
 * ============================================
 */

const SkillsData = (() => {
    'use strict';

    const skills = {
        kaelen: {
            rageArt: {
                name: 'Inferno Absolu',
                damage: 35,
                description: 'Kaelen déchaîne un torrent de flammes dévastatrices.',
                color: 0xff0000,
                duration: 1.5
            },
            heatSmash: {
                name: 'Poing Solaire',
                damage: 28,
                description: 'Un poing chargé de la puissance du soleil.',
                color: 0xff8800
            }
        },
        nyra: {
            rageArt: {
                name: 'Ouragan Final',
                damage: 35,
                description: 'Nyra se transforme en tornade vivante.',
                color: 0x00eeff,
                duration: 1.5
            },
            heatSmash: {
                name: 'Lame de Vent',
                damage: 28,
                description: 'Une lame d\'air tranchante comme un rasoir.',
                color: 0x88eeff
            }
        },
        gorath: {
            rageArt: {
                name: 'Apocalypse Tellurique',
                damage: 40,
                description: 'Gorath fracture la terre sous ses pieds.',
                color: 0xddaa33,
                duration: 2.0
            },
            heatSmash: {
                name: 'Marteau de Gaia',
                damage: 32,
                description: 'Un coup de poing qui fait trembler le sol.',
                color: 0x886622
            }
        },
        liora: {
            rageArt: {
                name: 'Tsunami Mortel',
                damage: 35,
                description: 'Liora invoque un raz-de-marée dévastateur.',
                color: 0x0055ff,
                duration: 1.5
            },
            heatSmash: {
                name: 'Dague Abyssale',
                damage: 28,
                description: 'Une frappe surgie des profondeurs.',
                color: 0x00ccff
            }
        }
    };

    function getSkills(characterId) {
        return skills[characterId] || null;
    }

    function getRageArt(characterId) {
        return skills[characterId]?.rageArt || null;
    }

    function getHeatSmash(characterId) {
        return skills[characterId]?.heatSmash || null;
    }

    return Object.freeze({ getSkills, getRageArt, getHeatSmash });
})();
