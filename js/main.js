/* ── LOVING HOMES · main.js ── */

// Scroll animations
const revealObserver = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revealObserver.unobserve(e.target)}});
},{threshold:.1,rootMargin:'0px 0px -50px 0px'});
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.card,.pkg,.stat,.testi,.gallery-item,.video-card,.audio-item,.faq-item,.reveal')
    .forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=`${(i%5)*80}ms`;revealObserver.observe(el)});
});

// Counter
function initCounters(){
  document.querySelectorAll('.stat-n[data-count]').forEach(el=>{
    const t=+el.dataset.count,s=el.dataset.suffix||'',d=2000,step=t/(d/16);let c=0;
    const obs=new IntersectionObserver(([e])=>{
      if(!e.isIntersecting)return;
      const timer=setInterval(()=>{c+=step;if(c>=t){c=t;clearInterval(timer)}el.textContent=Math.floor(c)+s},16);
      obs.unobserve(el);
    });obs.observe(el);
  });
}

// FAQ
function initFAQ(){
  document.querySelectorAll('.faq-q').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const a=btn.nextElementSibling,open=a.classList.contains('open');
      document.querySelectorAll('.faq-a.open').forEach(x=>{x.classList.remove('open');x.previousElementSibling.classList.remove('active');x.previousElementSibling.setAttribute('aria-expanded','false')});
      if(!open){a.classList.add('open');btn.classList.add('active');btn.setAttribute('aria-expanded','true')}
    });
  });
}

// Lightbox
function initLightbox(){
  if(!document.getElementById('lightbox')){
    const lb=document.createElement('div');lb.id='lightbox';
    lb.innerHTML=`<button id="lb-close" aria-label="إغلاق">✕</button><img id="lb-img" src="" alt="">`;
    document.body.appendChild(lb);
  }
  const lb=document.getElementById('lightbox');
  document.querySelectorAll('.gallery-item').forEach(item=>{
    item.addEventListener('click',()=>{
      const img=item.querySelector('img');if(!img)return;
      document.getElementById('lb-img').src=img.src;
      document.getElementById('lb-img').alt=img.alt;
      lb.style.display='flex';document.body.style.overflow='hidden';
    });
  });
  const close=()=>{lb.style.display='none';document.body.style.overflow=''};
  document.getElementById('lb-close').addEventListener('click',close);
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
}

// Contact form
function initForm(){
  const f=document.getElementById('contactForm');if(!f)return;
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=f.querySelector('[type=submit]'),orig=btn.innerHTML;
    btn.innerHTML='⏳ جارٍ الإرسال...';btn.disabled=true;
    setTimeout(()=>{btn.innerHTML='✅ تم الإرسال بنجاح!';f.reset();
      setTimeout(()=>{btn.innerHTML=orig;btn.disabled=false},3000)},1800);
  });
}

// Background orbs fade on scroll
function initScroll(){
  const nb=document.querySelector('.navbar');
  window.addEventListener('scroll',()=>nb&&nb.classList.toggle('scrolled',scrollY>50),{passive:true});
}

// Gallery filter
function initFilter(){
  const btns=document.querySelectorAll('.filter-btn'),items=document.querySelectorAll('.gallery-item');
  if(!btns.length)return;
  btns.forEach(btn=>btn.addEventListener('click',()=>{
    btns.forEach(b=>b.classList.remove('active'));btn.classList.add('active');
    const f=btn.dataset.filter;
    items.forEach(it=>{
      const show=f==='all'||it.dataset.category===f;
      it.style.transition='opacity .3s,transform .3s';
      if(show){it.style.display='block';setTimeout(()=>{it.style.opacity='1';it.style.transform='scale(1)'},10)}
      else{it.style.opacity='0';it.style.transform='scale(.9)';setTimeout(()=>it.style.display='none',300)}
    });
  }));
}

// Burger
function initBurger(){
  const burger=document.querySelector('.burger'),menu=document.querySelector('.mobile-menu');
  if(!burger||!menu)return;
  burger.addEventListener('click',()=>{
    const o=burger.classList.toggle('open');
    menu.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';
    burger.setAttribute('aria-expanded',o);
  });
  document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{
    burger.classList.remove('open');menu.classList.remove('open');document.body.style.overflow='';
  }));
}

// Active nav
function initActiveNav(){
  const cur=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a,.mobile-menu a').forEach(a=>{
    if(a.getAttribute('href')===cur)a.classList.add('active');
  });
}

// Video player functionality
function initVideos(){
  document.querySelectorAll('.watch-btn').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      e.stopPropagation();
      const targetId=btn.dataset.target;
      const wrapper=document.getElementById(targetId);
      if(!wrapper)return;
      const video=wrapper.querySelector('video');
      if(!video)return;
      
      if(video.paused){
        // Pause all other videos first
        document.querySelectorAll('.vvideo').forEach(v=>{
          if(v!==video){v.pause();v.classList.remove('active');}
        });
        video.play();
        video.classList.add('active');
      }else{
        video.pause();
        video.classList.remove('active');
      }
    });
  });
  
  // Also handle click on video wrapper/card
  document.querySelectorAll('.video-wrapper').forEach(wrapper=>{
    wrapper.addEventListener('click',()=>{
      const video=wrapper.querySelector('video');
      if(!video)return;
      
      if(video.paused){
        document.querySelectorAll('.vvideo').forEach(v=>{
          if(v!==video){v.pause();v.classList.remove('active');}
        });
        video.play();
        video.classList.add('active');
      }else{
        video.pause();
        video.classList.remove('active');
      }
    });
  });
}

