(function(){
  const html = document.documentElement;
  const langBtn = document.getElementById('langToggle');
  const themeBtn = document.getElementById('themeToggle');
  const moonIcon = document.getElementById('iconMoon');
  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const scrollBar = document.getElementById('scrollBar');

  const SUN = '<path d="M12 17a5 5 0 100-10 5 5 0 000 10z"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
  const MOON = '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>';

  // ---------- language ----------
  function applyLang(lang){
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.querySelectorAll('[data-en]').forEach(function(el){
      const val = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (val) el.setAttribute('placeholder', val);
    });
    localStorage.setItem('portfolio-lang', lang);
  }

  const savedLang = localStorage.getItem('portfolio-lang') || 'en';
  applyLang(savedLang);

  langBtn.addEventListener('click', function(){
    const next = html.getAttribute('lang') === 'en' ? 'ar' : 'en';
    applyLang(next);
  });

  // ---------- dark mode ----------
  function applyTheme(theme){
    html.setAttribute('data-theme', theme);
    moonIcon.innerHTML = theme === 'dark' ? SUN : MOON;
    localStorage.setItem('portfolio-theme', theme);
  }

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('portfolio-theme') || (prefersDark ? 'dark' : 'light');
  applyTheme(savedTheme);

  themeBtn.addEventListener('click', function(){
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // ---------- mobile menu ----------
  burger.addEventListener('click', function(){
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ mobileMenu.classList.remove('open'); });
  });

  // ---------- scroll progress ----------
  function updateScroll(){
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const height = h.scrollHeight - h.clientHeight;
    const pct = height > 0 ? (scrolled / height) * 100 : 0;
    scrollBar.style.width = pct + '%';
  }
  document.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // ---------- contact form (mailto fallback) ----------
  const form = document.getElementById('contactForm');
  if (form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('cf-name').value;
      const email = document.getElementById('cf-email').value;
      const msg = document.getElementById('cf-msg').value;
      const subject = encodeURIComponent('Portfolio contact from ' + name);
      const body = encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')');
      window.location.href = 'mailto:ayat.salah.eldin@gmail.com?subject=' + subject + '&body=' + body;
    });
  }
})();
// ==================== Modal & Carousel Logic ====================
let modalImages = [];
let currentImageIndex = 0;

const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('carouselImg');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const closeModal = document.querySelector('.close-modal');

// دالة لفتح المودال وسحب البيانات
function openModal(cardElement) {
  // 1. جلب البيانات المخفية من الكارت
  const hiddenData = cardElement.querySelector('.hidden-data');
  const imagesString = hiddenData.querySelector('.d-images').innerText.trim();
  
  // 2. تظبيط الصور والـ Carousel
  modalImages = imagesString.split(',');
  currentImageIndex = 0;
  
  if (modalImages.length > 0) {
    modalImg.src = modalImages[currentImageIndex];
  }

  // إخفاء أزرار التقليب لو فيه صورة واحدة بس
  if (modalImages.length <= 1) {
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
  } else {
    prevBtn.style.display = 'flex';
    nextBtn.style.display = 'flex';
  }

  // 3. حقن النصوص في المودال
  document.getElementById('modalTitle').innerHTML = cardElement.querySelector('.card-summary h3').innerHTML;
  document.getElementById('modalBadges').innerHTML = hiddenData.querySelector('.d-badges').innerHTML;
  document.getElementById('modalDescription').innerHTML = hiddenData.querySelector('.d-desc').innerHTML;
  document.getElementById('modalTags').innerHTML = hiddenData.querySelector('.d-tags').innerHTML;
  document.getElementById('modalLinks').innerHTML = hiddenData.querySelector('.d-links').innerHTML;

  // 4. إظهار المودال ومنع سكرول الصفحة ورا
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden'; 
}

// دالة التنقل للصورة السابقة
prevBtn.addEventListener('click', function(e) {
  e.stopPropagation(); // عشان متقفلش المودال بالغلط
  currentImageIndex = (currentImageIndex > 0) ? currentImageIndex - 1 : modalImages.length - 1;
  modalImg.src = modalImages[currentImageIndex];
});

// دالة التنقل للصورة التالية
nextBtn.addEventListener('click', function(e) {
  e.stopPropagation();
  currentImageIndex = (currentImageIndex < modalImages.length - 1) ? currentImageIndex + 1 : 0;
  modalImg.src = modalImages[currentImageIndex];
});

// قفل المودال لما تدوس على الـ X
closeModal.addEventListener('click', closeProjectModal);

// قفل المودال لما تدوس في أي مكان فاضي بره الكارت
window.addEventListener('click', function(e) {
  if (e.target === modal) {
    closeProjectModal();
  }
});

function closeProjectModal() {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto'; // تشغيل السكرول للصفحة تاني
}