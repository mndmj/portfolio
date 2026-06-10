/**
 * ============================================================
 * MAIN ENTRY POINT
 * ============================================================
 * 
 * File utama yang menginisialisasi seluruh aplikasi portfolio.
 * 
 * Alur:
 * 1. Import styles (variables → base → animations → components)
 * 2. Import semua komponen
 * 3. Mount komponen ke DOM secara berurutan
 * 4. Inisialisasi interaksi (navbar, particles, cursor glow, scroll reveal)
 * 
 * Untuk menambahkan section baru:
 * 1. Buat komponen baru di src/components/
 * 2. Import di sini
 * 3. Tambahkan ke DOM di dalam fungsi mountApp()
 * ============================================================
 */

// ── Styles ───────────────────────────────────────
import './style.css';

// ── Components ───────────────────────────────────
import { createNavbar, initNavbar } from './components/Navbar';
import { createHero } from './components/Hero';
import { createSkills } from './components/Skills';
import { createProjects } from './components/Projects';
import { createStats } from './components/Stats';
import { createContact } from './components/Contact';
import { createFooter } from './components/Footer';

// ── Interactive Effects ──────────────────────────
import { initParticles } from './components/Particles';
import { initCursorGlow } from './components/CursorGlow';
import { initScrollReveal } from './utils/scrollReveal';
import { initLoader } from './components/Loader';

/**
 * Mount semua komponen ke #app container.
 * Komponen di-mount secara berurutan sesuai layout halaman.
 */
function mountApp(): void {
  const app = document.querySelector<HTMLDivElement>('#app');
  if (!app) {
    console.error('❌ #app element not found!');
    return;
  }

  // Kosongkan konten default
  app.innerHTML = '';

  // Mount komponen secara berurutan
  app.appendChild(createNavbar());
  app.appendChild(createHero());
  app.appendChild(createStats());
  app.appendChild(createSkills());
  app.appendChild(createProjects());
  app.appendChild(createContact());
  app.appendChild(createFooter());

  // Inisialisasi interaksi setelah semua komponen di-mount
  initLoader();
  initNavbar();
  initParticles();
  initCursorGlow();

  // Scroll reveal perlu sedikit delay agar DOM selesai render
  requestAnimationFrame(() => {
    initScrollReveal();
  });
}

// ── Jalankan saat DOM ready atau jika sudah ready (untuk Vite HMR) ──
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
