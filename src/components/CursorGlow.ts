/**
 * ============================================================
 * CURSOR GLOW EFFECT
 * ============================================================
 * 
 * Efek glow yang mengikuti posisi cursor mouse.
 * Menambahkan kesan interaktif dan playful pada halaman.
 * Hanya aktif di desktop (> 768px).
 * 
 * @example
 * ```ts
 * import { initCursorGlow } from './components/CursorGlow';
 * initCursorGlow();
 * ```
 * ============================================================
 */

/**
 * Inisialisasi efek cursor glow.
 * Membuat elemen glow dan memperbarui posisinya sesuai gerakan mouse.
 */
export function initCursorGlow(): void {
  // Skip di mobile
  if (window.innerWidth <= 768) return;

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  let mouseX = 0;
  let mouseY = 0;
  let glowX = 0;
  let glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth follow menggunakan lerp (linear interpolation)
  const animateGlow = (): void => {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;
    requestAnimationFrame(animateGlow);
  };

  animateGlow();
}
