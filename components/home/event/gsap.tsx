import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Custom hook untuk mengelola semua animasi GSAP di Event component
 */
export const useEventAnimations = (
  currentIndex: number,
  isVisible: boolean,
  sectionRef: React.RefObject<HTMLElement | null>,
  bgTextRef: React.RefObject<HTMLDivElement | null>
) => {
  const prevIndexRef = useRef(currentIndex);
  const hasEnteredRef = useRef(false);
  const animationContextRef = useRef<gsap.Context | null>(null);

  // --- TRANSITION ANIMATION - Hanya jalan saat visible ---
  useEffect(() => {
    if (!isVisible || !sectionRef.current) return;

    // Check if this is a slide change or initial reveal
    const isSlideChange = prevIndexRef.current !== currentIndex;
    const isInitialReveal = !hasEnteredRef.current;
    
    // Update refs
    prevIndexRef.current = currentIndex;

    const ctx = gsap.context(() => {
      // 1. Reveal Text (Animate on slide change or initial enter if preferred)
      // If user wants to remove initial entrance, we only stagger on slide change
      gsap.fromTo(".event-text-item", 
        { y: isSlideChange ? 20 : 0, opacity: isSlideChange ? 0 : 1 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: "power2.out" }
      );

      // 2. Reveal Media
      // Skip the heavy scale/blur transition if just scrolling in (initial reveal)
      if (isSlideChange) {
        gsap.fromTo(".event-media-item",
          { scale: 0.95, opacity: 0, filter: "blur(10px)" },
          { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power2.out" }
        );
      } else if (isInitialReveal) {
        // Simple fade-in for initial scroll-in to keep it light
        gsap.fromTo(".event-media-item",
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: "power2.out" }
        );
      }

      // 3. Background Text - Only animate on first entrance
      if (isInitialReveal) {
        gsap.fromTo(bgTextRef.current,
          { x: 50, opacity: 0 },
          { x: 0, opacity: 0.03, duration: 1.5, ease: "power3.out" }
        );
        hasEnteredRef.current = true;
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [currentIndex, isVisible, sectionRef, bgTextRef]);

  // --- INTERACTIVE BACKGROUND - Optimized ---
  useEffect(() => {
    if (!isVisible || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Floating Orbs - Simplified
      gsap.to(".event-orb", {
        x: "random(-50, 50)",
        y: "random(-50, 50)",
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // 3D Geometry Rotation - Slower for performance
      gsap.to(".event-geometry", {
        rotateX: 360,
        rotateY: 360,
        duration: 40, // Slower
        repeat: -1,
        ease: "none"
      });
    }, sectionRef);

    animationContextRef.current = ctx;

    return () => {
      ctx.revert();
      animationContextRef.current = null;
    };
  }, [isVisible, sectionRef]);

  // Mouse move handler - Throttled
  useEffect(() => {
    if (!isVisible) return;

    let rafId: number;
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Throttle dengan RAF
      if (rafId) return;
      
      rafId = requestAnimationFrame(() => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5);
        const yPos = (clientY / window.innerHeight - 0.5);

        // Skip jika movement terlalu kecil
        if (Math.abs(xPos - lastX) < 0.01 && Math.abs(yPos - lastY) < 0.01) {
          rafId = 0;
          return;
        }

        lastX = xPos;
        lastY = yPos;

        // Move Orbs - Reduced distance
        gsap.to(".event-orb", {
          x: xPos * 80,
          y: yPos * 80,
          duration: 2,
          ease: "power2.out"
        });

        // Move Background Text
        gsap.to(bgTextRef.current, {
          x: -xPos * 40,
          y: -yPos * 25,
          duration: 2,
          ease: "power2.out"
        });

        rafId = 0;
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isVisible, bgTextRef]);

  return {
    prevIndexRef,
    hasEnteredRef,
    animationContextRef
  };
};
