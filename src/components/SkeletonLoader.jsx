import { useState } from 'react';
import { motion } from 'framer-motion';

const SkeletonLoader = ({ 
  width = '100%', 
  height = '20px', 
  borderRadius = '8px',
  className = '' 
}) => {
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: 'var(--color-neu-dark)',
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--color-neu-light), transparent)',
        }}
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </motion.div>
  );
};

// Image skeleton with blur-up effect
export const ImageSkeleton = ({ src, alt, className = '', ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`} {...props}>
      {!isLoaded && !isError && (
        <SkeletonLoader width="100%" height="100%" className="absolute inset-0" />
      )}
      <motion.img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsError(true)}
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        animate={{ 
          opacity: isLoaded ? 1 : 0, 
          filter: isLoaded ? 'blur(0px)' : 'blur(10px)' 
        }}
        transition={{ duration: 0.5 }}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

// Card skeleton
export const CardSkeleton = () => {
  return (
    <div className="neu-raised p-6 space-y-4">
      <SkeletonLoader height="200px" borderRadius="12px" />
      <SkeletonLoader width="60%" height="24px" />
      <SkeletonLoader width="100%" height="16px" />
      <SkeletonLoader width="80%" height="16px" />
    </div>
  );
};

export default SkeletonLoader;
