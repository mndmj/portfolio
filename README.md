# 🎨 Muhammad Nasrullah — Portfolio Website

Website portfolio interaktif untuk web developer dengan desain dark theme, aksen purple & green, glassmorphism, dan animasi playful.

## 🚀 Tech Stack

| Teknologi | Kegunaan |
|-----------|----------|
| **Vite** | Build tool & dev server |
| **TypeScript** | Type-safe JavaScript |
| **Vanilla CSS** | Custom properties & glass effects |
| **Canvas API** | Particle background animation |

## 📂 Struktur Proyek

```
src/
├── main.ts                    # Entry point — mount semua komponen
├── types.ts                   # Type definitions untuk semua data
├── data.ts                    # Data konten (skills, projects, stats, links)
├── components/
│   ├── Navbar.ts              # Navigasi glass dengan hamburger mobile
│   ├── Hero.ts                # Hero section dengan code window visual
│   ├── SectionHeader.ts       # Header section reusable
│   ├── GlassCard.ts           # Kartu glassmorphism reusable
│   ├── Skills.ts              # Grid keahlian
│   ├── Projects.ts            # Grid proyek portfolio
│   ├── Stats.ts               # Statistik counter
│   ├── Contact.ts             # Section kontak & CTA
│   ├── Footer.ts              # Footer sederhana
│   ├── Particles.ts           # Background particle canvas
│   └── CursorGlow.ts          # Efek glow mengikuti cursor
├── utils/
│   └── scrollReveal.ts        # IntersectionObserver scroll animations
└── styles/
    ├── variables.css           # Design tokens (warna, font, spacing)
    ├── base.css                # Reset & utility classes
    ├── animations.css          # Keyframes & animasi classes
    └── components.css          # Styles per-komponen
```

## 🎯 Fitur

- **Dark Theme** dengan palette hitam pekat + aksen ungu (#a855f7) & hijau (#22c55e)
- **Glassmorphism** cards dengan blur, border transparan, dan shadow glow
- **Gradient text** untuk heading yang eye-catching
- **Particle background** canvas dengan network mesh connections
- **Cursor glow** efek cahaya yang mengikuti mouse (desktop only)
- **Scroll reveal** animasi fade-in saat element masuk viewport
- **Floating badges** dengan animasi float yang playful
- **Code window** visual dengan syntax highlighting di hero
- **Mobile responsive** — hamburger menu, grid adaptatif, font scaling
- **Smooth scrolling** antar section

## 🏁 Getting Started

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview
```

## ✏️ Cara Mengubah Konten

Semua data konten ada di **`src/data.ts`**. Cukup edit file ini untuk memperbarui:

- **NAV_LINKS** — Link navigasi
- **SKILLS** — Daftar keahlian (icon, title, description, tags)
- **PROJECTS** — Proyek portfolio (icon, title, description, tech, link)
- **STATS** — Statistik angka
- **CONTACT_LINKS** — Link sosial media / kontak

Contoh menambah skill baru:
```ts
// src/data.ts
export const SKILLS: SkillItem[] = [
  // ... existing skills
  {
    icon: '🤖',
    title: 'AI Integration',
    description: 'Integrating machine learning models into web applications.',
    tags: ['OpenAI', 'LangChain', 'Python'],
  },
];
```

## 🧩 Cara Menambah Section Baru

1. **Buat komponen** di `src/components/NewSection.ts`:
   ```ts
   export function createNewSection(): HTMLElement {
     const section = document.createElement('section');
     section.className = 'section';
     section.id = 'new-section';
     // ... build content
     return section;
   }
   ```

2. **Import & mount** di `src/main.ts`:
   ```ts
   import { createNewSection } from './components/NewSection';
   // Di dalam mountApp():
   app.appendChild(createNewSection());
   ```

3. **Tambahkan styles** di `src/styles/components.css`

4. **Tambahkan nav link** di `src/data.ts`:
   ```ts
   { label: 'New Section', href: 'new-section' },
   ```

## 🎨 Design Tokens

Semua variabel desain ada di `src/styles/variables.css`. Ubah di satu tempat, efeknya global:

| Token | Nilai | Kegunaan |
|-------|-------|----------|
| `--color-bg-primary` | `#050508` | Background utama |
| `--color-purple-500` | `#a855f7` | Aksen ungu utama |
| `--color-green-500` | `#22c55e` | Aksen hijau utama |
| `--glass-bg` | `rgba(18,18,30,0.6)` | Background glass card |
| `--glass-blur` | `blur(20px)` | Blur intensity glass |
| `--gradient-primary` | `purple → green` | Gradient utama |

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|------------|--------|
| `> 1024px` | Desktop |
| `768px - 1024px` | Tablet |
| `480px - 768px` | Mobile landscape |
| `< 480px` | Mobile portrait |

## 📜 Lisensi

MIT License
