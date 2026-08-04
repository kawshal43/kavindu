import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring, useVelocity, useAnimationFrame, useMotionValue } from "framer-motion";
import { projects } from "../data/projects";
import "./ProjectMarquee.css";

import fallbackThumb from "../assets/me.png";

// Simple infinite loop using CSS animation/transform logic handled by Framer Motion
// But for a true infinite loop without gaps, we usually duplicate the list.

export default function ProjectMarquee() {
    // Duplicate list to ensure seamless looping
    const list = [...projects, ...projects, ...projects];

    return (
        <div className="marquee-wrap">
            <motion.div
                className="marquee-track"
                animate={{ x: [0, -1000] }} // Adjust -1000 based on width, or better yet, use percentage if possible or logic
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 40 // Adjust speed
                }}
                // Using a simpler approach: Viewport width relative
                style={{ x: 0 }}
            >
                {/* 
            Actually, Framer Motion's basic animate prop is tricky for perfect infinite loop with dynamic width.
            A better way is to use a CSS animation or a specialized library.
            Let's stick to a robust CSS/Framer hybrid or just CSS keyframes if simpler.
            Given the constraints, I will use a pure CSS animation approach for the track which is smoother and easier for infinite.
            I will inject the animation logic in the CSS or style prop.
         */}
            </motion.div>

            {/* Retrying with CSS animation logic for the track because it's more reliable for infinite marquee than simple Framer Motion variant without measuring width. */}
            <div className="marquee-track" style={{ animation: "marqueeScroll 60s linear infinite" }}>
                {list.map((p, i) => {
                    return (
                        <div key={`${p.id}-${i}`} className="marquee-card glass mini">
                            <span className="badge">{p.category}</span>
                            <h4>{p.title}</h4>
                            <p className="muted" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                {p.description}
                            </p>
                            <div className="miniActions">
                                <Link className="btn primary" to={`/projects/${p.id}`}>
                                    {p.type === 'video' ? 'Watch' : 'View'}
                                </Link>
                                <Link className="btn" to={`/projects/${p.id}`}>Details</Link>
                            </div>
                        </div>
                    );
                })}
            </div>

            <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); } 
          /* We need to scroll exactly half if we doubled the content? 
             Actually if we have enough dupes, we scroll until the first set is out.
             Let's blindly double the list enough times and scroll appropriately. 
             If list is 5 items, duplicated to 15.
             Width of one item + gap = 300px.
             15 items = 4500px.
             We want to scroll by (Original Length * Item Width).
             Let's use a simpler logic: 
             Just duplicate enough to cover screen.
          */
        }
      `}</style>
        </div>
    );
}
