import JellyBlobCursor from "./JellyBlobCursor";

// Configuration Class
class GellyConfig {
    constructor() {
        this.radius = 500;      // Base Size
        this.speed = 0.02;       // Rotation Speed
        this.color = "#ffffff28"; // Particle Color
        this.distortion = 47;   // Jelly Distortion Amount
        this.growth = 1.01;      // Growth on Move
        this.count = 1000;      // 3D Particle Count
        this.blur = 10;          // Gaussian Blur
        this.particleSize = 20;  // Individual Particle Size
        this.mouseEase = 0.002;   // Mouse Follow Speed
        this.growthSpeed = 0.02; // Scaling Speed
    }
}

export default function GellyControl() {
    const config = new GellyConfig();

    return (
        <JellyBlobCursor
            radius={config.radius}
            speed={config.speed}
            color={config.color}
            distortion={config.distortion}
            growth={config.growth}
            count={config.count}
            blur={config.blur}
            particleSize={config.particleSize}
            mouseEase={config.mouseEase}
            growthSpeed={config.growthSpeed}
        />
    );
}
