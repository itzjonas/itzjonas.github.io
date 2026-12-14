'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

import { type CosmicMode, getFormation } from '@/lib/cosmic-formations';

type CosmicHeroSceneProps = {
    mode: CosmicMode;
    paused: boolean;
};

const VERTEX_SHADER = /* glsl */ `
    uniform float uTime;
    uniform float uMorph;
    uniform float uPixelRatio;
    uniform vec3 uMouse;
    uniform vec3 uMouseVel;
    uniform float uMouseActive;

    attribute vec3 aTargetPosition;
    attribute vec3 aStartColor;
    attribute vec3 aTargetColor;
    attribute float aStartSize;
    attribute float aTargetSize;
    attribute float aStartSpeed;
    attribute float aTargetSpeed;

    varying vec3 vColor;
    varying float vAlpha;

    mat2 rot2d(float a) {
        float c = cos(a);
        float s = sin(a);
        return mat2(c, -s, s, c);
    }

    void main() {
        // Smooth cubic ease for morph transition
        float t = uMorph * uMorph * (3.0 - 2.0 * uMorph);
        float swirl = sin(uMorph * 3.14159265) * 1.35;

        vec3 basePos = mix(position, aTargetPosition, t);
        float speed = mix(aStartSpeed, aTargetSpeed, t);
        vec3 col = mix(aStartColor, aTargetColor, t);
        float sz = mix(aStartSize, aTargetSize, t);

        // Apply orbital rotation around Y axis (and swirl burst during morph)
        float angle = uTime * speed + swirl * (0.45 + length(basePos.xz) * 0.14);
        basePos.xz = rot2d(angle) * basePos.xz;

        // Astra-style silky cursor follow: particles glide with pointer motion & softly gravitate toward cursor
        vec3 toParticle = basePos - uMouse;
        float dist = length(toParticle);
        float influenceRadius = 4.2;
        float influence = smoothstep(influenceRadius, 0.0, dist) * uMouseActive;

        if (influence > 0.001) {
            float soft = influence * influence;
            vec3 toCursor = -normalize(toParticle + vec3(0.0001));
            // Carry nearby stars smoothly along with cursor velocity + gentle magnetic attraction
            basePos += uMouseVel * (soft * 2.6) + toCursor * (soft * 0.42);
            col = mix(col, vec3(0.86, 0.96, 1.0), soft * 0.38);
            sz *= 1.0 + soft * 0.45;
        }

        vec4 mvPosition = modelViewMatrix * vec4(basePos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float depthScale = 24.0 / max(1.5, -mvPosition.z);
        gl_PointSize = clamp(sz * depthScale * uPixelRatio, 1.2, 34.0);

        vColor = col;
        vAlpha = smoothstep(26.0, 4.0, -mvPosition.z) * 0.92;
    }
`;

const FRAGMENT_SHADER = /* glsl */ `
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;

        // Crisp glowing star core + soft atmospheric halo
        float core = exp(-d * d * 26.0);
        float halo = smoothstep(0.5, 0.04, d) * 0.42;
        float intensity = core + halo;

        gl_FragColor = vec4(vColor * (1.0 + core * 0.45), intensity * vAlpha);
    }
`;

const MODE_TILTS: Record<CosmicMode, { x: number; y: number; z: number }> = {
    'milky-way': { x: 0.62, y: 0.15, z: -0.22 },
    quasar: { x: 0.36, y: 0.0, z: -0.44 },
    'solar-system': { x: 0.54, y: 0.0, z: 0.12 },
};

