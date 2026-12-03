const DEBUG_CHEATS = false;

// --- Game Configuration ---
const CONFIG = {
    BASE_PLAYER_SPEED: 0.1,
    PLAYER_SPEED: 0.1, // Slower (was 0.15)
    ENEMY_BASE_SPEED: 0.03, // Slower (was 0.05)
    ENEMY_SPAWN_RATE: 3000, // Slower (was 2000)
    VOICE_COMMANDS: {
        'fire': { color: 0xff4500, damage: 100, range: 40, cooldown: 5000, type: 'projectile' },
        'frost': { color: 0x00ffff, damage: 20, range: 15, cooldown: 8000, type: 'nova' },
        'spark': { color: 0xffff00, damage: 150, range: 25, cooldown: 4000, type: 'strike' }
    }
};

const MAX_SPELL_LEVEL = 5;
const MAX_PASSIVE_LEVEL = 5;

const UI_TEXT = {
    en: {
        languageButton: 'РУССКИЙ',
        menuTitle: 'VOICE MAGE',
        start: 'ENTER THE ARENA',
        move: 'Move with {wasd} or {arrows}.',
        speak: 'Speak the spell names to cast them at enemies.',
        spells: 'Available spells: {fire}, {frost}, {spark}.',
        survive: 'Survive the waves, level up, and upgrade your magic.',
        level: 'Level',
        health: 'Health',
        time: 'Time',
        kills: 'Kills',
        ready: 'Ready...',
        listening: 'Listening...',
        cast: 'CAST:',
        levelUp: 'LEVEL UP!',
        upgradeSubtitle: 'Choose an upgrade to strengthen your magic',
        pause: 'GAME PAUSED',
        resume: 'RESUME',
        resetVoice: 'RESET VOICE',
        voiceReset: 'Voice recognition reset.',
        restart: 'RESTART',
        spellNames: { fire: 'FIRE', frost: 'FROST', spark: 'SPARK' },
        categories: { fire: 'FIRE UPGRADE', frost: 'FROST UPGRADE', spark: 'SPARK UPGRADE', passive: 'PASSIVE UPGRADE', boon: 'REPEATABLE BOON' },
        levelBadge: level => `LEVEL ${level}`,
        maxPowerup: 'MAX POWERUP',
        repeatable: 'REPEATABLE',
        godModeOn: 'GOD MODE: ON',
        godModeOff: 'GOD MODE: OFF',
        maxLevel: 'MAX',
        upgrades: {
            fire2: ['Kindled Shot', '+25% damage and faster fireballs.'],
            fire3: ['Twin Shot', 'Fire 2 angled fireballs; each pierces up to 3 targets.'],
            fire4: ['Infernal Core', '+25% damage and larger fireballs.'],
            fire5: ['Triple Hellfire', 'MAX POWERUP: 3-way spread, larger fireballs, higher damage, and 5-target piercing.'],
            frost2: ['Glacial Reach', 'Wider Frost Nova and a longer 3.2s slow.'],
            frost3: ['Brittle Chill', 'Slowed enemies take 25% bonus damage from subsequent hits.'],
            frost4: ['Absolute Zero', 'Wider nova and a heavier slow that reduces speed to 25%.'],
            frost5: ['Deep Freeze Nova', 'MAX POWERUP: expanded nova, 0.55s full freeze, heavy slow, and knockback.'],
            spark2: ['Forked Lightning', 'Strike 3 enemies and deal 25% more damage.'],
            spark3: ['Chain Arc', 'Lightning arcs to a nearby additional enemy for half damage.'],
            spark4: ['Storm Front', 'Strike 4 enemies and deal 25% more damage.'],
            spark5: ['Stormcall', 'MAX POWERUP: strike up to 5 enemies, chain arcs, and Shock targets for 2s.'],
            swiftBoots: level => ['Swift Boots', `Increase movement speed by 12% per level (now +${level * 12}%).`],
            vitality: () => ['Vitality', 'Gain 20 max HP and heal 20 HP immediately.'],
            arcaneFocus: level => ['Arcane Focus', `Increase spell damage and range by 8% per level (now +${level * 8}%).`],
            mendingSurge: ['Mending Surge', 'Restore 30 HP.'],
            arcaneSurge: ['Arcane Surge', 'Permanently increase all spell damage by 10%.'],
            vitalSurge: ['Vital Surge', 'Gain 15 max HP and heal 15 HP immediately.']
        },
        gameOver: (kills, level) => `Game Over! Kills: ${kills}, Level: ${level}`
    },
    ru: {
        languageButton: 'ENGLISH',
        menuTitle: 'ГОЛОСОВОЙ МАГ',
        start: 'ВОЙТИ НА АРЕНУ',
        move: 'Двигайтесь с помощью {wasd} или {arrows}.',
        speak: 'Произносите названия заклинаний, чтобы атаковать врагов.',
        spells: 'Доступные заклинания: {fire}, {frost}, {spark}.',
        survive: 'Выживайте в волнах врагов, повышайте уровень и усиливайте магию.',
        level: 'Уровень',
        health: 'Здоровье',
        time: 'Время',
        kills: 'Убийства',
        ready: 'Готов...',
        listening: 'Слушаю...',
        cast: 'КАСТ:',
        levelUp: 'НОВЫЙ УРОВЕНЬ!',
        upgradeSubtitle: 'Выберите улучшение, чтобы усилить магию',
        pause: 'ПАУЗА',
        resume: 'ПРОДОЛЖИТЬ',
        resetVoice: 'СБРОСИТЬ ГОЛОС',
        voiceReset: 'Распознавание голоса сброшено.',
        restart: 'ЗАНОВО',
        spellNames: { fire: 'ОГОНЬ', frost: 'МОРОЗ', spark: 'ИСКРА' },
        categories: { fire: 'УЛУЧШЕНИЕ ОГНЯ', frost: 'УЛУЧШЕНИЕ МОРОЗА', spark: 'УЛУЧШЕНИЕ ИСКРЫ', passive: 'ПАССИВНОЕ УЛУЧШЕНИЕ', boon: 'ПОВТОРНЫЙ БОНУС' },
        levelBadge: level => `УРОВЕНЬ ${level}`,
        maxPowerup: 'МАКС. УСИЛЕНИЕ',
        repeatable: 'ПОВТОРЯЕМЫЙ БОНУС',
        godModeOn: 'РЕЖИМ БОГА: ВКЛ.',
        godModeOff: 'РЕЖИМ БОГА: ВЫКЛ.',
        maxLevel: 'МАКС.',
        upgrades: {
            fire2: ['Разожжённый снаряд', '+25% к урону и повышенная скорость огненных шаров.'],
            fire3: ['Двойной выстрел', 'Выпускает 2 огненных шара под углом; каждый пронзает до 3 целей.'],
            fire4: ['Адское ядро', '+25% к урону и увеличенный размер огненных шаров.'],
            fire5: ['Тройное адское пламя', 'МАКС. УСИЛЕНИЕ: залп из 3 крупных огненных шаров с повышенным уроном и пробиванием до 5 целей.'],
            frost2: ['Ледяной размах', 'Увеличивает радиус Морозной новы и продлевает замедление до 3,2 сек.'],
            frost3: ['Хрупкий холод', 'Замедленные враги получают на 25% больше урона от последующих атак.'],
            frost4: ['Абсолютный ноль', 'Увеличивает радиус новы и замедляет врагов до 25% скорости.'],
            frost5: ['Нова глубокой заморозки', 'МАКС. УСИЛЕНИЕ: расширенная нова, полная заморозка на 0,55 сек., сильное замедление и отбрасывание.'],
            spark2: ['Разветвлённая молния', 'Поражает 3 врагов и наносит на 25% больше урона.'],
            spark3: ['Цепная дуга', 'Молния перескакивает на ближайшего врага и наносит половину урона.'],
            spark4: ['Грозовой фронт', 'Поражает 4 врагов и наносит на 25% больше урона.'],
            spark5: ['Призыв бури', 'МАКС. УСИЛЕНИЕ: поражает до 5 врагов цепными дугами и оглушает их на 2 сек.'],
            swiftBoots: level => ['Сапоги стремительности', `Скорость передвижения увеличивается на 12% за уровень (сейчас +${level * 12}%).`],
            vitality: () => ['Живучесть', 'Увеличивает максимальное здоровье на 20 и сразу восстанавливает 20 здоровья.'],
            arcaneFocus: level => ['Чародейская концентрация', `Урон и радиус заклинаний увеличиваются на 8% за уровень (сейчас +${level * 8}%).`],
            mendingSurge: ['Целительный импульс', 'Восстанавливает 30 здоровья.'],
            arcaneSurge: ['Чародейский импульс', 'Навсегда увеличивает урон всех заклинаний на 10%.'],
            vitalSurge: ['Прилив сил', 'Увеличивает максимальное здоровье на 15 и сразу восстанавливает 15 здоровья.']
        },
        gameOver: (kills, level) => `Игра окончена! Убийств: ${kills}, уровень: ${level}`
    }
};

