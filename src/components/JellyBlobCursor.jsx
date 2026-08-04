import { useEffect, useRef } from "react";

export default function JellyBlobCursor({
    radius = 160,
    speed = 0.5,
    color = "#4fd1ff",
    count = 1500,
    distortion = 0,
    growth = 0,
    blur = 0,
    particleSize = 4, // NEW: Base size of particles
    mouseEase = 0.08, // NEW: Mouse follow easing (0.01 = slow, 0.2 = fast)
    growthSpeed = 0.1 // NEW: How fast it scales up/down (0.01 = slow, 0.5 = fast)
}) {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: -200, y: -200 });
    const trailRef = useRef({ x: -200, y: -200 });
    const particlesRef = useRef([]);

    // Re-init particles when count changes
    useEffect(() => {
        const particles = [];
        const phi = Math.PI * (3.0 - Math.sqrt(5.0));

        for (let i = 0; i < count; i++) {
            const y = 1 - (i / (count - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const theta = phi * i;

            const x = Math.cos(theta) * r;
            const z = Math.sin(theta) * r;

            particles.push({
                x, y, z,
                phase: Math.random() * Math.PI * 2
            });
        }
        particlesRef.current = particles;
    }, [count]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { alpha: false }); // Opt: alpha false if full bg

        let w = 0, h = 0, dpr = 1;
        let raf = 0;
        let angleX = 0;
        let angleY = 0;
        let time = 0;
        let currentVel = 0;

        // --- SPRITE CACHE ---
        // Pre-render the dot with blur on a small offscreen canvas
        // This avoids heavy composite operations every frame
        let sprite = null;
        let spriteSize = 0;

        function createSprite() {
            const baseSize = particleSize; // Base rendered size of a dot
            // Padding for blur
            const padding = blur * 4;
            spriteSize = baseSize + padding;

            const c = document.createElement("canvas");
            c.width = spriteSize;
            c.height = spriteSize;
            const cx = c.getContext("2d");

            const center = spriteSize / 2;
            const radius = baseSize / 2;

            cx.beginPath();
            cx.arc(center, center, radius, 0, Math.PI * 2);
            cx.fillStyle = color;

            // Apply blur to sprite
            if (blur > 0) {
                cx.shadowBlur = blur;
                cx.shadowColor = color;
            }
            cx.fill();

            return c;
        }

        // Init sprite
        sprite = createSprite();

        function resize() {
            // Limit DPR for performance on high-res screens
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;

            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = w + "px";
            canvas.style.height = h + "px";

            // ctx.scale(dpr, dpr) handled manually in draw for sprites usually, 
            // but here we can just use setTransform if carefully managed.
            // However, drawing images is often faster with explicit coords.
        }

        function update() {
            // 1. Logic
            const dx = mouseRef.current.x - trailRef.current.x;
            const dy = mouseRef.current.y - trailRef.current.y;

            const dist = Math.sqrt(dx * dx + dy * dy);
            currentVel += (dist - currentVel) * growthSpeed;

            const lag = mouseEase;
            trailRef.current.x += dx * lag;
            trailRef.current.y += dy * lag;

            const rotSpeed = 0.005 * speed;
            angleX += rotSpeed;
            angleY += rotSpeed * 0.6;
            time += 0.05 * speed;

            // 2. Render
            // Manually clear bg to avoid alpha accumulation if using alpha:false
            // Using gradient fill for background
            const grad = ctx.createLinearGradient(0, 0, 0, h * dpr);
            grad.addColorStop(0, "#05070A");
            grad.addColorStop(1, "#0B0F14");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w * dpr, h * dpr);

            const cx = trailRef.current.x * dpr;
            const cy = trailRef.current.y * dpr;

            // Safety cap on radius to prevent camera clip
            const velocityFactor = Math.min(currentVel * growth * 0.2, radius * 1.5);
            const activeRadius = radius + velocityFactor;

            // Perspective Constants
            const perspective = 800; // Camera Z distance
            const PROJECTION_CENTER_X = w * dpr / 2;
            const PROJECTION_CENTER_Y = h * dpr / 2;

            // Pre-calc trig
            const cosY = Math.cos(angleY);
            const sinY = Math.sin(angleY);
            const cosX = Math.cos(angleX);
            const sinX = Math.sin(angleX);

            const particles = particlesRef.current;
            const len = particles.length;

            for (let i = 0; i < len; i++) {
                const p = particles[i];

                // Distortion
                let distort = 0;
                if (distortion > 0) {
                    const wave = Math.sin(p.x * 4 + time + p.phase) + Math.cos(p.y * 4 + time);
                    distort = wave * distortion * (activeRadius / 160);
                }
                const r = activeRadius + distort;

                const px = p.x * r;
                const py = p.y * r;
                const pz = p.z * r;

                // Rotation Y
                let x2 = px * cosY - pz * sinY;
                let z2 = px * sinY + pz * cosY;
                let y2 = py;

                // Rotation X
                let y3 = y2 * cosX - z2 * sinX;
                let z3 = y2 * sinX + z2 * cosX;
                let x3 = x2;

                // Z-Clipping / Safety
                // If particle is behind camera or too close, don't draw
                // Camera is at z = -perspective. So z3 must be > -perspective + padding
                if (z3 < -perspective + 50) continue;

                // Perspective Projection
                const scale = perspective / (perspective + z3);

                // Relative to cursor center
                const screenX = cx + x3 * scale;
                const screenY = cy + y3 * scale;

                // Clip off-screen
                if (screenX < -50 || screenX > w * dpr + 50 || screenY < -50 || screenY > h * dpr + 50) continue;

                const alpha = 0.15 + (0.5 * scale * scale * scale);

                ctx.globalAlpha = alpha;

                // Draw Sprite
                // Scale sprite based on perspective
                // 1.2 is base scale factor from before
                const size = scale * 1.2 * (spriteSize / 4); // Adjust for sprite size

                ctx.drawImage(sprite, screenX - size / 2, screenY - size / 2, size, size);
            }
            ctx.globalAlpha = 1.0;
        }

        function tick() {
            update();
            raf = requestAnimationFrame(tick);
        }

        function onMove(e) {
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;

            if (trailRef.current.x === -200) {
                trailRef.current.x = e.clientX;
                trailRef.current.y = e.clientY;
            }
        }

        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMove);

        resize();
        tick();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
        };
    }, [radius, speed, color, distortion, growth, blur, particleSize, mouseEase, growthSpeed]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 0,
                pointerEvents: "none",
                // CSS background removed, drawn in canvas for perf
            }}
        />
    );
}