export function CosmicHeroScene({ mode, paused }: CosmicHeroSceneProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const modeRef = useRef<CosmicMode>(mode);
    const pausedRef = useRef<boolean>(paused);
    const switchTargetRef = useRef<((nextMode: CosmicMode) => void) | null>(null);

    useEffect(() => {
        pausedRef.current = paused;
    }, [paused]);

    useEffect(() => {
        if (modeRef.current !== mode) {
            modeRef.current = mode;
            switchTargetRef.current?.(mode);
        }
    }, [mode]);

    useEffect(() => {
        const container = containerRef.current;

        if (!container) return;

        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        let reducedMotion = mq.matches;

        const isCompact = window.innerWidth < 768;
        const count = reducedMotion ? 1600 : isCompact ? 8500 : 20000;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
        camera.position.set(0, 0.5, isCompact ? 11.5 : 9.4);

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        renderer.setPixelRatio(pixelRatio);
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.width = '100%';
        container.appendChild(renderer.domElement);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        const initial = getFormation(modeRef.current, count);
        const geometry = new THREE.BufferGeometry();

        const startPos = new Float32Array(initial.positions);
        const targetPos = new Float32Array(initial.positions);
        const startColors = new Float32Array(initial.colors);
        const targetColors = new Float32Array(initial.colors);
        const startSizes = new Float32Array(initial.sizes);
        const targetSizes = new Float32Array(initial.sizes);
        const startSpeeds = new Float32Array(initial.orbitSpeeds);
        const targetSpeeds = new Float32Array(initial.orbitSpeeds);

        geometry.setAttribute('position', new THREE.BufferAttribute(startPos, 3));
        geometry.setAttribute('aTargetPosition', new THREE.BufferAttribute(targetPos, 3));
        geometry.setAttribute('aStartColor', new THREE.BufferAttribute(startColors, 3));
        geometry.setAttribute('aTargetColor', new THREE.BufferAttribute(targetColors, 3));
        geometry.setAttribute('aStartSize', new THREE.BufferAttribute(startSizes, 1));
        geometry.setAttribute('aTargetSize', new THREE.BufferAttribute(targetSizes, 1));
        geometry.setAttribute('aStartSpeed', new THREE.BufferAttribute(startSpeeds, 1));
        geometry.setAttribute('aTargetSpeed', new THREE.BufferAttribute(targetSpeeds, 1));

        const uniforms = {
            uMorph: { value: 1.0 },
            uMouse: { value: new THREE.Vector3(0, 0, 0) },
            uMouseActive: { value: 0.0 },
            uMouseVel: { value: new THREE.Vector3(0, 0, 0) },
            uPixelRatio: { value: pixelRatio },
            uTime: { value: 0.0 },
        };

        const material = new THREE.ShaderMaterial({
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            fragmentShader: FRAGMENT_SHADER,
            transparent: true,
            uniforms,
            vertexShader: VERTEX_SHADER,
        });

        const points = new THREE.Points(geometry, material);
        rootGroup.add(points);

        // Pitch-black Event Horizon occluder sphere (opaque + depthWrite so front disk particles render in front, back particles occlude behind)
        const horizonGeo = new THREE.SphereGeometry(0.96, 48, 48);
        const horizonMat = new THREE.MeshBasicMaterial({
            color: 0x030306,
            depthTest: true,
            depthWrite: true,
            transparent: false,
        });
        const horizonMesh = new THREE.Mesh(horizonGeo, horizonMat);
        const initialScale = modeRef.current === 'quasar' ? 1 : 0.001;
        horizonMesh.scale.setScalar(initialScale);
        horizonMesh.visible = modeRef.current === 'quasar';
        rootGroup.add(horizonMesh);

        let morphProgress = 1.0;
        let quasarBlend = modeRef.current === 'quasar' ? 1.0 : 0.0;
        let currentTilt = { ...MODE_TILTS[modeRef.current] };
        let targetTilt = { ...MODE_TILTS[modeRef.current] };

        rootGroup.rotation.set(currentTilt.x, currentTilt.y, currentTilt.z);

        const shiftForViewport = (viewportWidth: number) => {
            // On desktop, offset slightly right so the spinning object frames the hero copy cleanly
            const desktop = viewportWidth >= 1024;
            rootGroup.position.x = desktop ? 2.15 : 0;
            rootGroup.position.y = desktop ? -0.15 : 0.4;
            camera.position.z = desktop ? 9.2 : 11.4;
        };

        switchTargetRef.current = (nextMode: CosmicMode) => {
            const next = getFormation(nextMode, count);

            // Snapshot current interpolated state as the new start buffer
            const posAttr = geometry.attributes.position as THREE.BufferAttribute;
            const tgtPosAttr = geometry.attributes.aTargetPosition as THREE.BufferAttribute;
            const colAttr = geometry.attributes.aStartColor as THREE.BufferAttribute;
            const tgtColAttr = geometry.attributes.aTargetColor as THREE.BufferAttribute;
            const szAttr = geometry.attributes.aStartSize as THREE.BufferAttribute;
            const tgtSzAttr = geometry.attributes.aTargetSize as THREE.BufferAttribute;
            const spdAttr = geometry.attributes.aStartSpeed as THREE.BufferAttribute;
            const tgtSpdAttr = geometry.attributes.aTargetSpeed as THREE.BufferAttribute;

            const t = morphProgress * morphProgress * (3 - 2 * morphProgress);
            const pArr = posAttr.array as Float32Array;
            const tpArr = tgtPosAttr.array as Float32Array;
            const cArr = colAttr.array as Float32Array;
            const tcArr = tgtColAttr.array as Float32Array;
            const sArr = szAttr.array as Float32Array;
            const tsArr = tgtSzAttr.array as Float32Array;
            const vArr = spdAttr.array as Float32Array;
            const tvArr = tgtSpdAttr.array as Float32Array;

            for (let i = 0; i < count * 3; i++) {
                pArr[i] = pArr[i]! + (tpArr[i]! - pArr[i]!) * t;
                cArr[i] = cArr[i]! + (tcArr[i]! - cArr[i]!) * t;
            }

            for (let i = 0; i < count; i++) {
                sArr[i] = sArr[i]! + (tsArr[i]! - sArr[i]!) * t;
                vArr[i] = vArr[i]! + (tvArr[i]! - vArr[i]!) * t;
            }

            tpArr.set(next.positions);
            tcArr.set(next.colors);
            tsArr.set(next.sizes);
            tvArr.set(next.orbitSpeeds);

            posAttr.needsUpdate = true;
            tgtPosAttr.needsUpdate = true;
            colAttr.needsUpdate = true;
            tgtColAttr.needsUpdate = true;
            szAttr.needsUpdate = true;
            tgtSzAttr.needsUpdate = true;
            spdAttr.needsUpdate = true;
            tgtSpdAttr.needsUpdate = true;

            morphProgress = reducedMotion ? 1.0 : 0.0;
            uniforms.uMorph.value = morphProgress;
            targetTilt = { ...MODE_TILTS[nextMode] };
        };

        // Pointer & raycast tracking
        const raycaster = new THREE.Raycaster();
        const pointerNdc = new THREE.Vector2(0, 0);
        const targetParallax = { x: 0, y: 0 };
        const currentParallax = { x: 0, y: 0 };
        const interactionPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
        const hitWorld = new THREE.Vector3();
        const localMouse = new THREE.Vector3();
        const prevLocalMouse = new THREE.Vector3();
        const mouseDelta = new THREE.Vector3();
        let hasPrevMouse = false;
        let pointerActiveTarget = 0.0;

        const updatePointer = (clientX: number, clientY: number) => {
            const rect = container.getBoundingClientRect();

            if (
                clientX < rect.left ||
                clientX > rect.right ||
                clientY < rect.top ||
                clientY > rect.bottom
            ) {
                pointerActiveTarget = 0.0;

                return;
            }

            const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
            const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
            pointerNdc.set(nx, ny);
            targetParallax.x = nx * 0.22;
            targetParallax.y = ny * 0.16;
            pointerActiveTarget = 1.0;
        };

        const onPointerMove = (e: PointerEvent) => {
            updatePointer(e.clientX, e.clientY);
        };

        const onPointerLeave = () => {
            pointerActiveTarget = 0.0;
            targetParallax.x = 0;
            targetParallax.y = 0;
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        document.addEventListener('pointerleave', onPointerLeave, { passive: true });

        const onReducedChange = () => {
            reducedMotion = mq.matches;
        };

        mq.addEventListener('change', onReducedChange);

        const resize = () => {
            const { height, width } = container.getBoundingClientRect();
            const w = Math.max(1, width);
            const h = Math.max(1, height);
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            renderer.setPixelRatio(dpr);
            renderer.setSize(w, h, false);
            uniforms.uPixelRatio.value = dpr;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            shiftForViewport(w);
        };

        const ro = new ResizeObserver(resize);
        ro.observe(container);
        resize();

        let inView = true;
        const io = new IntersectionObserver(
            (entries) => {
                inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.02 },
        );
        io.observe(container);

        let rafId: null | number = null;
        let lastTime = performance.now();

        const animate = (now: number) => {
            rafId = requestAnimationFrame(animate);

            if (!inView || document.hidden) {
                lastTime = now;

                return;
            }

            const dt = Math.min(0.05, (now - lastTime) / 1000);
            lastTime = now;

            if (!pausedRef.current && !reducedMotion) {
                uniforms.uTime.value += dt;
            }

            if (morphProgress < 1.0) {
                morphProgress = Math.min(1.0, morphProgress + dt * 0.9);
                uniforms.uMorph.value = morphProgress;
            }

            // Smoothly scale opaque event horizon occluder (proper Z-buffer occlusion with front/back disk particles)
            const quasarTarget = modeRef.current === 'quasar' ? 1.0 : 0.0;
            quasarBlend += (quasarTarget - quasarBlend) * Math.min(1, dt * 4.5);
            horizonMesh.visible = quasarBlend > 0.02;

            if (horizonMesh.visible) {
                horizonMesh.scale.setScalar(Math.max(0.001, quasarBlend));
            }

            // Smooth camera/group tilt & pointer parallax
            const lerpFactor = Math.min(1, dt * 3.5);
            currentTilt.x += (targetTilt.x - currentTilt.x) * lerpFactor;
            currentTilt.y += (targetTilt.y - currentTilt.y) * lerpFactor;
            currentTilt.z += (targetTilt.z - currentTilt.z) * lerpFactor;

            currentParallax.x += (targetParallax.x - currentParallax.x) * lerpFactor;
            currentParallax.y += (targetParallax.y - currentParallax.y) * lerpFactor;

            rootGroup.rotation.x = currentTilt.x - currentParallax.y * 0.55;
            rootGroup.rotation.y = currentTilt.y + currentParallax.x * 0.65;
            rootGroup.rotation.z = currentTilt.z;

            // Update mouse position + silky trailing velocity in local space of rootGroup
            uniforms.uMouseActive.value += (pointerActiveTarget - uniforms.uMouseActive.value) * Math.min(1, dt * 5.0);

            if (uniforms.uMouseActive.value > 0.01) {
                raycaster.setFromCamera(pointerNdc, camera);
                interactionPlane.constant = 0;

                if (raycaster.ray.intersectPlane(interactionPlane, hitWorld)) {
                    localMouse.copy(hitWorld);
                    rootGroup.worldToLocal(localMouse);

                    if (hasPrevMouse) {
                        mouseDelta.subVectors(localMouse, prevLocalMouse).clampLength(0, 1.4);
                        uniforms.uMouseVel.value.lerp(mouseDelta, Math.min(1, dt * 12.0));
                    } else {
                        hasPrevMouse = true;
                    }

                    prevLocalMouse.copy(localMouse);
                    uniforms.uMouse.value.lerp(localMouse, Math.min(1, dt * 9.0));
                }
            } else {
                hasPrevMouse = false;
                uniforms.uMouseVel.value.multiplyScalar(Math.max(0, 1 - dt * 5.0));
            }

            renderer.render(scene, camera);
        };

        rafId = requestAnimationFrame(animate);

        return () => {
            switchTargetRef.current = null;
            io.disconnect();
            ro.disconnect();
            mq.removeEventListener('change', onReducedChange);
            window.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerleave', onPointerLeave);

            if (rafId != null) {
                cancelAnimationFrame(rafId);
            }

            geometry.dispose();
            material.dispose();
            horizonGeo.dispose();
            horizonMat.dispose();
            renderer.dispose();

            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
            ref={containerRef}
        />
    );
}