let speechRecognition = null;
let voiceRecognitionActive = false;
let recognitionStarting = false;
let voiceRestartTimer = null;
let micBlocked = false;

const SPELL_UPGRADE_DETAILS = {
    fire: {
        2: { title: 'Kindled Shot', description: '+25% damage and faster fireballs.' },
        3: { title: 'Twin Shot', description: 'Fire 2 angled fireballs; each pierces up to 3 targets.' },
        4: { title: 'Infernal Core', description: '+25% damage and larger fireballs.' },
        5: { title: 'Triple Hellfire', description: 'MAX POWERUP: 3-way spread, larger fireballs, higher damage, and 5-target piercing.' }
    },
    frost: {
        2: { title: 'Glacial Reach', description: 'Wider Frost Nova and a longer 3.2s slow.' },
        3: { title: 'Brittle Chill', description: 'Slowed enemies take 25% bonus damage from subsequent hits.' },
        4: { title: 'Absolute Zero', description: 'Wider nova and a heavier slow that reduces speed to 25%.' },
        5: { title: 'Deep Freeze Nova', description: 'MAX POWERUP: expanded nova, 0.55s full freeze, heavy slow, and knockback.' }
    },
    spark: {
        2: { title: 'Forked Lightning', description: 'Strike 3 enemies and deal 25% more damage.' },
        3: { title: 'Chain Arc', description: 'Lightning arcs to a nearby additional enemy for half damage.' },
        4: { title: 'Storm Front', description: 'Strike 4 enemies and deal 25% more damage.' },
        5: { title: 'Stormcall', description: 'MAX POWERUP: strike up to 5 enemies, chain arcs, and Shock targets for 2s.' }
    }
};

const PASSIVE_UPGRADE_DETAILS = {
    swiftBoots: {
        title: 'Swift Boots',
        description: level => `Increase movement speed by 12% per level (now +${level * 12}%).`
    },
    vitality: {
        title: 'Vitality',
        description: () => 'Gain 20 max HP and heal 20 HP immediately.'
    },
    arcaneFocus: {
        title: 'Arcane Focus',
        description: level => `Increase spell damage and range by 8% per level (now +${level * 8}%).`
    }
};

const REPEATABLE_BOONS = [
    { key: 'mendingSurge', title: 'Mending Surge', description: 'Restore 30 HP.' },
    { key: 'arcaneSurge', title: 'Arcane Surge', description: 'Permanently increase all spell damage by 10%.' },
    { key: 'vitalSurge', title: 'Vital Surge', description: 'Gain 15 max HP and heal 15 HP immediately.' }
];

const ENEMY_TYPES = {
    basic: {
        weight: level => Math.max(0.35, 1 - (level - 1) * 0.08),
        healthMultiplier: 1,
        speedMultiplier: 1
    },
    charger: {
        weight: level => Math.min(0.45, Math.max(0, level - 1) * 0.08),
        healthMultiplier: 1.25,
        speedMultiplier: 1.45
    },
    warlock: {
        weight: level => Math.min(0.35, Math.max(0, level - 2) * 0.06),
        healthMultiplier: 1.1,
        speedMultiplier: 0.85
    }
};

// --- Game State ---
const state = {
    running: false,
    paused: false,
    lang: 'en',
    godMode: false,
    godModeFeedbackUntil: 0,
    level: 1,
    exp: 0,
    expToNext: 150,
    hp: 100,
    maxHp: 100,
    kills: 0,
    startTime: 0,
    lastSpawnTime: 0,
    keys: {},
    mouse: new THREE.Vector2(),
    targetPoint: new THREE.Vector3(),
    activeSpells: {
        'fire': { level: 1 },
        'frost': { level: 1 },
        'spark': { level: 1 }
    },
    passives: {
        swiftBoots: 0,
        vitality: 0,
        arcaneFocus: 0
    },
    bonusSpellDamage: 0,
    lastCastTime: {}
};

// --- Three.js Setup ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050505);
scene.fog = new THREE.FogExp2(0x050505, 0.02);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 15, 15);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ReinhardToneMapping;
document.getElementById('game-container').appendChild(renderer.domElement);
const cursorOverlay = document.getElementById('cursor-overlay');
const aimLine = document.querySelector('#aim-line line');
const cursorEffect = document.getElementById('cursor-effect');
const cursorPosition = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let cursorEffectTimeout;

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.5);
scene.add(hemiLight);

