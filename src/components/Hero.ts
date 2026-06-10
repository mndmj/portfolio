/**
 * ============================================================
 * HERO COMPONENT
 * ============================================================
 * 
 * Redesigned hero section inspired by fromanother.love:
 * - Full-viewport centered layout
 * - Large, bold typographic statement
 * - Organic glowing abstract background element
 * - Noise grain texture overlay for premium feel
 * - Minimal, editorial aesthetic
 * 
 * @example
 * ```ts
 * import { createHero } from './components/Hero';
 * app.appendChild(createHero());
 * ```
 * ============================================================
 */

/**
 * Membuat komponen Hero Section.
 * Layout centered, typographic-driven, dengan efek glow organik.
 * @returns HTMLElement — elemen <section>
 */
export function createHero(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'min-h-screen flex flex-col items-center justify-center relative overflow-hidden noise-overlay';
  section.id = 'hero';

  section.innerHTML = `
    <!-- Organic glow background -->
    <div class="absolute top-1/2 left-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.25)_0%,rgba(34,197,94,0.15)_40%,transparent_70%)] animate-hero-glow pointer-events-none" aria-hidden="true"></div>
    <div class="absolute top-1/2 left-1/2 w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full border border-white/[0.03] animate-hero-rotate pointer-events-none" aria-hidden="true"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full border border-white/[0.05] pointer-events-none" aria-hidden="true" style="animation: heroRotate 30s linear infinite reverse;"></div>

    <!-- Side indicator -->
    <div class="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3 z-[2] animate-[fadeInUp_0.8s_ease-out_1s_forwards] opacity-0">
      <div class="w-[1px] h-12 bg-gradient-to-b from-transparent to-white/20"></div>
      <span class="font-mono text-[10px] text-white/30 tracking-widest [writing-mode:vertical-lr] rotate-180">SCROLL</span>
      <div class="w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent"></div>
    </div>

    <!-- Main content -->
    <div class="relative z-[2] text-center px-6 max-w-[1100px] mx-auto flex flex-col items-center">
      
      <!-- Eyebrow -->
      <div class="inline-flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full text-xs font-mono text-white/50 tracking-[0.15em] uppercase mb-10 animate-[fadeInDown_0.8s_ease-out_forwards] opacity-0" id="hero-badge">
        <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
        Available for projects
      </div>

      <!-- Main Heading -->
      <h1 class="text-[clamp(2.8rem,8vw,7.5rem)] font-black leading-[0.95] tracking-[-0.04em] mb-8 animate-[fadeInUp_1s_cubic-bezier(0.16,1,0.3,1)_0.15s_forwards] opacity-0 text-[#f0f0f5]" id="hero-title">
        Crafting<br/>
        <span class="gradient-text">Digital</span>
        Experiences
      </h1>

      <!-- Subtitle -->
      <p class="text-base md:text-lg text-white/40 max-w-[520px] mx-auto leading-relaxed mb-12 animate-[fadeInUp_1s_cubic-bezier(0.16,1,0.3,1)_0.35s_forwards] opacity-0" id="hero-subtitle">
        Hi, I'm <strong class="text-white/70">Muhammad Nasrullah</strong> — a creative developer 
        who builds modern, performant, and delightful web experiences.
      </p>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 items-center animate-[fadeInUp_1s_cubic-bezier(0.16,1,0.3,1)_0.55s_forwards] opacity-0" id="hero-actions">
        <a href="#projects" class="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white/[0.07] border border-white/10 text-sm font-medium text-white/80 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:text-white hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]" id="hero-cta-projects">
          View Projects
          <span class="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
        <a href="#contact" class="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white/40 transition-all duration-300 hover:text-white/80" id="hero-cta-contact">
          Get In Touch
        </a>
      </div>
    </div>

    <!-- Bottom role tags -->
    <div class="absolute bottom-8 left-0 right-0 z-[2] flex justify-center">
      <div class="flex items-center gap-6 text-[10px] md:text-xs font-mono tracking-[0.2em] uppercase text-white/20 animate-[fadeInUp_0.8s_ease-out_0.8s_forwards] opacity-0">
        <span>Developer</span>
        <span class="w-1 h-1 rounded-full bg-purple-500/50"></span>
        <span>Designer</span>
        <span class="w-1 h-1 rounded-full bg-green-500/50"></span>
        <span>Creator</span>
      </div>
    </div>
  `;

  // Smooth scroll for CTA buttons
  section.querySelectorAll('a[href^="#"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const href = (btn as HTMLAnchorElement).getAttribute('href');
      if (href) {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  return section;
}
