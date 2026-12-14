import * as THREE from 'three';

export type CosmicMode = 'milky-way' | 'quasar' | 'solar-system';

export type CosmicModeMeta = {
    description: string;
    id: CosmicMode;
    keyHint: string;
    label: string;
};

export const COSMIC_MODES: CosmicModeMeta[] = [
    {
        description: '4-arm barred spiral galaxy with differential rotation',
        id: 'milky-way',
        keyHint: '1',
        label: 'Milky Way',
    },
    {
        description: 'Point-cloud planets, ringed Saturn & reactive asteroid belt',
        id: 'solar-system',
        keyHint: '2',
        label: 'Solar System',
    },
    {
        description: 'Black hole accretion disk & twin relativistic polar jets',
        id: 'quasar',
        keyHint: '3',
        label: 'Quasar',
    },
];

export type FormationBuffers = {
    colors: Float32Array;
    orbitSpeeds: Float32Array;
    positions: Float32Array;
    sizes: Float32Array;
};

/** Deterministic PRNG so formations look crisp and reproducible */
function createRng(seed: number): () => number {
    let s = seed >>> 0;

    return () => {
        s = (s * 1664525 + 1013904223) >>> 0;

        return s / 4294967296;
    };
}

function writeParticle(
    buf: FormationBuffers,
    index: number,
    x: number,
    y: number,
    z: number,
    color: THREE.Color,
    size: number,
    orbitSpeed: number,
) {
    const i3 = index * 3;
    buf.positions[i3] = x;
    buf.positions[i3 + 1] = y;
    buf.positions[i3 + 2] = z;
    buf.colors[i3] = color.r;
    buf.colors[i3 + 1] = color.g;
    buf.colors[i3 + 2] = color.b;
    buf.sizes[index] = size;
    buf.orbitSpeeds[index] = orbitSpeed;
}

function buildMilkyWay(count: number): FormationBuffers {
    const buf: FormationBuffers = {
        colors: new Float32Array(count * 3),
        orbitSpeeds: new Float32Array(count),
        positions: new Float32Array(count * 3),
        sizes: new Float32Array(count),
    };

    const rand = createRng(4201);
    const coreHot = new THREE.Color('#fff9e6');
    const coreGold = new THREE.Color('#fde68a');
    const armCyan = new THREE.Color('#00e5ff');
    const armIce = new THREE.Color('#7dd3fc');
    const armIndigo = new THREE.Color('#6366f1');
    const nebulaPink = new THREE.Color('#f472b6');
    const starWhite = new THREE.Color('#e2e8f0');
    const tmp = new THREE.Color();

    const coreCount = Math.floor(count * 0.16);
    const armCount = Math.floor(count * 0.68);
    const arms = 4;

    for (let i = 0; i < count; i++) {
        if (i < coreCount) {
            // Barred glowing galactic core
            const u = rand();
            const r = Math.pow(u, 1.8) * 1.65;
            const theta = rand() * Math.PI * 2;
            const barStretch = 1.38;
            const x = Math.cos(theta) * r * barStretch;
            const z = Math.sin(theta) * r * 0.78;
            const y = (rand() - 0.5) * 0.55 * (1 - r / 1.8);
            const t = r / 1.65;
            tmp.copy(coreHot).lerp(coreGold, t);
            const size = 1.6 + (1 - t) * 2.4 + rand() * 1.1;
            const speed = 0.28 / (0.45 + r * 0.6);
            writeParticle(buf, i, x, y, z, tmp, size, speed);
        } else if (i < coreCount + armCount) {
            // 4 logarithmic spiral arms with subtle star-forming knots
            const armIndex = i % arms;
            const radius = 0.55 + Math.pow(rand(), 0.92) * 5.6;
            const spinAngle = radius * 1.18;
            const baseAngle = (armIndex / arms) * Math.PI * 2;
            const scatterScale = 0.16 + radius * 0.11;
            const gaussian = (rand() + rand() + rand() - 1.5) * 0.85;
            const angle = baseAngle + spinAngle + gaussian * (0.42 / Math.sqrt(radius));
            const x = Math.cos(angle) * radius + (rand() - 0.5) * scatterScale;
            const z = Math.sin(angle) * radius + (rand() - 0.5) * scatterScale;
            const y = (rand() - 0.5) * (0.34 / (0.6 + radius * 0.25));

            const normR = Math.min(1, radius / 6.1);

            if (rand() < 0.045 && normR > 0.2 && normR < 0.8) {
                tmp.copy(nebulaPink).lerp(armCyan, rand() * 0.4);
            } else if (normR < 0.35) {
                tmp.copy(coreGold).lerp(armIce, normR / 0.35);
            } else if (normR < 0.72) {
                tmp.copy(armCyan).lerp(armIce, (normR - 0.35) / 0.37);
            } else {
                tmp.copy(armIce).lerp(armIndigo, (normR - 0.72) / 0.28);
            }

            const size = 0.9 + rand() * 1.9 * (1 - normR * 0.35);
            const speed = 0.22 / (0.5 + radius * 0.35);
            writeParticle(buf, i, x, y, z, tmp, size, speed);
        } else {
            // Deep-field star halo
            const radius = 3.5 + rand() * 8.5;
            const theta = rand() * Math.PI * 2;
            const phi = Math.acos(2 * rand() - 1);
            const x = radius * Math.sin(phi) * Math.cos(theta);
            const y = radius * Math.cos(phi) * 0.55;
            const z = radius * Math.sin(phi) * Math.sin(theta);
            tmp.copy(starWhite).lerp(armIce, rand() * 0.5);
            writeParticle(buf, i, x, y, z, tmp, 0.7 + rand() * 1.4, 0.015);
        }
    }

    return buf;
}