const pointLight = new THREE.PointLight(0x00d2ff, 150, 60);
pointLight.position.set(0, 10, 0);
pointLight.castShadow = true;
scene.add(pointLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(20, 40, 20);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 1024;
dirLight.shadow.mapSize.height = 1024;
scene.add(dirLight);

// Raycaster for mouse aiming
const raycaster = new THREE.Raycaster();

// Arena
const floorGeo = new THREE.PlaneGeometry(100, 100);
const floorMat = new THREE.MeshStandardMaterial({ 
    color: 0x222222, 
    roughness: 0.9,
    metalness: 0.1,
    emissive: 0x111111,
    emissiveIntensity: 0.1
});
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// Player
const playerGeo = new THREE.CylinderGeometry(0.5, 0.5, 1.5, 16);
const playerMat = new THREE.MeshStandardMaterial({ color: 0x00d2ff, emissive: 0x004466 });
const player = new THREE.Mesh(playerGeo, playerMat);
player.position.y = 0.75;
player.castShadow = true;
scene.add(player);

// Entities
const enemies = [];
const particles = [];
const projectiles = []; // Track active projectiles
const enemyProjectiles = [];
const FROST_TINT = new THREE.Color(0x8ff3ff);
const FROST_EMISSIVE = new THREE.Color(0x007f99);

// --- Game Logic ---

function chooseEnemyType() {
    const weightedTypes = Object.entries(ENEMY_TYPES).map(([type, config]) => ({
        type,
        weight: config.weight(state.level)
    }));
    const totalWeight = weightedTypes.reduce((total, entry) => total + entry.weight, 0);
    let roll = Math.random() * totalWeight;

    for (const entry of weightedTypes) {
        roll -= entry.weight;
        if (roll < 0) return entry.type;
    }

    return 'basic';
}

function spawnEnemy(forcedType = null) {
    if (state.paused) return;
    const type = forcedType && ENEMY_TYPES[forcedType] ? forcedType : chooseEnemyType();
    const typeConfig = ENEMY_TYPES[type];
    const angle = Math.random() * Math.PI * 2;
    const distance = 20 + Math.random() * 5;
    const x = THREE.MathUtils.clamp(player.position.x + Math.cos(angle) * distance, -45, 45);
    const z = THREE.MathUtils.clamp(player.position.z + Math.sin(angle) * distance, -45, 45);

    let enemyGeo;
    let enemyMat;
    let height = 0.4;
    if (type === 'charger') {
        enemyGeo = new THREE.OctahedronGeometry(0.65);
        enemyGeo.scale(0.85, 0.7, 1.4);
        enemyMat = new THREE.MeshStandardMaterial({
            color: 0x8b35c9,
            emissive: 0x5d168f,
            emissiveIntensity: 0.9,
            roughness: 0.55
        });
        height = 0.65;
    } else if (type === 'warlock') {
        enemyGeo = new THREE.ConeGeometry(0.45, 1.8, 7);
        enemyMat = new THREE.MeshStandardMaterial({
            color: 0x9b48bc,
            emissive: 0x570b76,
            emissiveIntensity: 1,
            roughness: 0.45
        });
        height = 1;
    } else {
        enemyGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
        enemyMat = new THREE.MeshStandardMaterial({
            color: 0xff3333,
            emissive: 0x330000,
            emissiveIntensity: 0.5
        });
    }
    const enemy = new THREE.Mesh(enemyGeo, enemyMat);
    enemy.position.set(x, height, z);
    enemy.castShadow = true;
    const baseSpeed = (CONFIG.ENEMY_BASE_SPEED + Math.random() * 0.02 + (state.level * 0.005)) *
        typeConfig.speedMultiplier;
    const now = Date.now();
    enemy.userData = {
        type,
        hp: Math.round((30 + state.level * 10) * typeConfig.healthMultiplier),
        speed: baseSpeed,
        baseSpeed: baseSpeed,
        baseColor: enemyMat.color.clone(),
        baseEmissive: enemyMat.emissive.clone(),
        baseEmissiveIntensity: enemyMat.emissiveIntensity,
        frostSlowUntil: 0,
        frostFreezeUntil: 0,
        frostSlowMultiplier: 0.35,
        frostBrittleUntil: 0,
        shockedUntil: 0,
        frostRestoreStart: 0,
        frostKnockback: null,
        telegraphLine: null,
        chargerState: 'approach',
        chargerStateSince: now,
        chargerDirection: new THREE.Vector3(),
        nextAttackAt: now + 1400 + Math.random() * 900,
        floatPhase: Math.random() * Math.PI * 2
    };

    if (type === 'charger') {
        enemy.rotation.y = Math.atan2(player.position.x - x, player.position.z - z);
    }
    scene.add(enemy);
    enemies.push(enemy);
}

function moveEnemy(enemy, directionX, directionZ, speed) {
    const length = Math.hypot(directionX, directionZ);
    if (length <= 0.001) return;
    enemy.position.x += (directionX / length) * speed;
    enemy.position.z += (directionZ / length) * speed;
}

function removeTelegraphLine(enemy) {
    const line = enemy.userData.telegraphLine;
    if (!line) return;
    scene.remove(line);
    line.geometry.dispose();
    line.material.dispose();
    enemy.userData.telegraphLine = null;
}

function removeEnemyProjectileAt(index) {
    const projectile = enemyProjectiles[index];
    scene.remove(projectile.mesh);
    projectile.mesh.geometry.dispose();
    projectile.mesh.material.dispose();
    enemyProjectiles.splice(index, 1);
}

function removeEnemy(enemy) {
    removeTelegraphLine(enemy);
    scene.remove(enemy);
    enemy.geometry.dispose();
    enemy.material.dispose();

    const enemyIndex = enemies.indexOf(enemy);
    if (enemyIndex !== -1) enemies.splice(enemyIndex, 1);

    for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
        if (enemyProjectiles[i].owner === enemy) removeEnemyProjectileAt(i);
    }
}

function cleanupCombatEntities() {
    enemies.slice().forEach(removeEnemy);

    for (let i = projectiles.length - 1; i >= 0; i--) {
        const projectile = projectiles[i];
        scene.remove(projectile.mesh);
        projectile.mesh.geometry.dispose();
        projectile.mesh.material.dispose();
        projectiles.splice(i, 1);
    }

    for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
        removeEnemyProjectileAt(i);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        scene.remove(particle.mesh);
        particle.mesh.geometry.dispose();
        particle.mesh.material.dispose();
        if (particle.light) scene.remove(particle.light);
        particles.splice(i, 1);
    }
}

function clearEnemies() {
    enemies.slice().forEach(removeEnemy);
    for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
        removeEnemyProjectileAt(i);
    }
}

function updateCharger(enemy, now) {
    const enemyState = enemy.userData;
    const dx = player.position.x - enemy.position.x;
    const dz = player.position.z - enemy.position.z;
    const distance = Math.hypot(dx, dz);

    if (enemyState.chargerState === 'approach') {
        if (distance <= 10) {
            enemyState.chargerState = 'windup';
            enemyState.chargerStateSince = now;
            enemyState.chargerDirection.set(dx, 0, dz).normalize();
            enemy.rotation.y = Math.atan2(dx, dz);

            const start = new THREE.Vector3(enemy.position.x, 0.08, enemy.position.z);
            const target = new THREE.Vector3(player.position.x, 0.08, player.position.z);
            const geometry = new THREE.BufferGeometry().setFromPoints([start, target]);
            const material = new THREE.LineBasicMaterial({
                color: 0xff70ff,
                transparent: true,
                opacity: 0.9
            });
            enemyState.telegraphLine = new THREE.Line(geometry, material);
            scene.add(enemyState.telegraphLine);
        } else {
            moveEnemy(enemy, dx, dz, enemyState.speed);
            enemy.rotation.y = Math.atan2(dx, dz);
        }
        return;
    }

    if (enemyState.chargerState === 'windup') {
        const pulse = (Math.sin((now - enemyState.chargerStateSince) * 0.025) + 1) * 0.7;
        enemy.material.emissive.copy(enemyState.baseEmissive);
        enemy.material.emissiveIntensity = 1.5 + pulse;

        if (now - enemyState.chargerStateSince >= 700) {
            removeTelegraphLine(enemy);
            enemyState.chargerState = 'dash';
            enemyState.chargerStateSince = now;
        }
        return;
    }

    if (enemyState.chargerState === 'dash') {
        const dashSpeed = 0.38;
        enemy.position.x = THREE.MathUtils.clamp(
            enemy.position.x + enemyState.chargerDirection.x * dashSpeed,
            -45,
            45
        );
        enemy.position.z = THREE.MathUtils.clamp(
            enemy.position.z + enemyState.chargerDirection.z * dashSpeed,
            -45,
            45
        );
        enemy.rotation.y = Math.atan2(
            enemyState.chargerDirection.x,
            enemyState.chargerDirection.z
        );

        if (now - enemyState.chargerStateSince >= 450) {
            enemyState.chargerState = 'recover';
            enemyState.chargerStateSince = now;
            enemy.material.emissive.copy(enemyState.baseEmissive);
            enemy.material.emissiveIntensity = enemyState.baseEmissiveIntensity;
        }
        return;
    }

    if (now - enemyState.chargerStateSince >= 600) {
        enemyState.chargerState = 'approach';
        enemyState.chargerStateSince = now;
    }
}

