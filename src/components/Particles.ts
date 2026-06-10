/**
 * ============================================================
 * PARTICLES BACKGROUND
 * ============================================================
 * 
 * Canvas-based particle system untuk background interaktif.
 * Partikel bergerak perlahan dan terhubung dengan garis
 * saat berdekatan, menciptakan efek jaringan (network mesh).
 * 
 * Fitur:
 * - Partikel berwarna purple & green
 * - Koneksi garis antar partikel yang berdekatan
 * - Responsif terhadap resize window
 * - Performa dioptimalkan dengan requestAnimationFrame
 * 
 * @example
 * ```ts
 * import { initParticles } from './components/Particles';
 * initParticles();
 * ```
 * ============================================================
 */

/** Representasi satu partikel */
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

/** Warna partikel — campuran purple & green */
const PARTICLE_COLORS = [
  'rgba(168, 85, 247,',   // purple
  'rgba(192, 132, 252,',  // purple light
  'rgba(34, 197, 94,',    // green
  'rgba(74, 222, 128,',   // green light
];

/** Jarak maksimum untuk menggambar garis koneksi */
const CONNECTION_DISTANCE = 120;

/**
 * Inisialisasi particle canvas.
 * Membuat canvas, spawn partikel, dan mulai animation loop.
 */
export function initParticles(): void {
  const canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';

  // Fixed full-viewport background — visible across ALL sections while scrolling
  Object.assign(canvas.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
    zIndex: '0',
    pointerEvents: 'none',
  });

  // Insert as first child of body so it sits behind everything
  document.body.insertBefore(canvas, document.body.firstChild);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  // Lebih banyak partikel agar terasa hidup di seluruh halaman
  const getParticleCount = (): number => {
    if (width < 480) return 40;
    if (width < 768) return 65;
    return 90;
  };

  let particles: Particle[] = [];

  /** Buat partikel baru dengan posisi acak di seluruh viewport */
  const createParticle = (): Particle => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    radius: Math.random() * 1.8 + 0.6,
    color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    alpha: Math.random() * 0.45 + 0.15,
  });

  /** Spawn semua partikel awal */
  const spawnParticles = (): void => {
    particles = [];
    const count = getParticleCount();
    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }
  };

  /** Update posisi partikel — bounce dalam viewport */
  const update = (): void => {
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around viewport edges
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
    });
  };

  /** Gambar partikel dan garis koneksi */
  const draw = (): void => {
    ctx.clearRect(0, 0, width, height);

    // Koneksi garis antar partikel yang berdekatan
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONNECTION_DISTANCE) {
          const opacity = (1 - dist / CONNECTION_DISTANCE) * 0.12;
          ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Titik partikel
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color} ${p.alpha})`;
      ctx.fill();
    });
  };

  /** Animation loop */
  const animate = (): void => {
    update();
    draw();
    requestAnimationFrame(animate);
  };

  // Resize: update dimensi canvas
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    spawnParticles();
  });

  // Start
  spawnParticles();
  animate();
}
