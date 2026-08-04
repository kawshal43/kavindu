import { useEffect, useRef } from "react";

export default function InteractiveParticleGrid() {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: -9999, y: -9999 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { alpha: true });

        let w = 0, h = 0, dpr = 1;
        let raf = 0;
        let particles = [];

        // Configuration
        const GRID_SPACING = 50; // Base spacing
        const INTERACTION_RADIUS = 250;
        const RETURN_STRENGTH = 0.08; // How fast they snap back to grid
        const MOUSE_STRENGTH = 0.6; // How strongly they move toward/away mouse

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = Math.floor(window.innerWidth);
            h = Math.floor(window.innerHeight);

            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            canvas.style.width = w + "px";
            canvas.style.height = h + "px";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            initParticles();
        }

        function initParticles() {
            particles = [];
            const cols = Math.ceil(w / GRID_SPACING);
            const rows = Math.ceil(h / GRID_SPACING);

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    // Calculate grid position
                    const x = c * GRID_SPACING + GRID_SPACING / 2;
                    const y = r * GRID_SPACING + GRID_SPACING / 2;

                    // Subtle offset/noise so it's not perfectly robotic
                    const offsetX = (Math.random() - 0.5) * 4;
                    const offsetY = (Math.random() - 0.5) * 4;

                    // Size gradient: smaller at top, larger at bottom
                    const yRatio = y / h;
                    const baseSize = 1.2 + (yRatio * 1.5); // 1.2px to 2.7px

                    particles.push({
                        x: x + offsetX,
                        y: y + offsetY,
                        ox: x + offsetX, // Original X
                        oy: y + offsetY, // Original Y
                        vx: 0,
                        vy: 0,
                        size: baseSize,
                        color: `rgba(79, 209, 255, ${0.15 + Math.random() * 0.1})` // Blue-ish glow
                    });
                }
            }
        }

        function update() {
            const mx = mouseRef.current.x;
            const my = mouseRef.current.y;

            for (const p of particles) {
                // 1. Calculate distance to mouse
                const dx = mx - p.x;
                const dy = my - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                // 2. Interaction Force (Attraction)
                if (dist < INTERACTION_RADIUS && dist > 10) {
                    // Normalized force (0 at edge, 1 at center)
                    const force = (1 - dist / INTERACTION_RADIUS) * MOUSE_STRENGTH;

                    // Pull toward mouse
                    p.vx += (dx / dist) * force;
                    p.vy += (dy / dist) * force;
                }

                // 3. Spring back to grid Origin
                const dxHome = p.ox - p.x;
                const dyHome = p.oy - p.y;

                p.vx += dxHome * RETURN_STRENGTH;
                p.vy += dyHome * RETURN_STRENGTH;

                // 4. Damping (Friction)
                p.vx *= 0.85;
                p.vy *= 0.85;

                // 5. Update Position
                p.x += p.vx;
                p.y += p.vy;
            }
        }

        function draw() {
            // Clear with dark trail or transparent
            ctx.clearRect(0, 0, w, h);

            for (const p of particles) {
                ctx.fillStyle = p.color;

                // Glow effect
                ctx.shadowBlur = p.size * 4;
                ctx.shadowColor = p.color;

                ctx.beginPath();
                // Use rect for "box" feel or arc for "dots". User asked for "dot/box".
                // Let's use Rect for a slightly techy "box" grid feel, or arc for dots.
                // "field of small glowing dot/box particles". Let's go with filled squares for tech feel.
                // Actually simple circles usually look cleaner for "dots". Let's stick to arc for premium fluid feel.
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                ctx.shadowBlur = 0; // Reset for performance
            }
        }

        function tick() {
            update();
            draw();
            raf = requestAnimationFrame(tick);
        }

        function onMove(e) {
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;
        }

        function onLeave() {
            mouseRef.current.x = -9999;
            mouseRef.current.y = -9999;
        }

        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseout", onLeave);

        resize();
        tick();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseout", onLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 0, // Behind content
                pointerEvents: "none",
                background: "linear-gradient(to bottom, #05070A, #0B0F14)", // The dark bg
            }}
        />
    );
}
