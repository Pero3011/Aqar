import { motion } from "framer-motion";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const motionTags = {
  div: motion.div,
  header: motion.header,
  section: motion.section,
  article: motion.article,
  ul: motion.ul,
  li: motion.li,
};

/**
 * Staggered entrance container for pages or nested grids.
 */
export function StaggerContainer({
  children,
  className = "",
  stagger = 0.08,
  delay = 0,
  as = "div",
}) {
  const Component = motionTags[as] ?? motion.div;

  return (
    <Component
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * Animated child item that fades and slides up inside a StaggerContainer.
 */
export function FadeInItem({
  children,
  className = "",
  y = 16,
  duration = 0.45,
  as = "div",
}) {
  const Component = motionTags[as] ?? motion.div;

  return (
    <Component
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration,
            ease: EASE_OUT_EXPO,
          },
        },
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
