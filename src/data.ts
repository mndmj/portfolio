/**
 * ============================================================
 * DATA CONSTANTS
 * ============================================================
 *
 * Semua data konten portfolio disimpan di sini.
 * Ubah file ini untuk memperbarui konten tanpa menyentuh komponen.
 * ============================================================
 */

import type { NavLink, SkillItem, ProjectItem, StatItem, ContactLink } from './types';

/** Link navigasi utama */
export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: 'hero' },
  { label: 'Skills', href: 'skills' },
  { label: 'Projects', href: 'projects' },
  { label: 'Contact', href: 'contact' },
];

/** Daftar skill / keahlian */
export const SKILLS: SkillItem[] = [
  {
    icon: '🎨',
    title: 'Frontend Development',
    description: 'Building pixel-perfect, responsive interfaces with modern frameworks and cutting-edge CSS.',
    tags: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
  },
  {
    icon: '⚙️',
    title: 'Wordpress Development',
    description: 'Creating responsive and user-friendly websites with the latest wordpress technologies.',
    tags: ['Elementor', 'WooCommerce', 'WordPress'],
  },
  {
    icon: '🎯',
    title: 'UI/UX Design',
    description: 'Creating intuitive user experiences with a focus on accessibility and delight.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
];

/** Daftar proyek portfolio */
export const PROJECTS: ProjectItem[] = [
  {
    image: '/projects/mygarden.png',
    imageAlt: 'Preview website My Garden Landscaping Gardening',
    title: 'My Garden - Landscaping Gardening',
    description: 'Sebuah website untuk agensi landscaping dan taman yang profesional dengan fitur booking online, galeri portofolio, dan testimoni klien. Desain modern dengan sentuhan alam yang menyegarkan.',
    tech: ['WordPress', 'Elementor', 'Template Kit'],
    link: 'https://kits.yumnatype.com/mygarden/',
  },
  {
    image: '/projects/caregive.png',
    imageAlt: 'Preview website Caregive Nonprofit Charity Donation',
    title: 'Caregive - Nonprofit Charity Donation',
    description: 'Sebuah website untuk agensi landscaping dan taman yang profesional dengan fitur booking online, galeri portofolio, dan testimoni klien. Desain modern dengan sentuhan alam yang menyegarkan.',
    tech: ['WordPress', 'Elementor', 'Template Kit'],
    link: 'https://kits.yumnatype.com/caregive/',
  },
];

/** Statistik portofolio */
export const STATS: StatItem[] = [
  { value: '25+', label: 'Projects Completed' },
  { value: '15+', label: 'Happy Clients' },
  { value: '2+', label: 'Years Experience' },
  { value: '99%', label: 'Client Satisfaction' },
];

/** Link kontak / sosial media */
export const CONTACT_LINKS: ContactLink[] = [
  { icon: '📧', label: 'Email', href: 'https://mail.google.com/mail/u/?authuser=nasrullah.03.arul@gmail.com' },
  { icon: '💼', label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-nasrullah-dmj-43b273227/' },
  { icon: '🐙', label: 'GitHub', href: 'https://github.com/mndmj' },
];
