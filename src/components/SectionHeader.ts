/**
 * ============================================================
 * SECTION HEADER COMPONENT (Reusable)
 * ============================================================
 * 
 * Komponen header section yang dapat digunakan ulang.
 * Menampilkan label mono, judul gradient, dan deskripsi.
 * 
 * @example
 * ```ts
 * import { createSectionHeader } from './components/SectionHeader';
 * section.appendChild(createSectionHeader('Skills', 'What I Do', 'Desc...'));
 * ```
 * ============================================================
 */

/**
 * Membuat header untuk setiap section.
 * @param label - Label kecil di atas judul (misal: "Skills")
 * @param title - Judul utama section
 * @param description - Deskripsi singkat section
 * @returns HTMLDivElement
 */
export function createSectionHeader(
  label: string,
  title: string,
  description: string,
): HTMLDivElement {
  const header = document.createElement('div');
  header.className = 'text-center mb-16 reveal';

  header.innerHTML = `
    <p class="font-mono text-sm font-medium text-purple-400 uppercase tracking-[0.1em] mb-3">${label}</p>
    <h2 class="text-4xl md:text-5xl font-extrabold mb-4 text-[#f0f0f5]">
      ${title}
    </h2>
    <p class="text-lg text-[#a0a0b8] max-w-[600px] mx-auto">${description}</p>
  `;

  return header;
}