type PlanetSpec = {
    angle: number;
    bandColor?: string;
    color: string;
    hasMoon?: boolean;
    hasRings?: boolean;
    orbitRadius: number;
    orbitSpeed: number;
    planetRadius: number;
    weight: number;
};

const PLANETS: PlanetSpec[] = [
    { angle: 0.5, color: '#cbd5e1', orbitRadius: 1.45, orbitSpeed: 0.42, planetRadius: 0.09, weight: 0.04 },
    { angle: 2.1, color: '#fde68a', orbitRadius: 1.9, orbitSpeed: 0.32, planetRadius: 0.13, weight: 0.06 },
    {
        angle: 3.7,
        bandColor: '#f8fafc',
        color: '#00e5ff',
        hasMoon: true,
        orbitRadius: 2.45,
        orbitSpeed: 0.25,
        planetRadius: 0.16,
        weight: 0.11,
    },
    { angle: 5.2, color: '#fb7185', orbitRadius: 3.0, orbitSpeed: 0.2, planetRadius: 0.12, weight: 0.06 },
    {
        angle: 1.2,
        bandColor: '#fef3c7',
        color: '#f59e0b',
        orbitRadius: 4.15,
        orbitSpeed: 0.13,
        planetRadius: 0.34,
        weight: 0.2,
    },
    {
        angle: 4.3,
        bandColor: '#bae6fd',
        color: '#fcd34d',
        hasRings: true,
        orbitRadius: 5.2,
        orbitSpeed: 0.095,
        planetRadius: 0.28,
        weight: 0.36,
    },
    { angle: 2.7, color: '#67e8f9', orbitRadius: 6.05, orbitSpeed: 0.068, planetRadius: 0.2, weight: 0.09 },
    { angle: 0.1, color: '#3b82f6', orbitRadius: 6.7, orbitSpeed: 0.052, planetRadius: 0.19, weight: 0.08 },
];

