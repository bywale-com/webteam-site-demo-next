import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const portalJs = fs.readFileSync(
  path.resolve(__dirname, '../../webteam_site_demo/portal.js'),
  'utf8'
);
// Drop header comment + Lenis/GSAP bootstrap (lines 1–22); keep from NAVBAR onward.
const lines = portalJs.split('\n');
const startIdx = lines.findIndex((l) => l.includes('// ── NAVBAR'));
const body = lines.slice(startIdx).join('\n');

const out = `'use client';

import { useEffect } from 'react';

export default function Animations() {
  useEffect(() => {
    let cancelled = false;
    let lenisInst = null;
    let gsapRef = null;
    let STRef = null;

    (async () => {
      const LenisMod = await import('@studio-freight/lenis');
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled) return;

      const Lenis = LenisMod.default;
      gsapRef = gsap;
      STRef = ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.8,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 2.0,
        infinite: false,
      });
      lenisInst = lenis;

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
      window._lenis = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);

${body.replace(/^/gm, '      ')}
    })();

    return () => {
      cancelled = true;
      try {
        STRef?.getAll?.().forEach((st) => st.kill());
      } catch (_) {}
      try {
        gsapRef?.globalTimeline?.clear();
      } catch (_) {}
      try {
        lenisInst?.destroy?.();
      } catch (_) {}
      try {
        delete window._lenis;
      } catch (_) {}
    };
  }, []);

  return null;
}
`;

const outPath = path.resolve(__dirname, '../components/Animations.jsx');
fs.writeFileSync(outPath, out, 'utf8');
console.log('Wrote', outPath);
