import { motion, useReducedMotion } from 'motion/react';

const AnimateOnLoad = ({
  children,
  className = '',
  from = { opacity: 0, y: 20 },
  to = { opacity: 1, x: 0, y: 0 },
  duration = 0.6,
  delay = 0,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : from}
      animate={to}
      transition={{ duration, delay, ease: [0.215, 0.61, 0.355, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default AnimateOnLoad;