function fireWarlockOrb(enemy) {
    const geometry = new THREE.SphereGeometry(0.32, 16, 16);
    const material = new THREE.MeshStandardMaterial({
        color: 0x26083d,
        emissive: 0xb000ff,
        emissiveIntensity: 2,
        roughness: 0.35
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(enemy.position);
    mesh.position.y += 0.1;
    const light = new THREE.PointLight(0xb000ff, 8, 4);
    mesh.add(light);
    scene.add(mesh);

    const direction = new THREE.Vector3(
        player.position.x - mesh.position.x,
        player.position.y - mesh.position.y,
        player.position.z - mesh.position.z
    ).normalize();
    enemyProjectiles.push({
        mesh,
        owner: enemy,
        direction,
        speed: 0.12,
        damage: 10,
        traveled: 0,
        maxRange: 65
    });
}

function updateWarlock(enemy, now) {
    const dx = player.position.x - enemy.position.x;
    const dz = player.position.z - enemy.position.z;
    const distance = Math.hypot(dx, dz);
    const enemyState = enemy.userData;

    if (distance > 14) {
        moveEnemy(enemy, dx, dz, enemyState.speed);
    } else if (distance < 12) {
        moveEnemy(enemy, -dx, -dz, enemyState.speed * 0.55);
    }

    enemy.position.y = 1 + Math.sin(now * 0.004 + enemyState.floatPhase) * 0.12;
    if (now >= enemyState.nextAttackAt) {
        fireWarlockOrb(enemy);
        enemyState.nextAttackAt = now + 2400;
    }
}

function updateEnemyProjectiles() {
    for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
        const projectile = enemyProjectiles[i];
        const movement = projectile.direction.clone().multiplyScalar(projectile.speed);
        projectile.mesh.position.add(movement);
        projectile.traveled += projectile.speed;

        if (projectile.mesh.position.distanceTo(player.position) < 0.9) {
            if (!state.godMode) {
                state.hp = Math.max(0, state.hp - projectile.damage);
                updateUI();
            }
            removeEnemyProjectileAt(i);
            if (!state.godMode && state.hp <= 0) {
                gameOver();
                return;
            }
            continue;
        }

        const position = projectile.mesh.position;
        if (
            projectile.traveled >= projectile.maxRange ||
            Math.abs(position.x) > 50 ||
            Math.abs(position.z) > 50 ||
            position.y < 0 ||
            position.y > 20
        ) {
            removeEnemyProjectileAt(i);
        }
    }
}

function handleInput() {
    if (state.keys['KeyW'] || state.keys['ArrowUp']) player.position.z -= CONFIG.PLAYER_SPEED;
    if (state.keys['KeyS'] || state.keys['ArrowDown']) player.position.z += CONFIG.PLAYER_SPEED;
    if (state.keys['KeyA'] || state.keys['ArrowLeft']) player.position.x -= CONFIG.PLAYER_SPEED;
    if (state.keys['KeyD'] || state.keys['ArrowRight']) player.position.x += CONFIG.PLAYER_SPEED;

    // Hotkeys for testing spells
    if (state.keys['Digit1']) castSpell('fire');
    if (state.keys['Digit2']) castSpell('frost');
    if (state.keys['Digit3']) castSpell('spark');

    player.position.x = THREE.MathUtils.clamp(player.position.x, -45, 45);
    player.position.z = THREE.MathUtils.clamp(player.position.z, -45, 45);

    camera.position.x = player.position.x;
    camera.position.z = player.position.z + 15;
    camera.position.y = 15;
    camera.lookAt(player.position);
    
    pointLight.position.x = player.position.x;
    pointLight.position.z = player.position.z;
    pointLight.position.y = 10;
}

function getSpellStats(spellName) {
    const level = state.activeSpells[spellName].level;
    const damageMultipliers = {
        fire: [1, 1.25, 1.25, 1.5625, 2],
        frost: [1, 1, 1, 1, 1],
        spark: [1, 1.25, 1.25, 1.5625, 2]
    };
    const rangeMultipliers = {
        fire: [1, 1, 1, 1, 1],
        frost: [1, 1.2, 1.2, 1.35, 1.5],
        spark: [1, 1, 1, 1, 1]
    };
    const arcaneFocusBonus = state.passives.arcaneFocus * 0.08;

    return {
        damage: CONFIG.VOICE_COMMANDS[spellName].damage *
            damageMultipliers[spellName][level - 1] *
            (1 + arcaneFocusBonus + state.bonusSpellDamage),
        range: CONFIG.VOICE_COMMANDS[spellName].range *
            rangeMultipliers[spellName][level - 1] *
            (1 + arcaneFocusBonus)
    };
}

function addLightningEffect(startPosition, endPosition, color, now) {
    const lineStart = startPosition.clone();
    const lineEnd = endPosition.clone();
    lineStart.y = 1;
    lineEnd.y = 0.5;
    const geometry = new THREE.BufferGeometry().setFromPoints([lineStart, lineEnd]);
    const material = new THREE.LineBasicMaterial({ color });
    const strike = new THREE.Line(geometry, material);
    scene.add(strike);

    const light = new THREE.PointLight(color, 20, 5);
    light.position.copy(endPosition);
    scene.add(light);
    particles.push({ mesh: strike, light, startTime: now, duration: 200, type: 'lightning' });
}

function castSpell(spellName) {
    const now = Date.now();
    const name = spellName.toLowerCase();
    const spellConfig = CONFIG.VOICE_COMMANDS[name];
    const spellState = state.activeSpells[name];

    if (!spellConfig || !spellState) return;
    if (state.lastCastTime[name] && now - state.lastCastTime[name] < spellConfig.cooldown) return;

    state.lastCastTime[name] = now;
    triggerCursorEffect(spellConfig.color);

    const { damage, range } = getSpellStats(name);
    if (spellConfig.type === 'projectile') {
        const targetDir = new THREE.Vector3().subVectors(state.targetPoint, player.position);
        targetDir.y = 0;
        targetDir.normalize();
        if (targetDir.lengthSq() < 0.01) targetDir.set(0, 0, -1);

        const level = spellState.level;
        const angles = level >= 5 ? [-0.18, 0, 0.18] : level >= 3 ? [-0.1, 0.1] : [0];
        const size = level >= 5 ? 1.2 : level >= 4 ? 1.05 : 0.8;
        const speed = level >= 2 ? 0.55 : 0.4;
        const maxHits = level >= 5 ? 5 : level >= 3 ? 3 : 1;

        angles.forEach(angle => {
            const direction = targetDir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), angle);
            const mesh = new THREE.Mesh(
                new THREE.SphereGeometry(size, 16, 16),
                new THREE.MeshBasicMaterial({ color: spellConfig.color })
            );
            mesh.position.copy(player.position);
            mesh.position.y = 0.75;
            mesh.add(new THREE.PointLight(spellConfig.color, 20, 10));
            scene.add(mesh);

            projectiles.push({
                mesh,
                dir: direction,
                speed,
                damage,
                traveled: 0,
                range,
                maxHits,
                hitEnemies: new Set()
            });
        });
    } else if (spellConfig.type === 'nova') {
        const level = spellState.level;
        const slowDuration = level >= 5 ? 4000 : level >= 4 ? 3500 : level >= 2 ? 3200 : 2800;
        const slowMultiplier = level >= 4 ? 0.25 : 0.35;
        const freezeDuration = level >= 5 ? 550 : 0;
        const nova = new THREE.Mesh(
            new THREE.RingGeometry(0.85, 1, 48),
            new THREE.MeshBasicMaterial({
                color: spellConfig.color,
                transparent: true,
                opacity: 0.85,
                side: THREE.DoubleSide
            })
        );
        nova.rotation.x = -Math.PI / 2;
        nova.position.copy(player.position);
        nova.position.y = 0.05;
        scene.add(nova);

        const light = new THREE.PointLight(spellConfig.color, 35, range * 1.5);
        light.position.copy(nova.position);
        scene.add(light);
        particles.push({ mesh: nova, light, startTime: now, duration: 300, type: 'frost-nova', range });

        enemies.slice().forEach(enemy => {
            const dx = enemy.position.x - player.position.x;
            const dz = enemy.position.z - player.position.z;
            const distance = Math.hypot(dx, dz);
            if (distance > range) return;

            const angle = distance > 0.001 ? Math.atan2(dz, dx) : Math.random() * Math.PI * 2;
            const directionX = Math.cos(angle);
            const directionZ = Math.sin(angle);
            const targetPosition = enemy.position.clone();
            targetPosition.x = THREE.MathUtils.clamp(enemy.position.x + directionX * 4.5, -45, 45);
            targetPosition.z = THREE.MathUtils.clamp(enemy.position.z + directionZ * 4.5, -45, 45);

            if (
                enemy.userData.type === 'charger' &&
                (enemy.userData.chargerState === 'windup' || enemy.userData.chargerState === 'dash')
            ) {
                removeTelegraphLine(enemy);
                enemy.userData.chargerState = 'recover';
                enemy.userData.chargerStateSince = now;
            }

            enemy.userData.frostKnockback = {
                start: enemy.position.clone(),
                target: targetPosition,
                progress: 0
            };
            enemy.userData.frostSlowUntil = now + slowDuration;
            enemy.userData.frostFreezeUntil = now + freezeDuration;
            enemy.userData.frostSlowMultiplier = slowMultiplier;
            enemy.userData.frostRestoreStart = 0;
            enemy.userData.speed = freezeDuration ? 0 : enemy.userData.baseSpeed * slowMultiplier;
            enemy.material.color.copy(FROST_TINT);
            enemy.material.emissive.copy(FROST_EMISSIVE);
            enemy.material.emissiveIntensity = 0.8;

            dealDamage(enemy, damage, spellConfig.color);
            if (enemy.userData.frostSlowUntil > now && level >= 3) {
                enemy.userData.frostBrittleUntil = enemy.userData.frostSlowUntil;
            }
        });
    } else if (spellConfig.type === 'strike') {
        const level = spellState.level;
        const maxTargets = level >= 5 ? 5 : level >= 4 ? 4 : level >= 2 ? 3 : 2;
        const eligibleEnemies = enemies.filter(enemy => {
            const dx = enemy.position.x - player.position.x;
            const dz = enemy.position.z - player.position.z;
            return Math.hypot(dx, dz) <= range;
        });
        const targets = eligibleEnemies.sort(() => 0.5 - Math.random()).slice(0, maxTargets);
        const hitTargets = new Set(targets);

        targets.forEach(target => {
            addLightningEffect(player.position, target.position, spellConfig.color, now);
            dealDamage(target, damage, spellConfig.color);
            if (level >= 5) target.userData.shockedUntil = now + 2000;

            if (level >= 3) {
                const chainedTarget = enemies
                    .filter(enemy => !hitTargets.has(enemy) && enemy.position.distanceTo(target.position) <= 8)
                    .sort((a, b) => a.position.distanceTo(target.position) - b.position.distanceTo(target.position))[0];
                if (chainedTarget) {
                    hitTargets.add(chainedTarget);
                    addLightningEffect(target.position, chainedTarget.position, spellConfig.color, now);
                    dealDamage(chainedTarget, damage * 0.5, spellConfig.color);
                    if (level >= 5) chainedTarget.userData.shockedUntil = now + 2000;
                }
            }
        });
    }
}

