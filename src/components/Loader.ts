/**
 * ============================================================
 * PRELOADER COMPONENT
 * ============================================================
 * 
 * Animasi loading premium ala Valerian Studio.
 * Menampilkan counter persentase yang halus, lalu slide-up 
 * untuk mengungkap halaman utama.
 * ============================================================
 */

export function initLoader(): void {
  const loader = document.getElementById('page-loader');
  const counter = document.getElementById('loader-num');
  
  if (!loader || !counter) return;

  // Kunci scroll body selama loading screen aktif
  document.body.style.overflow = 'hidden';
  // Pastikan window di posisi paling atas
  window.scrollTo(0, 0);

  let progress = 0;
  const duration = 2500; // Durasi animasi fake loading: 2.5 detik
  let startTime: number | null = null;

  function updateLoader(currentTime: number) {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progressRaw = Math.min(elapsed / duration, 1);
    
    // Custom easing: easeOutExpo untuk efek melambat di akhir
    const easeProgress = progressRaw === 1 ? 1 : 1 - Math.pow(2, -10 * progressRaw);
    
    progress = Math.floor(easeProgress * 100);
    counter!.textContent = progress.toString();

    if (progressRaw < 1) {
      requestAnimationFrame(updateLoader);
    } else {
      // Pastikan mencapai tepat 100%
      counter!.textContent = '100';
      
      // Tunggu sejenak di angka 100 sebelum slide up
      setTimeout(() => {
        loader!.classList.add('hidden');
        
        // Kembalikan scroll pada body
        document.body.style.overflow = '';
        
        // Hapus elemen preloader dari DOM setelah animasi slide-up selesai (1.2s)
        setTimeout(() => {
          loader!.remove();
        }, 1200);
      }, 400);
    }
  }

  // Mulai animasi
  requestAnimationFrame(updateLoader);
}
