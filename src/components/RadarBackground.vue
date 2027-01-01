<template>
    <div class="radar-background" :class="{ minimized: props.minimized }">
        <svg
            class="radar-svg"
            :viewBox="
                '-' +
                params.width / 2 +
                ' -' +
                params.height / 2 +
                ' ' +
                params.width +
                ' ' +
                params.height
            "
            preserveAspectRatio="xMidYMid slice"
        >
            <g
                v-for="particle in particles"
                :key="particle.id"
                :opacity="particle.opacity"
                :transform="particleTransform(particle)"
                :class="{
                    'logo-particle': particle.isLogo,
                    'decorative-particle': !particle.isLogo,
                }"
            >
                <text
                    v-if="particle.type === 'letter'"
                    class="particle-letter"
                    text-anchor="middle"
                    dominant-baseline="middle"
                >
                    {{ particle.value }}
                </text>

                <circle v-else class="particle-dot" cx="0" cy="0" :r="particle.radius" />
            </g>

            <circle
                class="logo-flash"
                :class="{ active: animationState === 'logo' }"
                cx="0"
                cy="20"
                r="150"
                @animationend="onFlashAnimationEnd"
            />
        </svg>

        <div class="page-content">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

type LogoLetter = {
    type: "letter";
    value: string;
    x: number;
    y: number;
};

type LogoDot = {
    type: "dot";
    x: number;
    y: number;
};

type LogoElement = LogoLetter | LogoDot;

const LOGO: LogoElement[] = [
    {
        type: "letter",
        value: "R",
        x: -180,
        y: 30,
    },
    {
        type: "dot",
        x: -140,
        y: 38,
    },
    {
        type: "letter",
        value: "A",
        x: -100,
        y: 30,
    },
    {
        type: "dot",
        x: -60,
        y: 38,
    },
    {
        type: "letter",
        value: "D",
        x: -20,
        y: 30,
    },
    {
        type: "dot",
        x: 20,
        y: 38,
    },
    {
        type: "letter",
        value: "A",
        x: 60,
        y: 30,
    },
    {
        type: "dot",
        x: 100,
        y: 38,
    },
    {
        type: "letter",
        value: "R",
        x: 140,
        y: 30,
    },
    {
        type: "dot",
        x: 180,
        y: 38,
    },
    {
        type: "dot",
        x: -228,
        y: 13,
    },
    {
        type: "dot",
        x: -210,
        y: 70,
    },
    {
        type: "dot",
        x: -160,
        y: -15,
    },
    {
        type: "dot",
        x: -120,
        y: 90,
    },
    {
        type: "dot",
        x: -80,
        y: -40,
    },
    {
        type: "dot",
        x: -45,
        y: 130,
    },
    {
        type: "dot",
        x: 10,
        y: 105,
    },
    {
        type: "dot",
        x: 35,
        y: -60,
    },
    {
        type: "dot",
        x: 80,
        y: 90,
    },
    {
        type: "dot",
        x: 120,
        y: -15,
    },
    {
        type: "dot",
        x: 160,
        y: 70,
    },
    {
        type: "dot",
        x: 205,
        y: 13,
    },
];

type ParticleType = "letter" | "dot";

interface Particle {
    id: number;
    type: ParticleType;
    value: string | undefined;
    x: number;
    y: number;
    vx: number;
    vy: number;
    rotation: number;
    rotationSpeed: number;
    radius: number;
    opacity: number;
    isLogo: boolean;
    startX: number;
    startY: number;
    startRotation: number;
    targetX: number;
    targetY: number;
    targetRotation: number;
    convergenceDelay: number;
}

const particles = ref<Particle[]>([]);
const animationState = ref<"idle" | "converging" | "logo">("idle");
const props = defineProps({ minimized: Boolean });

let animationFrame = 0;
let lastTime = 0;
let convergenceStart = 0;

let animationPromise: Promise<void> | null = null;
let animationResolve: (() => void) | null = null;

