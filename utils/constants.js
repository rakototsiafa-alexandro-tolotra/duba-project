/**
 * ============================================
 *  DUAL BATTLE (DuBa) — Constants
 *  Constantes globales du jeu
 * ============================================
 */

const GAME_CONSTANTS = Object.freeze({

    /* ---- Métadonnées ---- */
    TITLE:   'Dual Battle',
    VERSION: '1.0.0',
    ALIAS:   'DuBa',

    /* ---- Dimensions de la scène ---- */
    ARENA_WIDTH:   20,
    ARENA_DEPTH:   14,
    ARENA_HEIGHT:  10,

    /* ---- Combat ---- */
    MAX_HEALTH:         100,
    MAX_HEAT:           100,
    ROUND_TIME:         60,
    ROUNDS_TO_WIN:      2,
    RAGE_THRESHOLD:     0.25,
    RAGE_DAMAGE_BONUS:  0.30,
    HEAT_PER_HIT:       8,
    HEAT_BURST_COST:    50,
    HEAT_SMASH_COST:    100,
    COMBO_WINDOW_MS:    400,
    JUGGLE_GRAVITY:     -25,
    BLOCK_DAMAGE_RATIO: 0.15,

    /* ---- Physique ---- */
    GRAVITY:            -30,
    GROUND_Y:           0,
    MOVE_SPEED:         5,
    DASH_SPEED:         10,
    JUMP_FORCE:         12,
    PUSH_BACK_FORCE:    3,

    /* ---- Caméra ---- */
    CAMERA_FOV:         60,
    CAMERA_NEAR:        0.1,
    CAMERA_FAR:         1000,
    CAMERA_HEIGHT:      4,
    CAMERA_DISTANCE:    8,
    CAMERA_LERP_SPEED:  0.05,

    /* ---- Personnages ---- */
    CHARACTER_SCALE:    1.0,
    HITBOX_WIDTH:       0.8,
    HITBOX_HEIGHT:      1.8,
    HITBOX_DEPTH:       0.6,

    /* ---- Particules ---- */
    MAX_PARTICLES:      200,
    PARTICLE_LIFETIME:  1.0,

    /* ---- Timing ---- */
    FIXED_TIMESTEP:     1 / 60,
    KO_PAUSE_MS:        2000,
    ROUND_INTRO_MS:     3000,
    VICTORY_PAUSE_MS:   4000,

    /* ---- Couleurs thématiques ---- */
    COLORS: Object.freeze({
        PRIMARY:        '#ff3c00',
        SECONDARY:      '#00d4ff',
        ACCENT:         '#ffd700',
        RAGE_RED:       '#ff1a1a',
        HEAT_ORANGE:    '#ff8800',
        HEALTH_GREEN:   '#00ff66',
        HEALTH_RED:     '#ff2222',
        BG_DARK:        '#0a0a0f',
        BG_PANEL:       '#12121a',
        TEXT_PRIMARY:   '#ffffff',
        TEXT_SECONDARY: '#aaaacc'
    }),

    /* ---- États du jeu ---- */
    GAME_STATES: Object.freeze({
        BOOT:             'BOOT',
        MENU:             'MENU',
        CHARACTER_SELECT: 'CHARACTER_SELECT',
        ARENA_SELECT:     'ARENA_SELECT',
        LOADING:          'LOADING',
        FIGHT_INTRO:      'FIGHT_INTRO',
        FIGHTING:         'FIGHTING',
        ROUND_END:        'ROUND_END',
        MATCH_END:        'MATCH_END',
        RESULTS:          'RESULTS',
        SETTINGS:         'SETTINGS',
        PAUSED:           'PAUSED'
    }),

    /* ---- États du combattant ---- */
    FIGHTER_STATES: Object.freeze({
        IDLE:        'IDLE',
        WALK_FWD:    'WALK_FWD',
        WALK_BACK:   'WALK_BACK',
        JUMP:        'JUMP',
        CROUCH:      'CROUCH',
        ATTACK:      'ATTACK',
        BLOCKING:    'BLOCKING',
        HIT_STUN:    'HIT_STUN',
        KNOCKED_DOWN:'KNOCKED_DOWN',
        JUGGLE:      'JUGGLE',
        RAGE_ART:    'RAGE_ART',
        HEAT_BURST:  'HEAT_BURST',
        HEAT_SMASH:  'HEAT_SMASH',
        VICTORY:     'VICTORY',
        DEFEAT:      'DEFEAT'
    }),

    /* ---- Types d'attaque ---- */
    ATTACK_TYPES: Object.freeze({
        HIGH:   'HIGH',
        MID:    'MID',
        LOW:    'LOW',
        UNBLOCKABLE: 'UNBLOCKABLE'
    })
});
