import { motion } from "framer-motion";

const variants = {
    slideRight: {
        hidden: { x: -80, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } // Ease out quart
        }
    },
    slideLeft: {
        hidden: { x: 80, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] }
        }
    },
    fadeUp3D: {
        hidden: {
            y: 60,
            rotateX: 10,
            opacity: 0,
            scale: 0.95,
            transformPerspective: 1000
        },
        visible: {
            y: 0,
            rotateX: 0,
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: [0.25, 1, 0.5, 1]
            }
        }
    },
    fadeIn: {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    }
};

export default function ScrollReveal({ children, variant = "fadeUp3D", delay = 0, className = "", ...props }) {
    // Select variant object or use fallback
    const selectedVariant = variants[variant] || variants.fadeUp3D;

    // Custom transition with delay support
    const activeVariant = {
        ...selectedVariant,
        visible: {
            ...selectedVariant.visible,
            transition: {
                ...selectedVariant.visible.transition,
                delay
            }
        }
    };

    return (
        <motion.div
            {...props}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }} // Trigger every time in view
            variants={activeVariant}
            className={className}
        >
            {children}
        </motion.div>
    );
}
