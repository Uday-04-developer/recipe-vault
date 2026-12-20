import { useEffect, useRef } from 'react';
import { animate } from 'motion';
import { unsplashSrcSet } from '@/lib/imageUtils';

const ImageTrail = ({ items = [] }) => {
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const currentIndexRef = useRef(0);
  const animationsRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current || items.length === 0) return;

    let lastMousePos = { x: 0, y: 0 };
    let mousePos = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      mousePos = { x: e.clientX, y: e.clientY };
    };

    let rafId;
    const animateImages = () => {
      const dx = mousePos.x - lastMousePos.x;
      const dy = mousePos.y - lastMousePos.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 50) {
        const index = currentIndexRef.current;
        const img = imagesRef.current[index];

        if (img) {
          animationsRef.current[index]?.forEach((animation) => animation.stop());

          // Position with left/top so the scale animation cannot move the image.
          img.style.left = `${mousePos.x}px`;
          img.style.top = `${mousePos.y}px`;
          img.style.transform = 'translate(-50%, -50%) scale(0)';
          img.style.opacity = '1';

          const scaleAnimation = animate(
            img,
            {
              transform: [
                'translate(-50%, -50%) scale(0)',
                'translate(-50%, -50%) scale(1)',
                'translate(-50%, -50%) scale(0.8)',
              ],
            },
            {
              duration: 0.9,
              times: [0, 0.4 / 0.9, 1],
              ease: ['easeOut', 'easeIn'],
            }
          );

          const fadeAnimation = animate(
            img,
            { opacity: [1, 1, 0] },
            {
              duration: 0.9,
              times: [0, 0.3 / 0.9, 1],
              ease: ['linear', 'easeIn'],
            }
          );

          animationsRef.current[index] = [scaleAnimation, fadeAnimation];
          currentIndexRef.current = (index + 1) % items.length;
        }

        lastMousePos = { ...mousePos };
      }

      rafId = requestAnimationFrame(animateImages);
    };

    window.addEventListener('mousemove', handleMouseMove);
    rafId = requestAnimationFrame(animateImages);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
      animationsRef.current.forEach((animations) => animations?.forEach((animation) => animation.stop()));
    };
  }, [items]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {items.map((src, index) => (
        <img
          key={index}
          ref={(el) => (imagesRef.current[index] = el)}
          src={src}
          srcSet={unsplashSrcSet(src, [200, 400])}
          sizes="102px"
          width="102"
          height="105"
          alt=""
          className="absolute left-0 top-0 pointer-events-none rounded-xl shadow-2xl"
          style={{
            width: '102px',
            height: '105px',
            objectFit: 'cover',
            transform: 'translate(-50%, -50%)',
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
};

export default ImageTrail;
