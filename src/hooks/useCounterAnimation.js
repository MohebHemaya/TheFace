import { useEffect, useState, useRef } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';

export function useCounterAnimation(endValue, duration = 2) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    duration: duration * 1000,
    bounce: 0,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(endValue);
    }
  }, [isInView, endValue, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setCount(Math.floor(latest));
    });
  }, [springValue]);

  return { ref, count };
}
