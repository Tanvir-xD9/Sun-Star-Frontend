// Fade-and-rise as an element scrolls into view (spread onto a motion.* element).
export const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, ease: "easeOut" },
};

// Same, staggered by position for items in a grid.
export const revealItem = (index) => ({
  ...reveal,
  transition: { duration: 0.5, ease: "easeOut", delay: (index % 4) * 0.08 },
});
