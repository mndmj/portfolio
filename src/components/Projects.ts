/**
 * ============================================================
 * PROJECTS SECTION COMPONENT
 * ============================================================
 *
 * Menampilkan grid proyek portfolio dengan gambar, deskripsi,
 * tech stack badges, dan link.
 *
 * @example
 * ```ts
 * import { createProjects } from './components/Projects';
 * app.appendChild(createProjects());
 * ```
 * ============================================================
 */

import { PROJECTS } from '../data';
import { createSectionHeader } from './SectionHeader';
import { createGlassCard } from './GlassCard';

/**
 * Membuat section Projects lengkap.
 * @returns HTMLElement - elemen <section>
 */
export function createProjects(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'py-24 relative';
  section.id = 'projects';

  const container = document.createElement('div');
  container.className = 'w-full max-w-[1200px] mx-auto px-6';

  container.appendChild(
    createSectionHeader(
      '// My Work',
      'Featured <span class="gradient-text">Projects</span>',
      'A curated selection of recent projects showcasing my approach to design and development.',
    ),
  );

  const grid = document.createElement('div');
  grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8';

  PROJECTS.forEach((project, index) => {
    const techHtml = project.tech
      .map((t) => `<span class="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20">${t}</span>`)
      .join('');

    const cardContent = `
      <div class="w-full h-[200px] rounded-xl mb-6 overflow-hidden bg-[#050508] border border-white/10">
        <img
          src="${project.image}"
          alt="${project.imageAlt}"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <h3 class="text-xl font-bold mb-2">${project.title}</h3>
      <p class="text-sm text-[#a0a0b8] mb-4 leading-relaxed">${project.description}</p>
      <div class="flex justify-between items-center mt-auto">
        <div class="flex flex-wrap gap-2">${techHtml}</div>
        <a href="${project.link || '#'}" class="text-purple-400 font-semibold text-sm flex items-center gap-1 transition-colors hover:text-green-400" id="project-link-${index}">
          View &rarr;
        </a>
      </div>
    `;

    const card = createGlassCard(cardContent, `project-card-${index}`, 'flex flex-col h-full group');
    card.style.transitionDelay = `${index * 0.15}s`;
    grid.appendChild(card);
  });

  container.appendChild(grid);
  section.appendChild(container);
  return section;
}