function triggerCursorEffect(color) {
    cursorOverlay.style.setProperty('--cursor-color', `#${color.toString(16).padStart(6, '0')}`);
    cursorEffect.classList.remove('active');
    void cursorEffect.offsetWidth;
    cursorEffect.classList.add('active');

    clearTimeout(cursorEffectTimeout);
    cursorEffectTimeout = setTimeout(() => {
        cursorOverlay.style.setProperty('--cursor-color', '#fff');
    }, 750);
}

function dealDamage(enemy, amount, color) {
    const now = Date.now();
    let damageMultiplier = 1;
    if (enemy.userData.frostBrittleUntil > now) damageMultiplier *= 1.25;
    if (enemy.userData.shockedUntil > now) damageMultiplier *= 1.25;
    enemy.userData.hp -= amount * damageMultiplier;
    enemy.material.emissive.setHex(color);
    enemy.material.emissiveIntensity = 2.0;
    setTimeout(() => {
        if (enemy.parent) {
            if (enemy.userData.chargerState === 'windup') {
                enemy.material.emissive.copy(enemy.userData.baseEmissive);
                enemy.material.emissiveIntensity = 2.2;
            } else if (enemy.userData.frostSlowUntil > Date.now()) {
                enemy.material.emissive.setHex(0x007f99);
                enemy.material.emissiveIntensity = 0.8;
            } else {
                enemy.material.emissive.copy(enemy.userData.baseEmissive);
                enemy.material.emissiveIntensity = enemy.userData.baseEmissiveIntensity;
            }
        }
    }, 100);

    if (enemy.userData.hp <= 0) {
        const idx = enemies.indexOf(enemy);
        if (idx > -1) {
            removeEnemy(enemy);
            state.kills++;
            state.exp += 25;
            updateUI();
            checkLevelUp();
        }
    }
}

function removePlayerProjectileAt(index) {
    const projectile = projectiles[index];
    scene.remove(projectile.mesh);
    projectile.mesh.geometry.dispose();
    projectile.mesh.material.dispose();
    projectiles.splice(index, 1);
}

function updateProjectiles() {
    for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        const move = p.dir.clone().multiplyScalar(p.speed);
        p.mesh.position.add(move);
        p.traveled += p.speed;

        let projectileRemoved = false;
        for (const enemy of enemies.slice()) {
            if (!p.hitEnemies.has(enemy) && p.mesh.position.distanceTo(enemy.position) < 1.2) {
                dealDamage(enemy, p.damage, 0xff4500);
                p.hitEnemies.add(enemy);
                if (p.hitEnemies.size >= p.maxHits) {
                    removePlayerProjectileAt(i);
                    projectileRemoved = true;
                    break;
                }
            }
        }

        if (projectileRemoved) continue;
        if (p.traveled > p.range) removePlayerProjectileAt(i);
    }
}

function updateParticles() {
    const now = Date.now();
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const elapsed = now - p.startTime;
        const progress = elapsed / p.duration;

        if (progress >= 1) {
            scene.remove(p.mesh);
            p.mesh.geometry.dispose();
            p.mesh.material.dispose();
            if (p.light) scene.remove(p.light);
            particles.splice(i, 1);
        } else {
            if (p.type === 'frost-nova') {
                p.mesh.scale.setScalar(progress * p.range);
                p.mesh.material.opacity = (1 - progress) * 0.85;
                if (p.light) {
                    p.light.intensity = (1 - progress) * 35;
                }
            } else if (p.type === 'lightning') {
                p.mesh.material.opacity = 1 - progress;
            }
        }
    }
}

