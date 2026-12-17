'use client';

import { useEffect } from 'react';
import { startMotionKit } from '@/lib/linea-motion/kit';
import { startScenes } from '@/lib/linea-motion/scenes';

// Starts the page scripts once, after hydration, in the HTML version's order.
// The guard keeps React's development double run (Strict Mode) from adding every listener twice.
let started = false;

export default function Motion() {
  useEffect(() => {
    if (started) return;
    started = true;
    startMotionKit();
    startScenes();
  }, []);
  return null;
}
