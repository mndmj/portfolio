/**
 * ============================================================
 * FOOTER COMPONENT
 * ============================================================
 * 
 * Footer sederhana dengan copyright dan credits.
 * 
 * @example
 * ```ts
 * import { createFooter } from './components/Footer';
 * app.appendChild(createFooter());
 * ```
 * ============================================================
 */

/**
 * Membuat komponen Footer.
 * @returns HTMLElement — elemen <footer>
 */
export function createFooter(): HTMLElement {
  const footer = document.createElement('footer');
  footer.className = 'py-12 border-t border-white/[0.03] bg-transparent h-fit';
  footer.style.height = 'fit-content';
  footer.id = 'footer';

  footer.innerHTML = `
    <div class="w-full max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
      <!-- Left: Copyright and Logo -->
      <div class="flex items-center gap-3">
        <span class="w-7 h-7 rounded bg-white/[0.03] border border-white/10 flex items-center justify-center text-[10px] font-mono font-bold text-white/50">MN</span>
        <p class="text-xs font-mono text-white/30 tracking-wider">
          © ${new Date().getFullYear()} MUHAMMAD NASRULLAH. ALL RIGHTS RESERVED.
        </p>
      </div>

      <!-- Right: Subtly Styled Links -->
      <div class="flex gap-6">
        <a href="https://github.com/mndmj" target="_blank" rel="noopener noreferrer" class="text-xs font-mono text-white/30 hover:text-[#f0f0f5] transition-colors tracking-widest">GITHUB</a>
        <a href="https://www.linkedin.com/in/muhammad-nasrullah-dmj-43b273227/" target="_blank" rel="noopener noreferrer" class="text-xs font-mono text-white/30 hover:text-[#f0f0f5] transition-colors tracking-widest">LINKEDIN</a>
        <a href="https://mail.google.com/mail/u/?authuser=nasrullah.03.arul@gmail.com" target="_blank" rel="noopener noreferrer" class="text-xs font-mono text-white/30 hover:text-[#f0f0f5] transition-colors tracking-widest">EMAIL</a>
      </div>
    </div>
  `;

  return footer;
}
