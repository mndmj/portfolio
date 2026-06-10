/**
 * ============================================================
 * GLASS CARD COMPONENT (Reusable)
 * ============================================================
 * 
 * Komponen kartu dengan efek glassmorphism.
 * Digunakan sebagai wrapper untuk skill cards, project cards, dll.
 * 
 * @example
 * ```ts
 * const card = createGlassCard('<h3>Title</h3><p>Content</p>', 'my-card');
 * ```
 * ============================================================
 */

/**
 * Membuat kartu glass morphism reusable.
 * @param innerHTML - Konten HTML di dalam kartu
 * @param id - ID unik untuk kartu (opsional)
 * @param extraClass - Class tambahan (opsional)
 * @returns HTMLDivElement
 */
export function createGlassCard(
  innerHTML: string,
  id?: string,
  extraClass?: string,
): HTMLDivElement {
  const card = document.createElement('div');
  card.className = `glass-card hover-lift reveal p-8${extraClass ? ` ${extraClass}` : ''}`;
  if (id) card.id = id;
  card.innerHTML = innerHTML;
  return card;
}
