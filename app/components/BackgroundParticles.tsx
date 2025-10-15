    'use client';
    import { useCallback } from "react";
    import Particles from "@tsparticles/react";
    import type { Container, Engine } from "@tsparticles/engine";
    import { loadSlim } from "@tsparticles/slim";

    const BackgroundParticles = () => {
    const particlesInit = useCallback(async (engine: Engine) => {
        await loadSlim(engine);
    }, []);

    const particlesLoaded = useCallback(async (container: Container | undefined) => {
        // You can do something here if needed
    }, []);

    return (
        <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        className="absolute inset-0 -z-10" // Set to -z-10 to ensure it's always in the back
        options={{
            background: {
            color: {
                value: "#000000", // A true black for deep space
            },
            },
            fpsLimit: 120,
            interactivity: {
            events: {
                onHover: {
                enable: true,
                mode: "bubble", // A subtle bubble effect on hover
                },
                resize: true,
            },
            modes: {
                bubble: {
                distance: 250,
                duration: 2,
                opacity: 0.8,
                size: 2,
                },
            },
            },
            particles: {
            color: {
                value: ["#3998D9", "#83EEFF", "#E34234", "#F49D6E"], // Multi-color nebula
            },
            links: {
                enable: false, // No connecting lines for a cleaner look
            },
            move: {
                direction: "none",
                enable: true,
                outModes: {
                default: "out",
                },
                random: true,
                speed: 0.3, // Very slow, drifting movement
                straight: false,
            },
            number: {
                density: {
                enable: true,
                area: 800,
                },
                value: 150, // More particles for a denser field
            },
            opacity: {
                value: { min: 0.1, max: 0.5 }, // Faint, twinkling particles
                animation: {
                enable: true,
                speed: 1,
                sync: false,
                },
            },
            shape: {
                type: "circle",
            },
            size: {
                value: { min: 1, max: 3 },
            },
            },
            detectRetina: true,
        }}
        />
    );
    };

    export default BackgroundParticles;