// Page fade in
document.documentElement.style.opacity='0';
document.documentElement.style.transition='opacity .5s';
window.addEventListener('load',()=>document.documentElement.style.opacity='1');

/* ═══════════════════════════════════════════════════════
   ACCESSIBILITY FEATURES
   الميزات الجديدة: الوضع الداكن/النهاري، قراءة النصوص، تغيير الألوان، حجم الخط
══════════════════════════════════════════════════════ */

// Dark/Light Mode Toggle
function initDarkMode(){
  const toggle=document.getElementById('darkModeToggle');
  if(!toggle)return;
  
  // Check saved preference
  const savedMode=localStorage.getItem('darkMode');
  if(savedMode==='light'){
    document.body.classList.add('light-mode');
    toggle.classList.add('active');
  }
  
  toggle.addEventListener('click',()=>{
    document.body.classList.toggle('light-mode');
    toggle.classList.toggle('active');
    const isLight=document.body.classList.contains('light-mode');
    localStorage.setItem('darkMode',isLight?'light':'dark');
  });
}

// Color Picker / Theme Colors
function initColorPicker(){
  const toggle=document.getElementById('colorPickerToggle');
  const panel=document.getElementById('colorPickerPanel');
  if(!toggle||!panel)return;
  
  toggle.addEventListener('click',(e)=>{
    e.stopPropagation();
    panel.classList.toggle('show');
  });
  
  document.addEventListener('click',()=>{
    panel.classList.remove('show');
  });
  
  panel.addEventListener('click',(e)=>{
    e.stopPropagation();
  });
  
  // Color selection
  document.querySelectorAll('.color-option').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const primary=btn.dataset.primary;
      const secondary=btn.dataset.secondary;
      
      // Get computed values for gradients and glows
      const root=document.documentElement;
      
      // Update primary colors
      root.style.setProperty('--primary',primary);
      root.style.setProperty('--primary-light',lightenColor(primary,20));
      root.style.setProperty('--primary-dark',darkenColor(primary,20));
      
      // Update secondary colors
      root.style.setProperty('--secondary',secondary);
      root.style.setProperty('--secondary-light',lightenColor(secondary,20));
      
      // Update gradients
      root.style.setProperty('--g1',`linear-gradient(135deg, ${primary}, #00ff88)`);
      root.style.setProperty('--g4',`linear-gradient(135deg, ${primary}, ${secondary})`);
      root.style.setProperty('--g5',`linear-gradient(90deg, #00ff88, ${primary})`);
      root.style.setProperty('--g6',`linear-gradient(135deg, ${secondary}, ${primary})`);
      
      // Update glow effects
      root.style.setProperty('--glow-primary',`0 0 35px rgba(${hexToRgb(primary)},.6), 0 0 70px rgba(${hexToRgb(primary)},.3)`);
      root.style.setProperty('--glow-secondary',`0 0 35px rgba(${hexToRgb(secondary)},.6), 0 0 70px rgba(${hexToRgb(secondary)},.3)`);
      
      // Update rim color
      root.style.setProperty('--rim',`rgba(${hexToRgb(primary)}, 0.25)`);
      root.style.setProperty('--rim-glow',`rgba(${hexToRgb(primary)}, 0.45)`);
      
      // Save preference
      localStorage.setItem('themePrimary',primary);
      localStorage.setItem('themeSecondary',secondary);
      
      // Update selected state
      document.querySelectorAll('.color-option').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
  
  // Load saved color
  const savedPrimary=localStorage.getItem('themePrimary');
  const savedSecondary=localStorage.getItem('themeSecondary');
  if(savedPrimary && savedSecondary){
    const btn=document.querySelector(`.color-option[data-primary="${savedPrimary}"]`);
    if(btn){
      document.documentElement.style.setProperty('--primary',savedPrimary);
      document.documentElement.style.setProperty('--secondary',savedSecondary);
      document.documentElement.style.setProperty('--g1',`linear-gradient(135deg, ${savedPrimary}, #00ff88)`);
      document.documentElement.style.setProperty('--g4',`linear-gradient(135deg, ${savedPrimary}, ${savedSecondary})`);
      btn.classList.add('selected');
    }
  }
}

// Helper function to lighten a color
function lightenColor(hex, percent){
  const num=parseInt(hex.replace('#',''),16);
  const amt=Math.round(2.55*percent);
  const R=(num>>16)+amt;
  const G=(num>>8&0x00FF)+amt;
  const B=(num&0x0000FF)+amt;
  return'#'+(0x1000000+(R<255?R<1?0:R:255)*0x10000+(G<255?G<1?0:G:255)*0x100+(B<255?B<1?0:B:255)).toString(16).slice(1);
}