const params = computed(() => {
    if (!props.minimized)
        return {
            width: 3000,
            minX: -1500,
            maxX: 1500,
            height: 1500,
            minY: -750,
            maxY: 750,
            decorativeParticles: 150,
            convergenceDuration: 2000,
            convergenceStagger: 30,
            letterProbability: 0.25,
            margin: 40,
            minSpeed: 4,
            maxSpeed: 12,
            dotMinRadius: 3,
            dotMaxRadius: 5,
            dotLogoRadius: 4,
        };
    else
        return {
            width: 200,
            minX: -100,
            maxX: 100,
            height: 200,
            minY: -100,
            maxY: 100,
            decorativeParticles: 80,
            convergenceDuration: 2000,
            convergenceStagger: 30,
            letterProbability: 0.2,
            margin: 10,
            minSpeed: 1,
            maxSpeed: 5,
            dotMinRadius: 0.8,
            dotMaxRadius: 1.8,
            dotLogoRadius: 1.2,
        };
});

function random(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

function randomLetter(): string {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const index = Math.floor(Math.random() * letters.length);

    return letters[index] ?? "A";
}

function createParticle(
    id: number,
    isLogo = false,
    logoElement?: LogoElement,
    logoIndex = 0,
): Particle {
    let type: ParticleType;

    let value: string | undefined;

    if (logoElement) {
        type = logoElement.type;

        if (logoElement.type === "letter") {
            value = logoElement.value;
        }
    } else {
        type = Math.random() < params.value.letterProbability ? "letter" : "dot";

        if (type === "letter") {
            value = randomLetter();
        }
    }

    const x = random(
        params.value.minX + params.value.margin,
        params.value.maxX - params.value.margin,
    );
    const y = random(
        params.value.minY + params.value.margin,
        params.value.maxY - params.value.margin,
    );

    const angle = random(0, Math.PI * 2);

    const speed = random(params.value.minSpeed, params.value.maxSpeed);

    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;

    const radius = isLogo
        ? params.value.dotLogoRadius
        : random(params.value.dotMinRadius, params.value.dotMaxRadius);

    return {
        id,
        type,
        value,
        x,
        y,
        vx,
        vy,
        rotation: random(-20, 20),
        rotationSpeed: random(-2, 2),
        radius,
        opacity: random(0.2, 0.5),
        isLogo,
        startX: x,
        startY: y,
        startRotation: 0,
        targetX: logoElement?.x ?? x,
        targetY: logoElement?.y ?? y,
        targetRotation: 0,
        convergenceDelay: logoIndex * params.value.convergenceStagger,
    };
}

function createParticles() {
    const result: Particle[] = [];

    LOGO.forEach((logoElement, index) => {
        result.push(createParticle(index, true, logoElement, index));
    });

    for (let i = 0; i < params.value.decorativeParticles; i++) {
        result.push(createParticle(LOGO.length + i));
    }

    particles.value = result;
}

function updateIdle(delta: number) {
    const seconds = delta / 1000;

    for (const particle of particles.value) {
        moveIdle(particle, seconds);
    }
}

function moveIdle(particle: Particle, seconds: number): void {
    particle.x += particle.vx * seconds;
    particle.y += particle.vy * seconds;

    particle.rotation += particle.rotationSpeed * seconds;

    if (particle.x < params.value.minX - params.value.margin * 2) {
        particle.x = params.value.maxX + params.value.margin * 2;
    }

    if (particle.x > params.value.maxX + params.value.margin * 2) {
        particle.x = params.value.minX - params.value.margin * 2;
    }

    if (particle.y < params.value.minY) {
        particle.y = params.value.maxY + params.value.margin * 2;
    }

    if (particle.y > params.value.maxY + params.value.margin * 2) {
        particle.y = params.value.minY - params.value.margin * 2;
    }
}

function easeInOutQuint(t: number): number {
    return t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function updateConvergence(now: number, delta: number) {
    const elapsed = now - convergenceStart;
    const seconds = delta / 1000;

    let allFinished = true;

    for (const particle of particles.value) {
        if (!particle.isLogo) {
            const fadeProgress = Math.min(elapsed / params.value.convergenceDuration, 1);
            const newOpacity = 1 - fadeProgress;
            particle.opacity = Math.min(particle.opacity, newOpacity);

            moveIdle(particle, seconds);
            continue;
        }

        const localElapsed = elapsed - particle.convergenceDelay;

        if (localElapsed <= 0) {
            allFinished = false;
            continue;
        }

        const progress = Math.min(localElapsed / params.value.convergenceDuration, 1);
        const eased = easeInOutQuint(progress);

        particle.x = particle.startX + (particle.targetX - particle.startX) * eased;
        particle.y = particle.startY + (particle.targetY - particle.startY) * eased;

        particle.rotation = particle.startRotation - particle.startRotation * eased;
        particle.opacity = Math.max(particle.opacity, progress);

        if (progress < 1) {
            allFinished = false;
        }
    }

    if (allFinished) {
        animationState.value = "logo";

        for (const particle of particles.value) {
            if (particle.isLogo) {
                particle.x = particle.targetX;
                particle.y = particle.targetY;
                particle.rotation = particle.targetRotation;
                particle.opacity = 1;
            } else {
                particle.opacity = 0;
            }
        }
    }
}

function particleTransform(particle: Particle): string {
    return `
    translate(
      ${particle.x}
      ${particle.y}
    )
    rotate(${particle.rotation})
  `;
}

function animate(now: number) {
    if (!lastTime) {
        lastTime = now;
    }

    const delta = Math.min(now - lastTime, 50);
    lastTime = now;

    if (animationState.value === "idle") {
        updateIdle(delta);
    } else if (animationState.value === "converging") {
        updateConvergence(now, delta);
    }

    animationFrame = requestAnimationFrame(animate);
}

function playLogoAnimation(): Promise<void> {
    if (animationState.value === "logo") {
        return Promise.resolve();
    }

    if (animationPromise) {
        return animationPromise;
    }

    for (const particle of particles.value) {
        if (particle.isLogo) {
            particle.startX = particle.x;
            particle.startY = particle.y;

            particle.startRotation = particle.rotation;
        }
    }

    convergenceStart = performance.now();
    animationState.value = "converging";

    animationPromise = new Promise<void>((resolve) => {
        animationResolve = resolve;
    });

    return animationPromise;
}

function onFlashAnimationEnd(event: AnimationEvent): void {
    if (!event.animationName.startsWith("logoFlash")) {
        return;
    }

    animationResolve?.();

    animationResolve = null;
    animationPromise = null;
}

defineExpose({
    playLogoAnimation,
});

onMounted(() => {
    createParticles();

    animationFrame = requestAnimationFrame(animate);
});

onBeforeUnmount(() => {
    cancelAnimationFrame(animationFrame);
});
</script>

<style scoped>
.radar-background {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background: #000;
    color: #fff;
}

.radar-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
}

.particle-letter {
    fill: #fff;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 50px;
    font-weight: 400;
    user-select: none;
}

.radar-background.minimized .particle-letter {
    font-size: 20px;
}
.radar-background.minimized .particle-dot {
    font-size: 20px;
}

.particle-dot {
    fill: #fff;
}

.logo-particle {
    transform-origin: center;
}

.logo-flash {
    fill: none;
    stroke: #fff;
    stroke-width: 2;
    opacity: 0;
    transform-box: fill-box;
    transform-origin: center;
}

.logo-flash.active {
    animation: logoFlash 1200ms cubic-bezier(0.16, 1, 0.3, 1) 1 normal forwards;
}
@keyframes logoFlash {
    0% {
        opacity: 0.8;
        transform: scale(0.1);
    }

    45% {
        opacity: 0.35;
        transform: scale(1);
    }

    100% {
        opacity: 0;
        transform: scale(1.8);
    }
}

.page-content {
    position: relative;
    z-index: 10;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.page-content :deep(button),
.page-content :deep(input),
.page-content :deep(form) {
    pointer-events: auto;
}

@media (max-width: 600px) {
    .particle-letter {
        font-size: 12vw;
    }
}
</style>
