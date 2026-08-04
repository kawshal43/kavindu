import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Optional custom easing
      smoothWheel: true,
    });

    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  // Handle Hash Scroll
  const { hash } = useLocation();
  useEffect(() => {
    if (hash && window.lenis) {
      // Small timeout to ensure DOM is ready if navigating
      setTimeout(() => {
        window.lenis.scrollTo(hash);
      }, 100);
    }
  }, [hash]);

  return null;
}
