/**
 * ============================================================
 * TYPES & INTERFACES
 * ============================================================
 * 
 * Definisi tipe data yang digunakan di seluruh aplikasi.
 * File ini menjadi single source of truth untuk semua interfaces.
 * ============================================================
 */

/** Representasi satu item skill pada section Skills */
export interface SkillItem {
  /** Emoji atau ikon untuk kartu */
  icon: string;
  /** Judul skill */
  title: string;
  /** Deskripsi singkat skill */
  description: string;
  /** Tags teknologi terkait */
  tags: string[];
}

/** Representasi satu proyek pada section Projects */
export interface ProjectItem {
  /** Emoji ikon proyek lama (opsional, tidak dipakai di card project) */
  icon?: string;
  /** URL gambar preview proyek */
  image: string;
  /** Teks alternatif gambar preview */
  imageAlt: string;
  /** Judul proyek */
  title: string;
  /** Deskripsi proyek */
  description: string;
  /** Teknologi yang digunakan */
  tech: string[];
  /** URL link proyek (opsional) */
  link?: string;
}

/** Representasi satu stat counter */
export interface StatItem {
  /** Angka statistik (misal: "50+") */
  value: string;
  /** Label deskripsi */
  label: string;
}

/** Representasi satu link sosial media / kontak */
export interface ContactLink {
  /** Emoji ikon */
  icon: string;
  /** Label tampilan */
  label: string;
  /** URL href */
  href: string;
}

/** Konfigurasi untuk navbar link */
export interface NavLink {
  /** Label tampilan link */
  label: string;
  /** ID section tujuan (tanpa #) */
  href: string;
}