// Helper function to darken a color
function darkenColor(hex, percent){
  return lightenColor(hex,-percent);
}

// Helper function to convert hex to rgb
function hexToRgb(hex){
  const result=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result?`${parseInt(result[1],16)},${parseInt(result[2],16)},${parseInt(result[3],16)}`:'0,212,255';
}

// Text-to-Speech (Read Text)
function initTextToSpeech(){
  // Add read buttons to text elements
  const textElements=document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, .card p, .pkg-features li, .testi-text, .faq-a');
  
  textElements.forEach(el=>{
    if(el.querySelector('.read-text-btn'))return;
    
    const btn=document.createElement('button');
    btn.className='read-text-btn';
    btn.setAttribute('aria-label','قراءة النص');
    btn.setAttribute('data-tooltip','قراءة');
    btn.innerHTML='🔊';
    
    btn.addEventListener('click',(e)=>{
      e.preventDefault();
      e.stopPropagation();
      readText(el,btn);
    });
    
    // Insert before the element
    el.insertBefore(btn,el.firstChild);
  });
}

function readText(element,btn){
  // Stop any currently playing audio
  window.speechSynthesis.cancel();
  
  // Get text content
  let text=element.textContent;
  // Remove the button text
  text=text.replace('🔊','').trim();
  
  if(!text)return;
  
  // Show reading state
  btn.classList.add('reading');
  btn.innerHTML='⏹️';
  
  // Create speech synthesis
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='ar-SA'; // Arabic
  utterance.rate=0.9;
  utterance.pitch=1;
  
  // Get Arabic voice
  const voices=window.speechSynthesis.getVoices();
  const arabicVoice=voices.find(v=>v.lang.includes('ar'));
  if(arabicVoice){
    utterance.voice=arabicVoice;
  }
  
  utterance.onend=()=>{
    btn.classList.remove('reading');
    btn.innerHTML='🔊';
  };
  
  utterance.onerror=()=>{
    btn.classList.remove('reading');
    btn.innerHTML='🔊';
  };
  
  window.speechSynthesis.speak(utterance);
}

// Font Size Controls
function initFontSize(){
  const increaseBtn=document.getElementById('fontIncrease');
  const decreaseBtn=document.getElementById('fontDecrease');
  
  if(!increaseBtn||!decreaseBtn)return;
  
  let currentSize=parseInt(localStorage.getItem('fontSize'))||16;
  document.documentElement.style.fontSize=currentSize+'px';
  
  increaseBtn.addEventListener('click',()=>{
    if(currentSize<24){
      currentSize+=2;
      updateFontSize(currentSize);
    }
  });
  
  decreaseBtn.addEventListener('click',()=>{
    if(currentSize>12){
      currentSize-=2;
      updateFontSize(currentSize);
    }
  });
  
  function updateFontSize(size){
    document.documentElement.style.fontSize=size+'px';
    localStorage.setItem('fontSize',size);
  }
}

// Location / GPS Feature
function initLocation(){
  const btn=document.getElementById('locationBtn');
  const result=document.getElementById('locationResult');
  if(!btn||!result)return;
  
  btn.addEventListener('click',()=>{
    if(!navigator.geolocation){
      showError('المتصفح لا يدعم تحديد الموقع');
      return;
    }
    
    btn.classList.add('getting-location');
    btn.innerHTML='⏳ جارٍ تحديد الموقع...';
    
    navigator.geolocation.getCurrentPosition(
      (position)=>{
        const lat=position.coords.latitude.toFixed(6);
        const lng=position.coords.longitude.toFixed(6);
        
        result.innerHTML=`<p>📍 تم تحديد موقعك!<br>خط العرض: ${lat}<br>خط الطول: ${lng}</p>`;
        result.classList.remove('location-error');
        result.classList.add('show');
        
        btn.classList.remove('getting-location');
        btn.innerHTML='📍 عرض موقعك';
      },
      (error)=>{
        let message='حدث خطأ في تحديد الموقع';
        if(error.code===1)message='تم رفض إذن تحديد الموقع';
        else if(error.code===2)message='معلومات الموقع غير متاحة';
        else if(error.code===3)message='انتهت مهلة تحديد الموقع';
        
        showError(message);
        btn.classList.remove('getting-location');
        btn.innerHTML='📍 عرض موقعك';
      },
      {enableHighAccuracy:true,timeout:10000}
    );
  });
  
  function showError(msg){
    result.innerHTML=`<p>⚠️ ${msg}</p>`;
    result.classList.add('location-error');
    result.classList.add('show');
  }
}

// Initialize all accessibility features
function initAccessibility(){
  initDarkMode();
  initColorPicker();
  initTextToSpeech();
  initFontSize();
  initLocation();
}

document.addEventListener('DOMContentLoaded',()=>{
  initCounters();initFAQ();initLightbox();initForm();initScroll();initFilter();initBurger();initActiveNav();initVideos();initAccessibility();
});
