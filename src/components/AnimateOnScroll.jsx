import { motion, useReducedMotion } from 'motion/react';

const AnimateOnScroll = ({
  children,
  className = '',
  from = { opacity: 0, y: 50 },
  to = { opacity: 1, y: 0 },
  duration = 1.0,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : from}
      whileInView={to}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration, ease: [0.215, 0.61, 0.355, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default AnimateOnScroll;
