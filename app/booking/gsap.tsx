import { useEffect } from "react";
import { gsap } from "gsap";

/**
 * Hook untuk animasi kolom kiri (stagger animation)
 */
export const useLeftColumnAnimation = (
  leftColRef: React.RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left Column Stagger
      if (leftColRef.current) {
        gsap.from(leftColRef.current.children, {
          opacity: 0,
          y: 40,
          stagger: 0.2,
          duration: 1.2,
          ease: "power4.out",
          delay: 0.3
        });
      }
    });

    return () => ctx.revert();
  }, [leftColRef]);
};

/**
 * Hook untuk animasi kolom kanan (reveal animation)
 */
export const useRightColumnAnimation = (
  rightColRef: React.RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Right Column Reveal
      if (rightColRef.current) {
        gsap.from(rightColRef.current, {
          opacity: 0,
          x: 40,
          duration: 1.5,
          ease: "power3.out",
          delay: 0.8
        });
      }
    });

    return () => ctx.revert();
  }, [rightColRef]);
};

/**
 * Hook untuk animasi slider GSAP
 */
export const useSliderAnimation = (
  sliderRef: React.RefObject<HTMLDivElement | null>,
  currentIndex: number,
  totalSlides: number
) => {
  useEffect(() => {
    if (sliderRef.current) {
      gsap.to(sliderRef.current, {
        xPercent: -(currentIndex * 100 / totalSlides),
        duration: 0.8,
        ease: "power3.inOut",
        overwrite: true
      });
    }
  }, [currentIndex, totalSlides, sliderRef]);
};

/**
 * Hook gabungan untuk semua animasi booking page
 */
export const useBookingAnimations = (
  leftColRef: React.RefObject<HTMLDivElement | null>,
  rightColRef: React.RefObject<HTMLDivElement | null>,
  sliderRef: React.RefObject<HTMLDivElement | null>,
  currentIndex: number,
  totalSlides: number
) => {
  useLeftColumnAnimation(leftColRef);
  useRightColumnAnimation(rightColRef);
  useSliderAnimation(sliderRef, currentIndex, totalSlides);
};
