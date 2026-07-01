/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Skins Data
 *  Palettes de couleurs alternatives
 * ============================================
 */

const SkinsData = (() => {
    'use strict';

    const skins = {
        kaelen: [
            { name: 'Classique',    primary: 0xff3c00, secondary: 0xff8800, accent: 0xffcc00, skin: 0xd4a574, hair: 0x1a1a1a },
            { name: 'Ombre',        primary: 0x222222, secondary: 0x444444, accent: 0xff3300, skin: 0xd4a574, hair: 0x111111 },
            { name: 'Céleste',      primary: 0xffd700, secondary: 0xffee88, accent: 0xffffff, skin: 0xd4a574, hair: 0xccaa00 }
        ],
        nyra: [
            { name: 'Classique',    primary: 0x00ccff, secondary: 0x88eeff, accent: 0xffffff, skin: 0x8b6f47, hair: 0xeeeeff },
            { name: 'Orage',        primary: 0x6600cc, secondary: 0x9944ff, accent: 0xffcc00, skin: 0x8b6f47, hair: 0xcc88ff },
            { name: 'Aurore',       primary: 0xff66aa, secondary: 0xffaacc, accent: 0x66ffcc, skin: 0x8b6f47, hair: 0xff88cc }
        ],
        gorath: [
            { name: 'Classique',    primary: 0x886622, secondary: 0x554411, accent: 0xddaa33, skin: 0xc49a6c, hair: 0x332211 },
            { name: 'Obsidienne',   primary: 0x333333, secondary: 0x111111, accent: 0x00ff88, skin: 0xc49a6c, hair: 0x000000 },
            { name: 'Sable Doré',   primary: 0xddcc88, secondary: 0xbbaa66, accent: 0xff8844, skin: 0xc49a6c, hair: 0x998866 }
        ],
        liora: [
            { name: 'Classique',    primary: 0x0044cc, secondary: 0x0088ff, accent: 0x00ffcc, skin: 0xfce4c7, hair: 0x000044 },
            { name: 'Abysses',      primary: 0x000033, secondary: 0x003366, accent: 0x00ff66, skin: 0xfce4c7, hair: 0x001122 },
            { name: 'Corail',       primary: 0xff6666, secondary: 0xff9999, accent: 0xffcccc, skin: 0xfce4c7, hair: 0xcc3333 }
        ]
    };

    function getSkins(characterId) {
        return skins[characterId] || [];
    }

    function getSkin(characterId, skinIndex) {
        const charSkins = skins[characterId];
        if (!charSkins) return null;
        return charSkins[skinIndex] || charSkins[0];
    }

    function getSkinCount(characterId) {
        return (skins[characterId] || []).length;
    }

    return Object.freeze({ getSkins, getSkin, getSkinCount });
})();