function updateEnemies() {
    const now = Date.now();
    enemies.forEach((enemy, index) => {
        const enemyState = enemy.userData;
        if (enemyState.frostSlowUntil && now >= enemyState.frostSlowUntil) {
            if (!enemyState.frostRestoreStart) enemyState.frostRestoreStart = now;
            const restoreProgress = Math.min((now - enemyState.frostRestoreStart) / 350, 1);
            const slowMultiplier = enemyState.frostSlowMultiplier || 0.35;
            enemyState.speed = THREE.MathUtils.lerp(
                enemyState.baseSpeed * slowMultiplier,
                enemyState.baseSpeed,
                restoreProgress
            );
            enemy.material.color.copy(FROST_TINT).lerp(
                enemyState.baseColor,
                restoreProgress
            );
            enemy.material.emissive.copy(FROST_EMISSIVE).lerp(
                enemyState.baseEmissive,
                restoreProgress
            );
            enemy.material.emissiveIntensity = THREE.MathUtils.lerp(
                0.8,
                enemyState.baseEmissiveIntensity,
                restoreProgress
            );

            if (restoreProgress >= 1) {
                enemyState.frostSlowUntil = 0;
                enemyState.frostFreezeUntil = 0;
                enemyState.frostSlowMultiplier = 0.35;
                enemyState.frostRestoreStart = 0;
            }
        } else if (enemyState.frostSlowUntil > now) {
            enemyState.speed = enemyState.frostFreezeUntil > now
                ? 0
                : enemyState.baseSpeed * enemyState.frostSlowMultiplier;
        }

        if (enemyState.frostKnockback) {
            const knockback = enemyState.frostKnockback;
            knockback.progress = Math.min(knockback.progress + 1 / 18, 1);
            const easedProgress = 1 - Math.pow(1 - knockback.progress, 3);
            enemy.position.lerpVectors(knockback.start, knockback.target, easedProgress);
            if (knockback.progress >= 1) enemyState.frostKnockback = null;
        } else if (enemyState.frostFreezeUntil > now) {
            if (enemyState.type === 'warlock') {
                enemy.position.y = 1;
            }
        } else if (enemyState.type === 'charger') {
            updateCharger(enemy, now);
        } else if (enemyState.type === 'warlock') {
            updateWarlock(enemy, now);
        } else {
            moveEnemy(
                enemy,
                player.position.x - enemy.position.x,
                player.position.z - enemy.position.z,
                enemyState.speed
            );
        }
        
        if (
            !state.godMode &&
            !enemyState.frostKnockback &&
            player.position.distanceTo(enemy.position) < 1
        ) {
            state.hp -= 0.5;
            updateUI();
            if (state.hp <= 0) gameOver();
        }
    });
}

function getLocalizedUpgrade(choice) {
    const text = UI_TEXT[state.lang];
    const upgrade = text.upgrades[choice.translationKey];
    const [title, description] = typeof upgrade === 'function'
        ? upgrade(choice.nextLevel)
        : upgrade;
    const badge = choice.badgeType === 'max'
        ? text.maxPowerup
        : choice.badgeType === 'repeatable'
            ? text.repeatable
            : text.levelBadge(choice.nextLevel);

    return {
        category: text.categories[choice.categoryKey],
        title,
        description,
        badge
    };
}

function applyLanguage() {
    const text = UI_TEXT[state.lang];
    const setText = (id, value) => {
        document.getElementById(id).textContent = value;
    };
    const instructionText = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

    document.documentElement.lang = state.lang;
    setRecognitionLanguage();
    setText('menu-title', text.menuTitle);
    setText('btn-start', text.start);
    setText('btn-lang', text.languageButton);
    setText('instruction-speak', text.speak);
    setText('instruction-survive', text.survive);
    document.getElementById('instruction-move').innerHTML = instructionText(text.move, {
        wasd: '<span class="highlight">WASD</span>',
        arrows: `<span class="highlight">${state.lang === 'ru' ? 'клавиши со стрелками' : 'Arrow Keys'}</span>`
    });
    document.getElementById('instruction-spells').innerHTML = instructionText(text.spells, {
        fire: `<span class="highlight">"${state.lang === 'ru' ? 'Огонь' : 'Fire'}"</span>`,
        frost: `<span class="highlight">"${state.lang === 'ru' ? 'Мороз' : 'Frost'}"</span>`,
        spark: `<span class="highlight">"${state.lang === 'ru' ? 'Искра' : 'Spark'}"</span>`
    });
    setText('level-label', text.level);
    setText('health-label', text.health);
    setText('time-label', text.time);
    setText('kills-label', text.kills);
    setText('upgrade-title', text.levelUp);
    setText('upgrade-subtitle', text.upgradeSubtitle);
    setText('pause-title', text.pause);
    setText('btn-resume', text.resume);
    setText('btn-reset-voice', text.resetVoice);
    setText('btn-restart', text.restart);

    if (!state.godMode) {
        document.getElementById('transcript').textContent =
            state.running && voiceRecognitionActive ? text.listening : text.ready;
    }

    document.querySelectorAll('.upgrade-card').forEach(card => {
        if (card.upgradeChoice) renderUpgradeCard(card, card.upgradeChoice);
    });
    if (state.running) updateUI();
}

function renderUpgradeCard(card, choice) {
    const localized = getLocalizedUpgrade(choice);
    card.innerHTML = `
        <div class="upgrade-category">${localized.category}</div>
        <h3>${localized.title}</h3>
        <p class="upgrade-description">${localized.description}</p>
        <span class="upgrade-badge${choice.badgeType === 'max' ? ' max-powerup' : ''}">${localized.badge}</span>
    `;
}

function updateUI() {
    const text = UI_TEXT[state.lang];
    document.getElementById('hp-bar').style.width = `${(state.hp / state.maxHp) * 100}%`;
    document.getElementById('exp-bar').style.width = `${(state.exp / state.expToNext) * 100}%`;
    document.getElementById('level-val').textContent = state.level;
    document.getElementById('kill-val').textContent = state.kills;
    
    const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
    const mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const secs = (elapsed % 60).toString().padStart(2, '0');
    document.getElementById('time-val').textContent = `${mins}:${secs}`;

    const spellList = document.getElementById('spells-list');
    spellList.innerHTML = '';
    Object.keys(state.activeSpells).forEach(spellName => {
        const s = state.activeSpells[spellName];
        const icon = document.createElement('div');
        icon.className = 'spell-icon';
        const now = Date.now();
        const cooldown = CONFIG.VOICE_COMMANDS[spellName].cooldown;
        const lastCast = state.lastCastTime[spellName] || 0;
        const isReady = now - lastCast >= cooldown;
        if (isReady) icon.classList.add('active');

        const cdPercent = Math.min(100, (now - lastCast) / cooldown * 100);
        const levelText = s.level >= MAX_SPELL_LEVEL
            ? text.maxLevel
            : `${state.lang === 'ru' ? 'УР.' : 'Lv.'}${s.level}`;
        if (s.level >= MAX_SPELL_LEVEL) icon.classList.add('max-level');
        
        icon.innerHTML = `
            <div class="spell-cooldown" style="height: ${100 - cdPercent}%"></div>
            <div class="spell-name" style="position: relative; z-index: 1">${text.spellNames[spellName]}</div>
            <div class="spell-lvl${s.level >= MAX_SPELL_LEVEL ? ' max' : ''}" style="position: relative; z-index: 1">${levelText}</div>
        `;
        spellList.appendChild(icon);
    });
}

function updateMouseTarget() {
    raycaster.setFromCamera(state.mouse, camera);
    const intersects = raycaster.intersectObject(floor);
    if (intersects.length > 0) {
        state.targetPoint.copy(intersects[0].point);
    }

    const playerScreenPosition = player.position.clone();
    playerScreenPosition.y = 1;
    playerScreenPosition.project(camera);
    aimLine.setAttribute('x1', ((playerScreenPosition.x + 1) * window.innerWidth) / 2);
    aimLine.setAttribute('y1', ((1 - playerScreenPosition.y) * window.innerHeight) / 2);
    aimLine.setAttribute('x2', cursorPosition.x);
    aimLine.setAttribute('y2', cursorPosition.y);
}

