import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

const GlassCard = ({
  children,
  className = '',
  hover = true,
  onClick,
  gradient = false,
  delay = 0,
  animate = true,
}) => {
  const { darkMode } = useApp();

  const baseClass = darkMode
    ? 'bg-gray-800/80 backdrop-blur-xl border border-white/10 shadow-xl'
    : 'bg-white/80 backdrop-blur-xl border border-white/60 shadow-lg';

  const gradientClass = gradient
    ? darkMode
      ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-white/10'
      : 'bg-gradient-to-br from-white to-blue-50/30 border-white/60'
    : '';

  const hoverClass = hover ? 'cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl' : '';

  const Comp = animate ? motion.div : 'div';
  const animProps = animate
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay },
      }
    : {};

  return (
    <Comp
      {...animProps}
      onClick={onClick}
      className={`rounded-2xl p-5 ${baseClass} ${gradientClass} ${hoverClass} ${className}`}
    >
      {children}
    </Comp>
  );
};

export default GlassCard;
