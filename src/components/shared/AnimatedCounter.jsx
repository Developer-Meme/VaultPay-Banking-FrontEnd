import { useState, useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function AnimatedCounter({ value, prefix = 'KSh ', decimals = 2, duration = 1.5 }) {
  const spring = useSpring(0, { duration: duration * 1000 });
  const display = useTransform(spring, (v) => `${prefix}${v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`);
  const [displayVal, setDisplayVal] = useState(`${prefix}0.00`);

  useEffect(() => {
    spring.set(value);
    const unsubscribe = display.on('change', (v) => setDisplayVal(v));
    return unsubscribe;
  }, [value, spring, display]);

  return <span>{displayVal}</span>;
}