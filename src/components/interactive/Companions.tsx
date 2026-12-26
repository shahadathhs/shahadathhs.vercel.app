'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import Pet from '@/components/interactive/Pet';

/**
 * The pet is out on the first screen of Home. Further down and on other pages
 * it waits in the navbar, so it never covers text.
 */
export default function Companions() {
  const home = usePathname() === '/';
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < window.innerHeight * 0.3);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {home && atTop && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative z-[60]"
        >
          <Pet />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
