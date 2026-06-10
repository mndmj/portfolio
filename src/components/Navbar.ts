/**
 * ============================================================
 * NAVBAR COMPONENT
 * ============================================================
 * 
 * Komponen navigasi utama dengan efek glass morphism.
 * 
 * Fitur:
 * - Glass blur background saat scroll
 * - Smooth scroll ke section
 * - Mobile hamburger menu
 * - Animasi scroll-aware (shrink saat scroll ke bawah)
 * 
 * @example
 * ```ts
 * import { createNavbar } from './components/Navbar';
 * document.body.prepend(createNavbar());
 * ```
 * ============================================================
 */

import type { NavLink } from '../types';
import { NAV_LINKS } from '../data';

/**
 * Membuat satu elemen nav link.
 * @param link - Data link navigasi
 * @param isMobile - Menentukan style mobile/desktop
 * @returns HTMLAnchorElement
 */
function createNavLink(link: NavLink, isMobile = false): HTMLAnchorElement {
  const a = document.createElement('a');
  a.href = `#${link.href}`;
  
  if (isMobile) {
    a.className = 'text-2xl font-semibold text-[#f0f0f5]';
    a.textContent = link.label;
  } else {
    a.className = 'text-sm font-medium text-[#a0a0b8] relative py-1 transition-colors hover:text-[#f0f0f5] group';
    a.innerHTML = `${link.label}<span class="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-gradient-to-br from-purple-500 to-green-500 rounded-full transition-all duration-300 group-hover:w-full"></span>`;
  }
  
  a.id = `nav-link-${link.href}`;

  // Smooth scroll behavior
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(link.href);
    target?.scrollIntoView({ behavior: 'smooth' });

    // Tutup mobile menu jika terbuka
    document.getElementById('navbar-mobile-menu')?.classList.remove('open');
  });

  return a;
}

/**
 * Membuat komponen Navbar lengkap.
 * @returns HTMLElement
 */
export function createNavbar(): HTMLElement {
  const nav = document.createElement('nav');
  // fixed, top, left, right, z-sticky, glass, flex
  nav.className = 'fixed top-0 left-0 right-0 z-[20] py-4 bg-[#050508]/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300 animate-[fadeInDown_0.6s_ease-out] [&.scrolled]:py-3 [&.scrolled]:bg-[#050508]/95';
  nav.id = 'main-navbar';

  nav.innerHTML = `
    <div class="w-full max-w-[1200px] mx-auto px-6 flex items-center justify-between">
      <a href="#" class="font-mono text-xl font-bold flex items-center gap-2" id="navbar-logo">
        <span class="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-green-500 flex items-center justify-center text-sm font-extrabold text-white">MN</span>
        <span>muhammad<span class="gradient-text">nasrullah</span></span>
      </a>
      <div class="hidden md:flex gap-8 items-center" id="navbar-links"></div>
      <button class="md:hidden flex flex-col gap-[5px] p-2" id="navbar-hamburger" aria-label="Open menu">
        <span class="block w-6 h-[2px] bg-[#f0f0f5] rounded-full transition-all"></span>
        <span class="block w-6 h-[2px] bg-[#f0f0f5] rounded-full transition-all"></span>
        <span class="block w-6 h-[2px] bg-[#f0f0f5] rounded-full transition-all"></span>
      </button>
    </div>
    <div class="hidden fixed inset-0 bg-[#050508]/98 backdrop-blur-xl z-[40] flex-col items-center justify-center gap-8 [&.open]:flex" id="navbar-mobile-menu">
      <button class="absolute top-6 right-6 text-2xl text-[#a0a0b8]" id="navbar-mobile-close" aria-label="Close menu">✕</button>
    </div>
  `;

  // Tambahkan links ke desktop nav
  const linksContainer = nav.querySelector('#navbar-links')!;
  NAV_LINKS.forEach((link) => {
    linksContainer.appendChild(createNavLink(link));
  });

  // Tambahkan CTA button
  const cta = document.createElement('a');
  cta.href = '#contact';
  cta.className = 'px-5 py-2 rounded-full bg-gradient-to-br from-purple-500 to-green-500 text-white font-semibold text-sm transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] relative overflow-hidden';
  cta.textContent = "Let's Talk";
  cta.id = 'navbar-cta';
  cta.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });
  linksContainer.appendChild(cta);

  // Tambahkan mobile menu links
  const mobileMenu = nav.querySelector('#navbar-mobile-menu')!;
  NAV_LINKS.forEach((link) => {
    mobileMenu.appendChild(createNavLink(link, true));
  });

  return nav;
}

/**
 * Inisialisasi event listeners untuk Navbar.
 * Panggil setelah navbar di-mount ke DOM.
 * - Scroll listener untuk efek shrink
 * - Hamburger toggle untuk mobile menu
 */
export function initNavbar(): void {
  // Scroll effect — tambahkan class 'scrolled' saat scroll > 50px
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-navbar');
    if (nav) {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    }
  });

  // Hamburger menu toggle
  const hamburger = document.getElementById('navbar-hamburger');
  const mobileMenu = document.getElementById('navbar-mobile-menu');
  const mobileClose = document.getElementById('navbar-mobile-close');

  hamburger?.addEventListener('click', () => {
    mobileMenu?.classList.add('open');
  });

  mobileClose?.addEventListener('click', () => {
    mobileMenu?.classList.remove('open');
  });
}