function checkLevelUp() {
    if (!state.paused && state.exp >= state.expToNext) {
        state.level++;
        state.exp -= state.expToNext;
        state.expToNext = Math.floor(state.expToNext * 1.35 + 40);
        showUpgradeMenu();
    }
}

function getUpgradeChoices() {
    const choices = [];
    Object.entries(state.activeSpells).forEach(([spellName, spellState]) => {
        if (spellState.level >= MAX_SPELL_LEVEL) return;
        const nextLevel = spellState.level + 1;
        if (!SPELL_UPGRADE_DETAILS[spellName][nextLevel]) return;
        choices.push({
            type: 'spell',
            key: spellName,
            nextLevel,
            translationKey: `${spellName}${nextLevel}`,
            categoryKey: spellName,
            badgeType: nextLevel === MAX_SPELL_LEVEL ? 'max' : 'level'
        });
    });

    Object.keys(PASSIVE_UPGRADE_DETAILS).forEach(passiveName => {
        const nextLevel = state.passives[passiveName] + 1;
        if (nextLevel > MAX_PASSIVE_LEVEL) return;
        choices.push({
            type: 'passive',
            key: passiveName,
            nextLevel,
            translationKey: passiveName,
            categoryKey: 'passive',
            badgeType: 'level'
        });
    });

    if (choices.length < 3) {
        const availableBoons = REPEATABLE_BOONS.slice().sort(() => Math.random() - 0.5);
        availableBoons.slice(0, 3 - choices.length).forEach(boon => {
            choices.push({
                type: 'boon',
                key: boon.key,
                translationKey: boon.key,
                categoryKey: 'boon',
                badgeType: 'repeatable'
            });
        });
    }

    return choices.sort(() => Math.random() - 0.5).slice(0, 3);
}

function applyUpgrade(choice) {
    if (choice.type === 'spell') {
        state.activeSpells[choice.key].level = choice.nextLevel;
    } else if (choice.type === 'passive') {
        state.passives[choice.key] = choice.nextLevel;
        if (choice.key === 'swiftBoots') {
            CONFIG.PLAYER_SPEED = CONFIG.BASE_PLAYER_SPEED * (1 + 0.12 * choice.nextLevel);
        } else if (choice.key === 'vitality') {
            state.maxHp += 20;
            state.hp = Math.min(state.maxHp, state.hp + 20);
        }
    } else if (choice.key === 'mendingSurge') {
        state.hp = Math.min(state.maxHp, state.hp + 30);
    } else if (choice.key === 'arcaneSurge') {
        state.bonusSpellDamage += 0.1;
    } else if (choice.key === 'vitalSurge') {
        state.maxHp += 15;
        state.hp = Math.min(state.maxHp, state.hp + 15);
    }
}

function showUpgradeMenu() {
    state.paused = true;
    updateCursorMode();
    const menu = document.getElementById('upgrade-screen');
    const optionsContainer = document.getElementById('upgrade-options');
    optionsContainer.innerHTML = '';
    menu.style.display = 'flex';

    getUpgradeChoices().forEach(choice => {
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        card.upgradeChoice = choice;
        renderUpgradeCard(card, choice);
        card.onclick = () => {
            applyUpgrade(choice);
            menu.style.display = 'none';
            state.paused = false;
            updateCursorMode();
            updateUI();
            checkLevelUp();
        };
        optionsContainer.appendChild(card);
    });
}

function gameOver() {
    state.running = false;
    stopVoiceRecognition();
    updateCursorMode();
    cleanupCombatEntities();
    alert(UI_TEXT[state.lang].gameOver(state.kills, state.level));
    location.reload();
}

// --- Voice Recognition ---
function clearVoiceRestartTimer() {
    if (voiceRestartTimer !== null) {
        clearTimeout(voiceRestartTimer);
        voiceRestartTimer = null;
    }
}

function safeStartRecognition() {
    if (!speechRecognition || !state.running || state.paused || micBlocked ||
        recognitionStarting || voiceRecognitionActive || voiceRestartTimer !== null) {
        return;
    }

    voiceRestartTimer = setTimeout(() => {
        voiceRestartTimer = null;
        if (!speechRecognition || !state.running || state.paused || micBlocked ||
            recognitionStarting || voiceRecognitionActive) {
            return;
        }

        recognitionStarting = true;
        try {
            speechRecognition.start();
        } catch (error) {
            recognitionStarting = false;
            voiceRecognitionActive = false;
            document.getElementById('voice-indicator').classList.remove('active');
            if (error.name === 'NotAllowedError' || error.name === 'SecurityError') {
                micBlocked = true;
                document.getElementById('transcript').textContent = UI_TEXT[state.lang].ready;
            } else {
                console.error('Unable to start speech recognition:', error);
            }
        }
    }, 500);
}

function stopVoiceRecognition() {
    clearVoiceRestartTimer();
    if (speechRecognition && (voiceRecognitionActive || recognitionStarting)) {
        try {
            speechRecognition.stop();
        } catch (error) {
            console.error('Unable to stop speech recognition:', error);
        }
    }
    document.getElementById('voice-indicator').classList.remove('active');
}

function setRecognitionLanguage() {
    if (!speechRecognition) return;

    speechRecognition.lang = state.lang === 'ru' ? 'ru-RU' : 'en-US';
    clearVoiceRestartTimer();
    if (!state.running || state.paused || micBlocked) return;

    if (voiceRecognitionActive) {
        try {
            speechRecognition.stop();
        } catch (error) {
            console.error('Unable to stop speech recognition before changing language:', error);
        }
    } else if (!recognitionStarting) {
        safeStartRecognition();
    }
}

function resetVoiceRecognition() {
    clearVoiceRestartTimer();
    micBlocked = false;
    recognitionStarting = false;
    voiceRecognitionActive = false;
    document.getElementById('voice-indicator').classList.remove('active');
    if (!state.godMode) {
        document.getElementById('transcript').textContent = UI_TEXT[state.lang].voiceReset;
    }

    if (speechRecognition) {
        try {
            if (typeof speechRecognition.abort === 'function') {
                speechRecognition.abort();
            } else {
                speechRecognition.stop();
            }
        } catch (error) {
            if (typeof speechRecognition.stop === 'function') {
                try {
                    speechRecognition.stop();
                } catch (fallbackError) {
                    console.error('Unable to reset speech recognition:', fallbackError);
                }
            } else {
                console.error('Unable to reset speech recognition:', error);
            }
        }
    }

    setTimeout(() => {
        if (state.running && !state.paused) {
            safeStartRecognition();
        }
    }, 300);
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
    speechRecognition = new SpeechRecognition();
    speechRecognition.continuous = true;
    speechRecognition.interimResults = true;
    speechRecognition.lang = state.lang === 'ru' ? 'ru-RU' : 'en-US';

    speechRecognition.onstart = () => {
        recognitionStarting = false;
        voiceRecognitionActive = true;
        document.getElementById('voice-indicator').classList.add('active');
        if (!state.godMode && Date.now() >= state.godModeFeedbackUntil) {
            document.getElementById('transcript').textContent =
                UI_TEXT?.[state.lang]?.listening || 'Listening...';
        }
    };

    let lastProcessedTranscript = "";

    speechRecognition.onresult = (event) => {
        if (state.paused || !state.running) return;

        let interimTranscript = '';
        let didCast = false;
        for (let i = event.resultIndex; i < event.results.length; ++i) {
            const result = event.results[i];
            const transcript = result[0].transcript.toLowerCase().trim();
            
            if (result.isFinal) {
                didCast = processCommand(transcript) || didCast;
                lastProcessedTranscript = ""; 
            } else {
                // Process only new words in the interim result
                const currentWords = transcript.split(/\s+/);
                const lastWords = lastProcessedTranscript.split(/\s+/);
                
                currentWords.forEach((word, idx) => {
                    if (word && word !== lastWords[idx]) {
                        didCast = processCommand(word) || didCast;
                    }
                });
                lastProcessedTranscript = transcript;
                interimTranscript += transcript;
            }
        }
        if (!didCast && !state.godMode && Date.now() >= state.godModeFeedbackUntil) {
            document.getElementById('transcript').textContent = interimTranscript || UI_TEXT[state.lang].listening;
        }
    };

    speechRecognition.onerror = (event) => {
        recognitionStarting = false;
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            micBlocked = true;
            clearVoiceRestartTimer();
            voiceRecognitionActive = false;
            document.getElementById('voice-indicator').classList.remove('active');
            if (!state.godMode) {
                document.getElementById('transcript').textContent = UI_TEXT[state.lang].ready;
            }
            return;
        }

        if (event.error !== 'no-speech' && event.error !== 'aborted') {
            console.error('Speech recognition error:', event.error);
        }
    };

    speechRecognition.onend = () => {
        recognitionStarting = false;
        voiceRecognitionActive = false;
        document.getElementById('voice-indicator').classList.remove('active');
        if (state.running && !state.paused && !micBlocked) {
            safeStartRecognition();
        }
    };
    window.startVoice = safeStartRecognition;
}