function buildSolarSystem(count: number): FormationBuffers {
    const buf: FormationBuffers = {
        colors: new Float32Array(count * 3),
        orbitSpeeds: new Float32Array(count),
        positions: new Float32Array(count * 3),
        sizes: new Float32Array(count),
    };

    const rand = createRng(9007);
    const sunHot = new THREE.Color('#fffbeb');
    const sunAmber = new THREE.Color('#ffb020');
    const sunOrange = new THREE.Color('#f97316');
    const ringTrackColor = new THREE.Color('#38bdf8');
    const asteroidColor = new THREE.Color('#94a3b8');
    const asteroidLime = new THREE.Color('#b8ff00');
    const starColor = new THREE.Color('#cbd5e1');
    const tmp = new THREE.Color();

    let cursor = 0;

    // 1. Radiant Particle Sun
    const sunCount = Math.floor(count * 0.15);

    for (let i = 0; i < sunCount && cursor < count; i++, cursor++) {
        const u = rand();
        const r = Math.pow(u, 0.45) * 0.88;
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.cos(phi);
        const z = r * Math.sin(phi) * Math.sin(theta);
        const t = r / 0.88;
        tmp.copy(sunHot).lerp(t < 0.65 ? sunAmber : sunOrange, t);
        writeParticle(buf, cursor, x, y, z, tmp, 1.5 + (1 - t) * 2.2 + rand() * 0.9, 0.18);
    }

    // 2. Dotted Orbital Rings
    const orbitRingCount = Math.floor(count * 0.16);
    const perRing = Math.floor(orbitRingCount / PLANETS.length);

    for (const p of PLANETS) {
        for (let i = 0; i < perRing && cursor < count; i++, cursor++) {
            const a = (i / perRing) * Math.PI * 2 + (rand() - 0.5) * 0.015;
            const x = Math.cos(a) * p.orbitRadius;
            const z = Math.sin(a) * p.orbitRadius;
            const y = (rand() - 0.5) * 0.025;
            tmp.copy(ringTrackColor).multiplyScalar(0.55 + rand() * 0.25);
            writeParticle(buf, cursor, x, y, z, tmp, 0.85, p.orbitSpeed * 0.2);
        }
    }

    // 3. Multi-particle Planets (with banded Jupiter, Earth+Moon, and tilted ringed Saturn)
    const planetBudget = Math.floor(count * 0.37);

    for (const p of PLANETS) {
        const pCount = Math.floor(planetBudget * p.weight);
        const cx = Math.cos(p.angle) * p.orbitRadius;
        const cz = Math.sin(p.angle) * p.orbitRadius;
        const baseColor = new THREE.Color(p.color);
        const altColor = new THREE.Color(p.bandColor ?? p.color);

        const ringShare = p.hasRings ? Math.floor(pCount * 0.62) : 0;
        const moonShare = p.hasMoon ? Math.floor(pCount * 0.18) : 0;
        const bodyCount = pCount - ringShare - moonShare;

        for (let i = 0; i < bodyCount && cursor < count; i++, cursor++) {
            const r = p.planetRadius * (0.72 + Math.pow(rand(), 0.4) * 0.28);
            const theta = rand() * Math.PI * 2;
            const phi = Math.acos(2 * rand() - 1);
            const lx = r * Math.sin(phi) * Math.cos(theta);
            const ly = r * Math.cos(phi);
            const lz = r * Math.sin(phi) * Math.sin(theta);

            const bandMix = p.bandColor ? (Math.sin(ly * 22) * 0.5 + 0.5) * 0.65 : rand() * 0.25;
            tmp.copy(baseColor).lerp(altColor, bandMix);
            writeParticle(buf, cursor, cx + lx, ly, cz + lz, tmp, 1.35 + rand() * 0.9, p.orbitSpeed);
        }

        if (p.hasRings) {
            const tilt = 0.44;
            const cosT = Math.cos(tilt);
            const sinT = Math.sin(tilt);

            for (let i = 0; i < ringShare && cursor < count; i++, cursor++) {
                const rr = p.planetRadius * (1.42 + rand() * 1.15);
                // Cassini gap
                const gapOffset = rr > p.planetRadius * 1.92 && rr < p.planetRadius * 2.04 ? 0.14 : 0;
                const finalR = rr + gapOffset;
                const a = rand() * Math.PI * 2;
                const rx = Math.cos(a) * finalR;
                const rz = Math.sin(a) * finalR;
                const ry = (rand() - 0.5) * 0.025;
                const ty = ry * cosT - rz * sinT;
                const tz = ry * sinT + rz * cosT;
                tmp.copy(altColor).lerp(baseColor, rand() * 0.45);
                writeParticle(buf, cursor, cx + rx, ty, cz + tz, tmp, 1.05 + rand() * 0.7, p.orbitSpeed);
            }
        }

        if (p.hasMoon) {
            const moonDist = p.planetRadius * 2.4;
            const mx = cx + moonDist;
            const mz = cz + moonDist * 0.35;

            for (let i = 0; i < moonShare && cursor < count; i++, cursor++) {
                const r = 0.048 * (0.65 + rand() * 0.35);
                const theta = rand() * Math.PI * 2;
                const phi = Math.acos(2 * rand() - 1);
                writeParticle(
                    buf,
                    cursor,
                    mx + r * Math.sin(phi) * Math.cos(theta),
                    r * Math.cos(phi) + 0.04,
                    mz + r * Math.sin(phi) * Math.sin(theta),
                    starColor,
                    1.0,
                    p.orbitSpeed,
                );
            }
        }
    }

    // 4. Main Asteroid Belt (between Mars and Jupiter)
    const beltCount = Math.floor(count * 0.22);

    for (let i = 0; i < beltCount && cursor < count; i++, cursor++) {
        const r = 3.35 + (rand() + rand()) * 0.26;
        const a = rand() * Math.PI * 2;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        const y = (rand() - 0.5) * 0.26;
        tmp.copy(asteroidColor).lerp(rand() < 0.08 ? asteroidLime : ringTrackColor, rand() * 0.35);
        writeParticle(buf, cursor, x, y, z, tmp, 0.9 + rand() * 1.0, 0.16);
    }

    // 5. Outer Deep-Field Stars
    while (cursor < count) {
        const r = 6.2 + rand() * 7.5;
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        writeParticle(
            buf,
            cursor,
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.cos(phi) * 0.65,
            r * Math.sin(phi) * Math.sin(theta),
            starColor,
            0.75 + rand() * 1.25,
            0.012,
        );
        cursor++;
    }

    return buf;
}

