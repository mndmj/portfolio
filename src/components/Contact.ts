/**
 * ============================================================
 * CONTACT SECTION COMPONENT
 * ============================================================
 * 
 * Section CTA untuk menghubungi developer.
 * Menampilkan pesan ajakan dan link sosial media.
 * 
 * @example
 * ```ts
 * import { createContact } from './components/Contact';
 * app.appendChild(createContact());
 * ```
 * ============================================================
 */

import { CONTACT_LINKS } from '../data';

/**
 * Membuat section Contact lengkap.
 * @returns HTMLElement — elemen <section>
 */
export function createContact(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'py-24 relative';
  section.id = 'contact';

  const container = document.createElement('div');
  container.className = 'w-full max-w-[1200px] mx-auto px-6';

  const wrapper = document.createElement('div');
  wrapper.className = 'max-w-[700px] mx-auto text-center reveal';

  const card = document.createElement('div');
  card.className = 'glass-card p-8 md:p-12';
  card.id = 'contact-card';

  // Links HTML
  const linksHtml = CONTACT_LINKS.map(
    (link, i) =>
      `<a href="${link.href}" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#12121e]/60 border border-white/10 text-[#f0f0f5] font-medium text-sm transition-all backdrop-blur-xl hover:border-purple-500 hover:bg-purple-500/10 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]" id="contact-link-${i}" target="_blank" rel="noopener noreferrer">
        ${link.icon} ${link.label}
      </a>`,
  ).join('');

  card.innerHTML = `
    <h2 class="text-4xl font-extrabold mb-4 text-[#f0f0f5]">
      Let's Build Something <span class="gradient-text">Amazing</span>
    </h2>
    <p class="text-lg text-[#a0a0b8] mb-8">
      Have a project in mind or just want to say hello? I'm always open to 
      discussing new opportunities, creative ideas, or ways to bring your vision to life.
    </p>
    <div class="flex justify-center gap-4 flex-wrap">${linksHtml}</div>
  `;

  wrapper.appendChild(card);
  container.appendChild(wrapper);
  section.appendChild(container);
  return section;
}