function processCommand(text) {
    console.log("Speech detected:", text);
    let matchedSpell = false;
    text.split(/\s+/).forEach(word => {
        let targetSpell = null;
        const w = word.toLowerCase().replace(/[.,!?;:]/g, '');

        if (w.includes('fire') || ['higher', 'flyer', 'buyer'].includes(w) || w.includes('огонь') || w === 'огн') {
            targetSpell = 'fire';
        } else if (w.includes('frost') || ['trust', 'lost', 'cross'].includes(w) || ['мороз', 'лёд', 'лед'].includes(w)) {
            targetSpell = 'frost';
        } else if (w.includes('spark') || ['dark', 'bark', 'park', 'start'].includes(w) || w.includes('искра') || w === 'искр') {
            targetSpell = 'spark';
        }

        if (targetSpell && CONFIG.VOICE_COMMANDS[targetSpell]) {
            matchedSpell = true;
            castSpell(targetSpell);
            if (!state.godMode) {
                state.godModeFeedbackUntil = 0;
                const text = UI_TEXT[state.lang];
                document.getElementById('transcript').textContent =
                    `${text.cast} ${text.spellNames[targetSpell]}!`;
            }
        }
    });
    return matchedSpell;
}

// --- Main Loop ---
function animate() {
    if (!state.running) return;
    requestAnimationFrame(animate);

    if (state.paused) return;
    
    updateMouseTarget(); // Update target based on mouse
    handleInput();
    updateEnemies();
    if (!state.running) return;
    updateProjectiles(); // Add this
    updateEnemyProjectiles();
    if (!state.running) return;
    updateParticles();
    updateUI();
    
    const now = Date.now();
    if (now - state.lastSpawnTime > CONFIG.ENEMY_SPAWN_RATE) {
        spawnEnemy();
        state.lastSpawnTime = now;
        CONFIG.ENEMY_SPAWN_RATE = Math.max(400, 2000 - state.level * 100);
    }

    renderer.render(scene, camera);
}

// --- Initialization ---
console.log("Game script loading...");

function togglePause() {
    if (!state.running) return;
    
    state.paused = !state.paused;
    if (state.paused) {
        stopVoiceRecognition();
    } else {
        safeStartRecognition();
    }
    updateCursorMode();
    const pauseScreen = document.getElementById('pause-screen');
    pauseScreen.style.display = state.paused ? 'flex' : 'none';
}

function updateCursorMode() {
    document.body.classList.toggle('game-active', state.running && !state.paused);
}

function updateGodModeFeedback() {
    const transcript = document.getElementById('transcript');
    state.godModeFeedbackUntil = Date.now() + 2500;
    transcript.textContent = state.godMode ? UI_TEXT[state.lang].godModeOn : UI_TEXT[state.lang].godModeOff;
    transcript.style.color = state.godMode ? '#8cff9a' : '';
    transcript.style.textShadow = state.godMode
        ? '0 0 10px rgba(140, 255, 154, 0.7)'
        : '';
    transcript.style.fontWeight = state.godMode ? 'bold' : '';
}

function initGame() {
    console.log("Initializing game events...");
    applyLanguage();
    const startBtn = document.getElementById('btn-start');
    const resumeBtn = document.getElementById('btn-resume');
    const resetVoiceBtn = document.getElementById('btn-reset-voice');
    const restartBtn = document.getElementById('btn-restart');
    const languageBtn = document.getElementById('btn-lang');

    languageBtn.addEventListener('click', () => {
        state.lang = state.lang === 'en' ? 'ru' : 'en';
        applyLanguage();
    });
    if (resumeBtn) resumeBtn.onclick = togglePause;
    if (resetVoiceBtn) resetVoiceBtn.onclick = resetVoiceRecognition;
    if (restartBtn) restartBtn.onclick = () => {
        cleanupCombatEntities();
        location.reload();
    };

    if (!startBtn) {
        console.error("Start button not found!");
        return;
    }

    startBtn.addEventListener('click', (e) => {
        console.log("Start button clicked!");
        e.preventDefault();
        e.stopPropagation();
        
        document.getElementById('start-screen').style.display = 'none';
        state.running = true;
        updateCursorMode();
        state.startTime = Date.now();
        if (window.startVoice) {
            try {
                window.startVoice();
            } catch (err) {
                console.error("Voice start failed:", err);
            }
        }
        animate();
    });
    
    console.log("Event listener attached to:", startBtn);
}

// Ensure DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}

window.addEventListener('keydown', (e) => {
    state.keys[e.code] = true;
    if (e.code === 'Escape' || e.key === 'Escape') {
        togglePause();
        return;
    }

    if (!DEBUG_CHEATS || !state.running || state.paused || e.repeat) return;
    switch (e.code) {
        case 'KeyL':
            state.exp = state.expToNext;
            checkLevelUp();
            updateUI();
            break;
        case 'KeyM':
            Object.values(state.activeSpells).forEach(spell => {
                spell.level = MAX_SPELL_LEVEL;
            });
            updateUI();
            break;
        case 'KeyC':
            state.lastCastTime = {};
            updateUI();
            break;
        case 'KeyG':
            state.godMode = !state.godMode;
            updateGodModeFeedback();
            break;
        case 'KeyH':
            state.hp = state.maxHp;
            updateUI();
            break;
        case 'KeyK':
            clearEnemies();
            break;
        case 'KeyB':
            spawnEnemy('basic');
            break;
        case 'KeyN':
            spawnEnemy('charger');
            break;
        case 'KeyV':
            spawnEnemy('warlock');
            break;
        case 'KeyT':
            state.startTime -= 30000;
            updateUI();
            break;
    }
});
window.addEventListener('keyup', (e) => state.keys[e.code] = false);
window.addEventListener('mousemove', (e) => {
    state.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    state.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    cursorPosition.x = e.clientX;
    cursorPosition.y = e.clientY;
    cursorOverlay.style.setProperty('--cursor-x', `${e.clientX}px`);
    cursorOverlay.style.setProperty('--cursor-y', `${e.clientY}px`);
});
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    cursorPosition.x = Math.min(cursorPosition.x, window.innerWidth);
    cursorPosition.y = Math.min(cursorPosition.y, window.innerHeight);
    cursorOverlay.style.setProperty('--cursor-x', `${cursorPosition.x}px`);
    cursorOverlay.style.setProperty('--cursor-y', `${cursorPosition.y}px`);
});
