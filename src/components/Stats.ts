/**
 * ============================================================
 * STATS SECTION COMPONENT
 * ============================================================
 * 
 * Menampilkan statistik portofolio dalam grid 4 kolom.
 * Angka ditampilkan dengan gradient text dan animasi counter.
 * 
 * @example
 * ```ts
 * import { createStats } from './components/Stats';
 * app.appendChild(createStats());
 * ```
 * ============================================================
 */

import { STATS } from '../data';
import { createGlassCard } from './GlassCard';

/**
 * Membuat section Stats lengkap.
 * @returns HTMLElement — elemen <section>
 */
export function createStats(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'py-16 relative overflow-hidden';
  section.id = 'stats';

  const container = document.createElement('div');
  container.className = 'w-full max-w-[1200px] mx-auto px-6';

  const grid = document.createElement('div');
  grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6';

  STATS.forEach((stat, index) => {
    const cardContent = `
      <div class="text-5xl font-black bg-gradient-to-br from-purple-500 to-green-500 bg-clip-text text-transparent mb-2">${stat.value}</div>
      <div class="text-sm text-[#a0a0b8] font-medium">${stat.label}</div>
    `;
    const card = createGlassCard(cardContent, `stat-card-${index}`, 'text-center');
    card.style.transitionDelay = `${index * 0.1}s`;
    grid.appendChild(card);
  });

  container.appendChild(grid);
  section.appendChild(container);
  return section;
}
