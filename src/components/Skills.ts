/**
 * ============================================================
 * SKILLS SECTION COMPONENT
 * ============================================================
 * 
 * Menampilkan grid kartu keahlian dengan ikon, deskripsi, dan tags.
 * Menggunakan GlassCard dan SectionHeader sebagai sub-komponen.
 * 
 * @example
 * ```ts
 * import { createSkills } from './components/Skills';
 * app.appendChild(createSkills());
 * ```
 * ============================================================
 */

import { SKILLS } from '../data';
import { createSectionHeader } from './SectionHeader';
import { createGlassCard } from './GlassCard';

/**
 * Membuat section Skills lengkap.
 * @returns HTMLElement — elemen <section>
 */
export function createSkills(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'py-24 relative';
  section.id = 'skills';

  // Container
  const container = document.createElement('div');
  container.className = 'w-full max-w-[1200px] mx-auto px-6';

  // Header
  container.appendChild(
    createSectionHeader(
      '// My Skills',
      'What I <span class="gradient-text">Bring</span> to the Table',
      'A diverse toolkit of modern technologies and methodologies to build exceptional digital products.',
    ),
  );

  // Grid
  const grid = document.createElement('div');
  grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

  SKILLS.forEach((skill, index) => {
    const tagsHtml = skill.tags
      .map((tag) => `<span class="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20">${tag}</span>`)
      .join('');

    const cardContent = `
      <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/15 to-green-500/15 flex items-center justify-center text-2xl mb-4">${skill.icon}</div>
      <h3 class="text-xl font-bold mb-2">${skill.title}</h3>
      <p class="text-sm text-[#a0a0b8] mb-4">${skill.description}</p>
      <div class="flex flex-wrap gap-2">${tagsHtml}</div>
    `;

    const card = createGlassCard(cardContent, `skill-card-${index}`);
    // Staggered animation delay
    card.style.transitionDelay = `${index * 0.1}s`;
    grid.appendChild(card);
  });

  container.appendChild(grid);
  section.appendChild(container);
  return section;
}
