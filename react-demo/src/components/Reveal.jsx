import { motion } from "framer-motion";

const Reveal = ({
  children,
  as = "div",
  delay = 0,
  y = 24,
  once = true,
  className = "",
}) => {
  const MotionEl = motion[as] || motion.div;
  return (
    <MotionEl
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionEl>
  );
};

export default Reveal;
