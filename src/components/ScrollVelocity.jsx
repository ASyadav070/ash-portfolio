/**
 * ScrollVelocity Component - Performance Optimized
 * 
 * Key Optimizations:
 * 1. ResizeObserver pattern - tracks dimensions without forced reflows
 * 2. Ref-based storage - animation loop never reads DOM
 * 3. GPU-accelerated transforms - uses motion values exclusively
 * 4. No layout thrashing - dimensions cached and only updated on actual resize
 */
import { useRef, useLayoutEffect } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame
} from 'motion/react';

/**
 * ResizeObserver-based hook that prevents forced reflows
 * Stores width in a ref to avoid DOM reads during animation loops
 */
function useElementWidth(ref) {
  const widthRef = useRef(0);
  const observerRef = useRef(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Use ResizeObserver for efficient dimension tracking
    // This only fires when the element actually resizes, not on every frame
    observerRef.current = new ResizeObserver((entries) => {
      for (const entry of entries) {
        // Use contentBoxSize for better performance (avoids layout thrashing)
        if (entry.contentBoxSize) {
          const contentBoxSize = Array.isArray(entry.contentBoxSize)
            ? entry.contentBoxSize[0]
            : entry.contentBoxSize;
          widthRef.current = contentBoxSize.inlineSize;
        } else {
          // Fallback for older browsers
          widthRef.current = entry.contentRect.width;
        }
      }
    });

    observerRef.current.observe(element);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [ref]);

  return widthRef;
}

export const ScrollVelocity = ({
  scrollContainerRef,
  texts = [],
  velocity = 100,
  className = '',
  damping = 50,
  stiffness = 400,
  numCopies = 6,
  velocityMapping = { input: [0, 1000], output: [0, 5] },
  parallaxClassName,
  scrollerClassName,
  parallaxStyle,
  scrollerStyle
}) => {
  function VelocityText({
    children,
    baseVelocity = velocity,
    scrollContainerRef,
    className = '',
    damping,
    stiffness,
    numCopies,
    velocityMapping,
    parallaxClassName,
    scrollerClassName,
    parallaxStyle,
    scrollerStyle
  }) {
    const baseX = useMotionValue(0);
    const scrollOptions = scrollContainerRef ? { container: scrollContainerRef } : {};
    const { scrollY } = useScroll(scrollOptions);
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
      damping: damping ?? 50,
      stiffness: stiffness ?? 400
    });
    const velocityFactor = useTransform(
      smoothVelocity,
      velocityMapping?.input || [0, 1000],
      velocityMapping?.output || [0, 5],
      { clamp: false }
    );

    const copyRef = useRef(null);
    const copyWidthRef = useElementWidth(copyRef);

    function wrap(min, max, v) {
      const range = max - min;
      const mod = (((v - min) % range) + range) % range;
      return mod + min;
    }

    // Transform uses the ref value - no DOM reads here
    const x = useTransform(baseX, v => {
      const width = copyWidthRef.current;
      if (width === 0) return '0px';
      return `${wrap(-width, 0, v)}px`;
    });

    const directionFactor = useRef(1);
    
    // Animation loop is completely "blind" to DOM - only uses refs and motion values
    useAnimationFrame((t, delta) => {
      // NO DOM READS HERE - only math operations
      let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

      const velocity = velocityFactor.get();
      if (velocity < 0) {
        directionFactor.current = -1;
      } else if (velocity > 0) {
        directionFactor.current = 1;
      }

      moveBy += directionFactor.current * moveBy * velocity;
      
      // Only set motion values - this is GPU-accelerated
      baseX.set(baseX.get() + moveBy);
    });

    const spans = [];
    for (let i = 0; i < (numCopies ?? 1); i++) {
      spans.push(
        <span className={`flex-shrink-0 ${className}`} key={i} ref={i === 0 ? copyRef : null}>
          {children}
        </span>
      );
    }

    return (
      <div className={`${parallaxClassName} relative overflow-hidden`} style={parallaxStyle}>
        <motion.div
          className={`${scrollerClassName} flex whitespace-nowrap text-center font-sans text-4xl font-bold tracking-[-0.02em] drop-shadow md:text-[5rem] md:leading-[5rem]`}
          style={{ x, willChange: 'transform', ...scrollerStyle }}
        >
          {spans}
        </motion.div>
      </div>
    );
  }

  return (
    <section>
      {texts.map((text, index) => (
        <VelocityText
          key={index}
          className={className}
          baseVelocity={index % 2 !== 0 ? -velocity : velocity}
          scrollContainerRef={scrollContainerRef}
          damping={damping}
          stiffness={stiffness}
          numCopies={numCopies}
          velocityMapping={velocityMapping}
          parallaxClassName={parallaxClassName}
          scrollerClassName={scrollerClassName}
          parallaxStyle={parallaxStyle}
          scrollerStyle={scrollerStyle}
        >
          {text}&nbsp;
        </VelocityText>
      ))}
    </section>
  );
};

export default ScrollVelocity;
