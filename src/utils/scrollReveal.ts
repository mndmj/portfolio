/**
 * ============================================================
 * SCROLL REVEAL UTILITY
 * ============================================================
 * 
 * Utility untuk mengaktifkan animasi reveal saat elemen
 * masuk ke viewport menggunakan IntersectionObserver.
 * 
 * Cara kerja:
 * 1. Cari semua elemen dengan class `.reveal`
 * 2. Observe setiap elemen dengan IntersectionObserver
 * 3. Tambahkan class `.revealed` saat elemen terlihat
 * 
 * @example
 * ```ts
 * import { initScrollReveal } from './utils/scrollReveal';
 * initScrollReveal(); // panggil setelah DOM siap
 * ```
 * ============================================================
 */

/**
 * Inisialisasi scroll reveal untuk semua elemen `.reveal`.
 * Elemen akan mendapat class `.revealed` saat masuk viewport.
 * @param threshold - Persentase elemen yang harus terlihat (0-1). Default: 0.1
 */
export function initScrollReveal(threshold: number = 0.1): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Unobserve setelah revealed (satu kali saja)
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold },
  );

  // Observe semua elemen dengan class .reveal
  document.querySelectorAll('.reveal').forEach((el) => {
    observer.observe(el);
  });
}
