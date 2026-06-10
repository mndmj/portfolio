(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{label:`Home`,href:`hero`},{label:`Skills`,href:`skills`},{label:`Projects`,href:`projects`},{label:`Contact`,href:`contact`}],t=[{icon:`🎨`,title:`Frontend Development`,description:`Building pixel-perfect, responsive interfaces with modern frameworks and cutting-edge CSS.`,tags:[`HTML`,`CSS`,`JavaScript`,`TypeScript`]},{icon:`⚙️`,title:`Wordpress Development`,description:`Creating responsive and user-friendly websites with the latest wordpress technologies.`,tags:[`Elementor`,`WooCommerce`,`WordPress`]},{icon:`🎯`,title:`UI/UX Design`,description:`Creating intuitive user experiences with a focus on accessibility and delight.`,tags:[`Figma`,`Prototyping`,`Design Systems`]}],n=[{icon:`🪷`,image:`/projects/mygarden.png`,imageAlt:`Preview website My Garden Landscaping Gardening`,title:`My Garden - Landscaping Gardening`,description:`Sebuah website untuk agensi landscaping dan taman yang profesional dengan fitur booking online, galeri portofolio, dan testimoni klien. Desain modern dengan sentuhan alam yang menyegarkan.`,tech:[`WordPress`,`Elementor`,`Template Kit`],link:`https://kits.yumnatype.com/mygarden/`},{icon:`🪷`,image:`/projects/mygarden.png`,imageAlt:`Preview website My Garden Landscaping Gardening`,title:`My Garden - Landscaping Gardening`,description:`Sebuah website untuk agensi landscaping dan taman yang profesional dengan fitur booking online, galeri portofolio, dan testimoni klien. Desain modern dengan sentuhan alam yang menyegarkan.`,tech:[`WordPress`,`Elementor`,`Template Kit`],link:`https://kits.yumnatype.com/mygarden/`}],r=[{value:`25+`,label:`Projects Completed`},{value:`15+`,label:`Happy Clients`},{value:`2+`,label:`Years Experience`},{value:`99%`,label:`Client Satisfaction`}],i=[{icon:`📧`,label:`Email`,href:`https://mail.google.com/mail/u/?authuser=nasrullah.03.arul@gmail.com`},{icon:`💼`,label:`LinkedIn`,href:`https://www.linkedin.com/in/muhammad-nasrullah-dmj-43b273227/`},{icon:`🐙`,label:`GitHub`,href:`https://github.com/mndmj`}];function a(e,t=!1){let n=document.createElement(`a`);return n.href=`#${e.href}`,t?(n.className=`text-2xl font-semibold text-[#f0f0f5]`,n.textContent=e.label):(n.className=`text-sm font-medium text-[#a0a0b8] relative py-1 transition-colors hover:text-[#f0f0f5] group`,n.innerHTML=`${e.label}<span class="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-gradient-to-br from-purple-500 to-green-500 rounded-full transition-all duration-300 group-hover:w-full"></span>`),n.id=`nav-link-${e.href}`,n.addEventListener(`click`,t=>{t.preventDefault(),document.getElementById(e.href)?.scrollIntoView({behavior:`smooth`}),document.getElementById(`navbar-mobile-menu`)?.classList.remove(`open`)}),n}function o(){let t=document.createElement(`nav`);t.className=`fixed top-0 left-0 right-0 z-[20] py-4 bg-[#050508]/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300 animate-[fadeInDown_0.6s_ease-out] [&.scrolled]:py-3 [&.scrolled]:bg-[#050508]/95`,t.id=`main-navbar`,t.innerHTML=`
    <div class="w-full max-w-[1200px] mx-auto px-6 flex items-center justify-between">
      <a href="#" class="font-mono text-xl font-bold flex items-center gap-2" id="navbar-logo">
        <span class="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-green-500 flex items-center justify-center text-sm font-extrabold text-white">MN</span>
        <span>muhammad<span class="gradient-text">nasrullah</span></span>
      </a>
      <div class="hidden md:flex gap-8 items-center" id="navbar-links"></div>
      <button class="md:hidden flex flex-col gap-[5px] p-2" id="navbar-hamburger" aria-label="Open menu">
        <span class="block w-6 h-[2px] bg-[#f0f0f5] rounded-full transition-all"></span>
        <span class="block w-6 h-[2px] bg-[#f0f0f5] rounded-full transition-all"></span>
        <span class="block w-6 h-[2px] bg-[#f0f0f5] rounded-full transition-all"></span>
      </button>
    </div>
    <div class="hidden fixed inset-0 bg-[#050508]/98 backdrop-blur-xl z-[40] flex-col items-center justify-center gap-8 [&.open]:flex" id="navbar-mobile-menu">
      <button class="absolute top-6 right-6 text-2xl text-[#a0a0b8]" id="navbar-mobile-close" aria-label="Close menu">✕</button>
    </div>
  `;let n=t.querySelector(`#navbar-links`);e.forEach(e=>{n.appendChild(a(e))});let r=document.createElement(`a`);r.href=`#contact`,r.className=`px-5 py-2 rounded-full bg-gradient-to-br from-purple-500 to-green-500 text-white font-semibold text-sm transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] relative overflow-hidden`,r.textContent=`Let's Talk`,r.id=`navbar-cta`,r.addEventListener(`click`,e=>{e.preventDefault(),document.getElementById(`contact`)?.scrollIntoView({behavior:`smooth`})}),n.appendChild(r);let i=t.querySelector(`#navbar-mobile-menu`);return e.forEach(e=>{i.appendChild(a(e,!0))}),t}function s(){window.addEventListener(`scroll`,()=>{let e=document.getElementById(`main-navbar`);e&&e.classList.toggle(`scrolled`,window.scrollY>50)});let e=document.getElementById(`navbar-hamburger`),t=document.getElementById(`navbar-mobile-menu`),n=document.getElementById(`navbar-mobile-close`);e?.addEventListener(`click`,()=>{t?.classList.add(`open`)}),n?.addEventListener(`click`,()=>{t?.classList.remove(`open`)})}function c(){let e=document.createElement(`section`);return e.className=`min-h-screen flex flex-col items-center justify-center relative overflow-hidden noise-overlay`,e.id=`hero`,e.innerHTML=`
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
  `,e.querySelectorAll(`a[href^="#"]`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault();let n=e.getAttribute(`href`);n&&document.querySelector(n)?.scrollIntoView({behavior:`smooth`})})}),e}function l(e,t,n){let r=document.createElement(`div`);return r.className=`text-center mb-16 reveal`,r.innerHTML=`
    <p class="font-mono text-sm font-medium text-purple-400 uppercase tracking-[0.1em] mb-3">${e}</p>
    <h2 class="text-4xl md:text-5xl font-extrabold mb-4 text-[#f0f0f5]">
      ${t}
    </h2>
    <p class="text-lg text-[#a0a0b8] max-w-[600px] mx-auto">${n}</p>
  `,r}function u(e,t,n){let r=document.createElement(`div`);return r.className=`glass-card hover-lift reveal p-8${n?` ${n}`:``}`,t&&(r.id=t),r.innerHTML=e,r}function d(){let e=document.createElement(`section`);e.className=`py-24 relative`,e.id=`skills`;let n=document.createElement(`div`);n.className=`w-full max-w-[1200px] mx-auto px-6`,n.appendChild(l(`// My Skills`,`What I <span class="gradient-text">Bring</span> to the Table`,`A diverse toolkit of modern technologies and methodologies to build exceptional digital products.`));let r=document.createElement(`div`);return r.className=`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`,t.forEach((e,t)=>{let n=e.tags.map(e=>`<span class="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20">${e}</span>`).join(``),i=u(`
      <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/15 to-green-500/15 flex items-center justify-center text-2xl mb-4">${e.icon}</div>
      <h3 class="text-xl font-bold mb-2">${e.title}</h3>
      <p class="text-sm text-[#a0a0b8] mb-4">${e.description}</p>
      <div class="flex flex-wrap gap-2">${n}</div>
    `,`skill-card-${t}`);i.style.transitionDelay=`${t*.1}s`,r.appendChild(i)}),n.appendChild(r),e.appendChild(n),e}function f(){let e=document.createElement(`section`);e.className=`py-24 relative`,e.id=`projects`;let t=document.createElement(`div`);t.className=`w-full max-w-[1200px] mx-auto px-6`,t.appendChild(l(`// My Work`,`Featured <span class="gradient-text">Projects</span>`,`A curated selection of recent projects showcasing my approach to design and development.`));let r=document.createElement(`div`);return r.className=`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8`,n.forEach((e,t)=>{let n=e.tech.map(e=>`<span class="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20">${e}</span>`).join(``),i=u(`
      <div class="w-full h-[200px] rounded-xl mb-6 overflow-hidden bg-[#050508] border border-white/10">
        <img
          src="${e.image}"
          alt="${e.imageAlt}"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <h3 class="text-xl font-bold mb-2">${e.title}</h3>
      <p class="text-sm text-[#a0a0b8] mb-4 leading-relaxed">${e.description}</p>
      <div class="flex justify-between items-center mt-auto">
        <div class="flex flex-wrap gap-2">${n}</div>
        <a href="${e.link||`#`}" class="text-purple-400 font-semibold text-sm flex items-center gap-1 transition-colors hover:text-green-400" id="project-link-${t}">
          View &rarr;
        </a>
      </div>
    `,`project-card-${t}`,`flex flex-col h-full group`);i.style.transitionDelay=`${t*.15}s`,r.appendChild(i)}),t.appendChild(r),e.appendChild(t),e}function p(){let e=document.createElement(`section`);e.className=`py-16 relative overflow-hidden`,e.id=`stats`;let t=document.createElement(`div`);t.className=`w-full max-w-[1200px] mx-auto px-6`;let n=document.createElement(`div`);return n.className=`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`,r.forEach((e,t)=>{let r=u(`
      <div class="text-5xl font-black bg-gradient-to-br from-purple-500 to-green-500 bg-clip-text text-transparent mb-2">${e.value}</div>
      <div class="text-sm text-[#a0a0b8] font-medium">${e.label}</div>
    `,`stat-card-${t}`,`text-center`);r.style.transitionDelay=`${t*.1}s`,n.appendChild(r)}),t.appendChild(n),e.appendChild(t),e}function m(){let e=document.createElement(`section`);e.className=`py-24 relative`,e.id=`contact`;let t=document.createElement(`div`);t.className=`w-full max-w-[1200px] mx-auto px-6`;let n=document.createElement(`div`);n.className=`max-w-[700px] mx-auto text-center reveal`;let r=document.createElement(`div`);return r.className=`glass-card p-8 md:p-12`,r.id=`contact-card`,r.innerHTML=`
    <h2 class="text-4xl font-extrabold mb-4 text-[#f0f0f5]">
      Let's Build Something <span class="gradient-text">Amazing</span>
    </h2>
    <p class="text-lg text-[#a0a0b8] mb-8">
      Have a project in mind or just want to say hello? I'm always open to 
      discussing new opportunities, creative ideas, or ways to bring your vision to life.
    </p>
    <div class="flex justify-center gap-4 flex-wrap">${i.map((e,t)=>`<a href="${e.href}" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#12121e]/60 border border-white/10 text-[#f0f0f5] font-medium text-sm transition-all backdrop-blur-xl hover:border-purple-500 hover:bg-purple-500/10 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]" id="contact-link-${t}" target="_blank" rel="noopener noreferrer">
        ${e.icon} ${e.label}
      </a>`).join(``)}</div>
  `,n.appendChild(r),t.appendChild(n),e.appendChild(t),e}function h(){let e=document.createElement(`footer`);return e.className=`py-12 border-t border-white/[0.03] bg-transparent h-fit`,e.style.height=`fit-content`,e.id=`footer`,e.innerHTML=`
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
  `,e}var g=[`rgba(168, 85, 247,`,`rgba(192, 132, 252,`,`rgba(34, 197, 94,`,`rgba(74, 222, 128,`],_=120;function v(){let e=document.createElement(`canvas`);e.id=`particles-canvas`,Object.assign(e.style,{position:`fixed`,top:`0`,left:`0`,width:`100vw`,height:`100vh`,zIndex:`0`,pointerEvents:`none`}),document.body.insertBefore(e,document.body.firstChild);let t=e.getContext(`2d`);if(!t)return;let n=e.width=window.innerWidth,r=e.height=window.innerHeight,i=()=>n<480?40:n<768?65:90,a=[],o=()=>({x:Math.random()*n,y:Math.random()*r,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,radius:Math.random()*1.8+.6,color:g[Math.floor(Math.random()*g.length)],alpha:Math.random()*.45+.15}),s=()=>{a=[];let e=i();for(let t=0;t<e;t++)a.push(o())},c=()=>{a.forEach(e=>{e.x+=e.vx,e.y+=e.vy,e.x<0&&(e.x=n),e.x>n&&(e.x=0),e.y<0&&(e.y=r),e.y>r&&(e.y=0)})},l=()=>{t.clearRect(0,0,n,r);for(let e=0;e<a.length;e++)for(let n=e+1;n<a.length;n++){let r=a[e].x-a[n].x,i=a[e].y-a[n].y,o=Math.sqrt(r*r+i*i);o<_&&(t.strokeStyle=`rgba(168, 85, 247, ${(1-o/_)*.12})`,t.lineWidth=.5,t.beginPath(),t.moveTo(a[e].x,a[e].y),t.lineTo(a[n].x,a[n].y),t.stroke())}a.forEach(e=>{t.beginPath(),t.arc(e.x,e.y,e.radius,0,Math.PI*2),t.fillStyle=`${e.color} ${e.alpha})`,t.fill()})},u=()=>{c(),l(),requestAnimationFrame(u)};window.addEventListener(`resize`,()=>{n=e.width=window.innerWidth,r=e.height=window.innerHeight,s()}),s(),u()}function y(){if(window.innerWidth<=768)return;let e=document.createElement(`div`);e.className=`cursor-glow`,document.body.appendChild(e);let t=0,n=0,r=0,i=0;document.addEventListener(`mousemove`,e=>{t=e.clientX,n=e.clientY});let a=()=>{r+=(t-r)*.08,i+=(n-i)*.08,e.style.left=`${r}px`,e.style.top=`${i}px`,requestAnimationFrame(a)};a()}function b(e=.1){let t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`revealed`),t.unobserve(e.target))})},{threshold:e});document.querySelectorAll(`.reveal`).forEach(e=>{t.observe(e)})}function x(){let e=document.getElementById(`page-loader`),t=document.getElementById(`loader-num`);if(!e||!t)return;document.body.style.overflow=`hidden`,window.scrollTo(0,0);let n=0,r=null;function i(a){r===null&&(r=a);let o=a-r,s=Math.min(o/2500,1),c=s===1?1:1-2**(-10*s);n=Math.floor(c*100),t.textContent=n.toString(),s<1?requestAnimationFrame(i):(t.textContent=`100`,setTimeout(()=>{e.classList.add(`hidden`),document.body.style.overflow=``,setTimeout(()=>{e.remove()},1200)},400))}requestAnimationFrame(i)}function S(){let e=document.querySelector(`#app`);if(!e){console.error(`❌ #app element not found!`);return}e.innerHTML=``,e.appendChild(o()),e.appendChild(c()),e.appendChild(p()),e.appendChild(d()),e.appendChild(f()),e.appendChild(m()),e.appendChild(h()),x(),s(),v(),y(),requestAnimationFrame(()=>{b()})}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,S):S();