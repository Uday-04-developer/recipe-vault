import { motion, useReducedMotion } from 'motion/react';

const FreeSplitText = ({
  text,
  className = '',
  tag: Tag = 'p',
  delay = 50,
  duration = 1.6,
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  splitBy = 'words',
}) => {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[Tag] || motion.p;
  const safeText = text == null ? '' : String(text);
  const parts = splitBy === 'words' ? safeText.split(' ') : safeText.split('');

  return (
    <MotionTag
      className={className}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ amount: 0.1 }}
      aria-label={safeText}
    >
      {parts.map((part, index) => (
        <motion.span
          key={index}
          className="split-part"
          aria-hidden="true"
          style={{ display: 'inline-block' }}
          variants={{ hidden: from, visible: to }}
          transition={{
            duration,
            ease: [0.215, 0.61, 0.355, 1],
            delay: (index * delay) / 1000,
          }}
        >
          {part === ' ' ? '\u00A0' : part}
          {splitBy === 'words' ? '\u00A0' : ''}
        </motion.span>
      ))}
    </MotionTag>
  );
};

export default FreeSplitText;
