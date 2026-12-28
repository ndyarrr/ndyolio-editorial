/**
 * Reusable layered parallax action for Svelte 5 (zero dependencies).
 * Usage in a Svelte component:
 *   import { parallax } from '$lib/parallax.js';
 *   <h2 use:parallax={{ speed: -40 }}>SKILLS</h2>
 *
 * Offset is calculated relative to the owning section's viewport position,
 * clamped strictly to [-max, max] (default 80px), and disabled below 900px
 * or when prefers-reduced-motion: reduce is active.
 *
 * @param {HTMLElement} node
 * @param {{ speed?: number, max?: number, section?: string | HTMLElement }} [options]
 */
export function parallax(node, options = {}) {
  let speed = options.speed ?? -32;
  let max = Math.min(options.max ?? 80, 80);
  let sectionEl = resolveSection(node, options.section);

  const mqDesktop = window.matchMedia('(min-width: 900px)');
  const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId = 0;

  function resolveSection(el, customSection) {
    if (customSection instanceof HTMLElement) return customSection;
    if (typeof customSection === 'string') return el.closest(customSection);
    return el.closest('section') || el.parentElement || document.documentElement;
  }

  function reset() {
    node.style.removeProperty('--parallax-y');
    node.style.removeProperty('translate');
    node.style.willChange = '';
  }

  function apply() {
    rafId = 0;
    if (!mqDesktop.matches || mqReduced.matches || !sectionEl) {
      reset();
      return;
    }

    const rect = sectionEl.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    // Normalized progress across viewport: 0 (entering bottom) -> 1 (leaving top)
    const raw = (vh - rect.top) / (vh + rect.height);
    const clamped = Math.max(0, Math.min(1, raw));
    const centered = (clamped - 0.5) * 2; // -1..+1

    const offset = Math.max(-max, Math.min(max, centered * speed));
    node.style.willChange = 'translate';
    node.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
    node.style.translate = `0 ${offset.toFixed(2)}px`;
  }

  function schedule() {
    if (rafId) return;
    rafId = requestAnimationFrame(apply);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  mqDesktop.addEventListener?.('change', schedule);
  mqReduced.addEventListener?.('change', schedule);
  schedule();

  return {
    update(next = {}) {
      speed = next.speed ?? -32;
      max = Math.min(next.max ?? 80, 80);
      sectionEl = resolveSection(node, next.section);
      schedule();
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mqDesktop.removeEventListener?.('change', schedule);
      mqReduced.removeEventListener?.('change', schedule);
      reset();
    },
  };
}