function buildQuasar(count: number): FormationBuffers {
    const buf: FormationBuffers = {
        colors: new Float32Array(count * 3),
        orbitSpeeds: new Float32Array(count),
        positions: new Float32Array(count * 3),
        sizes: new Float32Array(count),
    };

    const rand = createRng(7331);
    const whiteHot = new THREE.Color('#fffdf5');
    const goldPlasma = new THREE.Color('#ffd166');
    const moltenOrange = new THREE.Color('#ff6b1a');
    const jetCore = new THREE.Color('#e0f7ff');
    const jetCyan = new THREE.Color('#00e5ff');
    const outerIndigo = new THREE.Color('#6366f1');
    const starWhite = new THREE.Color('#cbd5e1');
    const tmp = new THREE.Color();

    const horizonR = 1.08;
    const photonCount = Math.floor(count * 0.12);
    const diskCount = Math.floor(count * 0.5);
    const jetCount = Math.floor(count * 0.24);

    for (let i = 0; i < count; i++) {
        if (i < photonCount) {
            // Razor-bright horizontal photon ring hugging the event horizon
            const a = rand() * Math.PI * 2;
            const r = horizonR + 0.08 + Math.pow(rand(), 2.2) * 0.34;
            const x = Math.cos(a) * r;
            const z = Math.sin(a) * r;
            const y = (rand() - 0.5) * 0.1;
            tmp.copy(whiteHot).lerp(goldPlasma, rand() * 0.4);
            writeParticle(buf, i, x, y, z, tmp, 1.8 + rand() * 1.3, 0.85);
        } else if (i < photonCount + diskCount) {
            // Luminous swirling accretion disk with spiral plasma density waves
            const arm = i % 3;
            const u = rand();
            const r = horizonR + 0.28 + Math.pow(u, 1.3) * 4.35;
            const spiralTwist = r * 1.05;
            const a = (arm / 3) * Math.PI * 2 + spiralTwist + (rand() - 0.5) * (1.35 + r * 0.15);
            const x = Math.cos(a) * r;
            const z = Math.sin(a) * r;
            const thickness = 0.06 + Math.pow((r - horizonR) / 4.5, 1.4) * 0.42;
            const y = (rand() - 0.5) * thickness;

            const normR = Math.min(1, (r - horizonR) / 4.5);

            if (normR < 0.22) {
                tmp.copy(whiteHot).lerp(goldPlasma, normR / 0.22);
            } else if (normR < 0.68) {
                tmp.copy(goldPlasma).lerp(moltenOrange, (normR - 0.22) / 0.46);
            } else {
                tmp.copy(moltenOrange).lerp(outerIndigo, (normR - 0.68) / 0.32);
            }

            const speed = 0.85 / Math.pow(r * 0.55, 1.05);
            writeParticle(buf, i, x, y, z, tmp, 1.05 + (1 - normR) * 1.7 + rand() * 0.8, speed);
        } else if (i < photonCount + diskCount + jetCount) {
            // Twin relativistic polar jets shooting out of +/- Y poles with helical twist
            const pole = i % 2 === 0 ? 1 : -1;
            const distAlongJet = Math.pow(rand(), 1.15) * 5.8;
            const y = pole * (horizonR * 0.92 + distAlongJet);
            const normY = distAlongJet / 5.8;
            // Tightly collimated beam near the core, gently flaring into a cone
            const coneR = (0.06 + Math.pow(normY, 1.35) * 0.78) * Math.sqrt(rand());
            const helixAngle = distAlongJet * 2.4 + rand() * Math.PI * 2;
            const x = Math.cos(helixAngle) * coneR;
            const z = Math.sin(helixAngle) * coneR;

            const radialFade = Math.min(1, coneR / (0.08 + Math.pow(normY, 1.35) * 0.78));
            tmp.copy(jetCore).lerp(jetCyan, Math.min(1, normY * 0.65 + radialFade * 0.5));

            if (normY > 0.72) {
                tmp.lerp(outerIndigo, (normY - 0.72) / 0.28);
            }

            const size = (1.6 - normY * 0.75) + rand() * 0.9;
            writeParticle(buf, i, x, y, z, tmp, Math.max(0.65, size), 1.1 - normY * 0.4);
        } else {
            // Distant deep-field stars
            const r = 4.8 + rand() * 8.0;
            const theta = rand() * Math.PI * 2;
            const phi = Math.acos(2 * rand() - 1);
            tmp.copy(starWhite).lerp(jetCyan, rand() * 0.25);
            writeParticle(
                buf,
                i,
                r * Math.sin(phi) * Math.cos(theta),
                r * Math.cos(phi) * 0.7,
                r * Math.sin(phi) * Math.sin(theta),
                tmp,
                0.7 + rand() * 1.25,
                0.015,
            );
        }
    }

    return buf;
}

const cache = new Map<string, FormationBuffers>();

export function getFormation(mode: CosmicMode, count: number): FormationBuffers {
    const key = `${mode}:${count}`;
    const existing = cache.get(key);

    if (existing) {
        return existing;
    }

    let result: FormationBuffers;

    if (mode === 'milky-way') {
        result = buildMilkyWay(count);
    } else if (mode === 'solar-system') {
        result = buildSolarSystem(count);
    } else {
        result = buildQuasar(count);
    }

    cache.set(key, result);

    return result;
}
