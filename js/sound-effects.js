/* ══════════════════════════════════════════════════════
   Loving Homes · sound-effects.js
   الصوت: tanagl.mp3 — يعمل على جميع الأزرار والروابط والصور عند الاقتراب
══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const PATHS = [
    '../Sound/tanagl.mp3',
    './Sound/tanagl.mp3',
    '../assets/tanagl.mp3',
    './assets/tanagl.mp3',
    'tanagl.mp3',
  ];

  let audio = null;
  let hoverAudio = null;
  let unlocked = false;
  let muted = false;

  function resolveAudio(cb) {
    let idx = 0;
    function tryNext() {
      if (idx >= PATHS.length) { cb(null); return; }
      const a = new Audio();
      a.preload = 'auto';
      a.src = PATHS[idx];
      a.oncanplaythrough = () => cb(a);
      a.onerror = () => { idx++; tryNext(); };
    }
    tryNext();
  }

  function play() {
    if (muted || !unlocked || !audio) return;
    try { audio.currentTime = 0; audio.volume = 0.5; audio.play().catch(()=>{}); }
    catch(e) {}
  }

  function playHover() {
    if (muted || !unlocked || !hoverAudio) return;
    try { 
      hoverAudio.currentTime = 0; 
      hoverAudio.volume = 0.3; 
      hoverAudio.play().catch(()=>{}); 
    }
    catch(e) {}
  }

  const SEL = '.nav-links a,.mobile-menu a,.nav-logo,.btn,.btn-primary,.btn-secondary,.btn-gold,.filter-btn,.watch-btn,.faq-q,.footer a,.social-link,.burger,.dropdown-menu a,[data-sound]';

  function bindAll() {
    document.querySelectorAll(SEL).forEach(el => {
      if (el.dataset.soundBound) return;
      el.dataset.soundBound = '1';
      el.addEventListener('click', () => { unlocked = true; play(); });
    });
  }

// Bind hover sound to images with hover-sound class
  function bindImageHover() {
    // Apply to all images with hover-sound class
    document.querySelectorAll('.hover-sound').forEach(img => {
      if (img.dataset.hoverBound) return;
      img.dataset.hoverBound = '1';
      
      img.addEventListener('mouseenter', () => {
        unlocked = true;
        playHover();
      });
    });
  }

  // Auto-bind hover to all images on page (without needing class)
  function autoBindImageHover() {
    document.querySelectorAll('main img, section img, .gallery-item img, .card img').forEach(img => {
      if (img.dataset.hoverBound) return;
      img.dataset.hoverBound = '1';
      
      img.style.transition = 'transform 0.4s ease, filter 0.4s ease';
      
      img.addEventListener('mouseenter', () => {
        unlocked = true;
        playHover();
        img.style.transform = 'scale(1.08)';
        img.style.filter = 'brightness(1.1)';
        if (img.closest('.gallery-item')) {
          img.closest('.gallery-item').style.boxShadow = '0 15px 50px rgba(0, 212, 255, 0.35)';
        }
      });
      
      img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
        img.style.filter = 'brightness(1)';
        if (img.closest('.gallery-item')) {
          img.closest('.gallery-item').style.boxShadow = 'none';
        }
      });
    });
  }

  function bindDynamic() {
    document.addEventListener('click', e => {
      unlocked = true;
      const t = e.target.closest(SEL);
      if (t && !t.dataset.soundBound) play();
    });
  }

  function addMuteBtn() {
    const nb = document.querySelector('.nav-container');
    if (!nb || document.getElementById('lh-sound-toggle')) return;

    const btn = document.createElement('button');
    btn.id = 'lh-sound-toggle';
    btn.setAttribute('aria-label', 'تشغيل/كتم الصوت');
    btn.title = 'الصوت';
    btn.innerHTML = '<span class="sw"><i></i><i></i><i></i></span><span class="si">🔊</span>';

    if (!document.getElementById('lh-snd-css')) {
      const s = document.createElement('style');
      s.id = 'lh-snd-css';
      s.textContent = `
        #lh-sound-toggle{
          display:flex;align-items:center;gap:6px;
          background:rgba(0,212,255,.1);border:1px solid rgba(0,212,255,.3);
          border-radius:50px;padding:8px 14px;cursor:pointer;
          font-size:.82rem;font-weight:700;color:#00d4ff;
          transition:all .35s;font-family:'Cairo',sans-serif;
          white-space:nowrap;flex-shrink:0;position:relative;overflow:hidden;
        }
        #lh-sound-toggle::before{
          content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;
          background:linear-gradient(90deg,transparent,rgba(0,212,255,.25),transparent);
          transition:left .5s;
        }
        #lh-sound-toggle:hover::before{left:100%}
        #lh-sound-toggle:hover{
          background:rgba(0,212,255,.2);
          box-shadow:0 0 22px rgba(0,212,255,.45);
          transform:scale(1.05);
        }
        #lh-sound-toggle.muted{
          background:rgba(255,51,102,.1);border-color:rgba(255,51,102,.35);color:#ff3366;
        }
        #lh-sound-toggle.muted:hover{background:rgba(255,51,102,.2);box-shadow:0 0 22px rgba(255,51,102,.4)}
        .sw{display:flex;align-items:flex-end;gap:2px;height:14px}
        .sw i{display:block;width:3px;background:currentColor;border-radius:3px;
          animation:sb .65s ease-in-out infinite alternate}
        .sw i:nth-child(1){height:5px;animation-delay:0s}
        .sw i:nth-child(2){height:11px;animation-delay:.12s}
        .sw i:nth-child(3){height:7px;animation-delay:.24s}
        @keyframes sb{0%{transform:scaleY(.35);opacity:.45}100%{transform:scaleY(1.1);opacity:1}}
        #lh-sound-toggle.muted .sw i{animation:none;opacity:.3}
        @media(max-width:780px){#lh-sound-toggle .si{display:none}}
      `;
      document.head.appendChild(s);
    }

    btn.addEventListener('click', e => {
      e.stopPropagation();
      unlocked = true;
      muted = !muted;
      btn.classList.toggle('muted', muted);
      btn.querySelector('.si').textContent = muted ? '🔇' : '🔊';
      if (!muted) play();
    });

    const cta = nb.querySelector('.nav-cta');
    if (cta) nb.insertBefore(btn, cta);
    else nb.appendChild(btn);
  }

function init() {
    // Create separate audio instances for click and hover
    resolveAudio(a => { if (a) audio = a; });
    resolveAudio(a => { if (a) hoverAudio = a; });
    
    bindAll();
    bindDynamic();
    bindImageHover(); // Bind hover sounds to images with hover-sound class
    autoBindImageHover(); // Auto-bind hover to all images
    addMuteBtn();
    
    const unlock = () => { unlocked = true; };
    document.addEventListener('click', unlock, { once: true });
    document.addEventListener('touchstart', unlock, { once: true, passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.LHSound = { play, playHover, mute:()=>{muted=true}, unmute:()=>{muted=false}, toggle:()=>{muted=!muted;return!muted} };
})();

