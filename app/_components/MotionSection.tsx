
'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function MotionSection({
  id,
  children,
  className = '',
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`scroll-mt-24 py-20 border-b border-zinc-800/80 ${className}`}
    >
      {children}
    </motion.section>
  );
}
