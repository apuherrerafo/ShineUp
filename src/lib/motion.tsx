"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const DEFAULT_DURATION = 0.45;
const DEFAULT_STAGGER = 0.08;

type MotionWrapperProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof typeof motion;
};

/** Fade in when in view. Respects prefers-reduced-motion. */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = DEFAULT_DURATION,
  once = true,
  margin = "0px 0px -80px 0px",
}: MotionWrapperProps & {
  delay?: number;
  duration?: number;
  once?: boolean;
  margin?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Slide up when in view. For below-fold content. */
export function SlideUp({
  children,
  className,
  delay = 0,
  duration = DEFAULT_DURATION,
  once = true,
  margin = "0px 0px -80px 0px",
}: MotionWrapperProps & {
  delay?: number;
  duration?: number;
  once?: boolean;
  margin?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Container that staggers its direct children with slide-up. */
export function StaggerSlideUp({
  children,
  className,
  staggerDelay = DEFAULT_STAGGER,
  duration = DEFAULT_DURATION,
  once = true,
  margin = "0px 0px -60px 0px",
}: MotionWrapperProps & {
  staggerDelay?: number;
  duration?: number;
  once?: boolean;
  margin?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} className={className}>
      {React.Children.map(children, (child, i) => (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration, delay: i * staggerDelay }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

/** Fade in with optional stagger for a list of items (e.g. trust badges). */
export function StaggerFadeIn({
  children,
  className,
  staggerDelay = 0.1,
  duration = 0.4,
}: MotionWrapperProps & { staggerDelay?: number; duration?: number }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={className}>
      {React.Children.map(children, (child, i) => (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration, delay: i * staggerDelay }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

/** Staggered fade when in view (for below-fold groups e.g. area pills). */
export function StaggerFadeInView({
  children,
  className,
  staggerDelay = 0.05,
  duration = 0.4,
  once = true,
  margin = "0px 0px -60px 0px",
}: MotionWrapperProps & {
  staggerDelay?: number;
  duration?: number;
  once?: boolean;
  margin?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, i) => (
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration, delay: i * staggerDelay }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

/** Above-fold fade (no inView — animates on mount). Use only for hero. */
export function FadeInMount({
  children,
  className,
  delay = 0,
  duration = 0.4,
}: MotionWrapperProps & { delay?: number; duration?: number }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  );
}
