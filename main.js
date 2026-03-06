/* ========================================
   Easy Smile Dental Clinic - Main JavaScript
   Created by Momen Aboud
   Version: 3.0.0
   ======================================== */

   'use strict';

   /* ----------------------------------------
      EasySmile Namespace - منع التضارب
      ---------------------------------------- */
   const EasySmile = {
       
       /* ----------------------------------------
          تكوين الموقع
          ---------------------------------------- */
       config: {
           clinicName: 'Easy Smile',
           doctorName: 'د. محمد شعبى شيع',
           phone: '01220207720',
           phoneFormatted: '012 20207720',
           email: 'SmilezoneDentalclinics@gmail.com',
           facebook: 'https://www.facebook.com/SmileZoneDentalClinics',
           whatsappMessage: 'حجز%20موعد%20في%20Easy%20Smile',
           branches: {
               nasrCity: 'مول مدينة نصر - آخر مكرم عبيد',
               elMarg: 'فوق بيم - جنب تبارك للأطفال'
           },
           workingHours: 'السبت - الخميس: 10ص - 9م',
           stats: {
               years: 15,
               patients: 10000,
               satisfaction: 98
           }
       },
   
       /* ----------------------------------------
          عناصر الصفحة
          ---------------------------------------- */
       elements: {},
   
       /* ----------------------------------------
          الحالة
          ---------------------------------------- */
       state: {
           isMobileMenuOpen: false,
           isDarkMode: false,
           isScrolled: false,
           currentYear: new Date().getFullYear(),
           activeSection: 'home',
           formSubmitting: false,
           loading: true
       },
   
       /* ----------------------------------------
          تهيئة الموقع
          ---------------------------------------- */
       init: function() {
           this.cacheElements();
           this.initAOS();
           this.initLoadingScreen();
           this.initMobileMenu();
           this.initHeaderScroll();
           this.initScrollToTop();
           this.initSmoothScroll();
           this.initActiveNav();
           this.initCounterAnimation();
           this.initFormValidation();
           this.initWhatsAppLinks();
           this.initCurrentYear();
           this.initConsoleWelcome();
           this.initLazyLoading();
           this.initTooltips();
           this.initBackToTop();
           this.initStatistics();
           this.bindEvents();
       },
   
       /* ----------------------------------------
          تخزين العناصر
          ---------------------------------------- */
       cacheElements: function() {
           this.elements = {
               body: document.body,
               header: document.getElementById('mainHeader'),
               loadingScreen: document.getElementById('loadingScreen'),
               mobileMenuBtn: document.getElementById('mobileMenuBtn'),
               mobileMenu: document.getElementById('mobileMenu'),
               darkModeToggle: document.getElementById('darkModeToggle'),
               scrollTopBtn: document.getElementById('scrollToTop'),
               contactForm: document.getElementById('contactForm'),
               statNumbers: document.querySelectorAll('.hero__stat-number'),
               navLinks: document.querySelectorAll('.nav__link'),
               mobileNavLinks: document.querySelectorAll('.mobile-menu__link'),
               sections: document.querySelectorAll('section[id]'),
               yearElements: document.querySelectorAll('.current-year'),
               lazyImages: document.querySelectorAll('img[data-src]')
           };
       },
   
       /* ----------------------------------------
          ربط الأحداث
          ---------------------------------------- */
       bindEvents: function() {
           window.addEventListener('load', () => this.handleLoad());
           window.addEventListener('scroll', () => this.handleScroll());
           window.addEventListener('resize', () => this.handleResize());
           window.addEventListener('orientationchange', () => this.handleOrientationChange());
           
           if (this.elements.mobileMenuBtn) {
               this.elements.mobileMenuBtn.addEventListener('click', (e) => this.toggleMobileMenu(e));
           }
           
           if (this.elements.darkModeToggle) {
               this.elements.darkModeToggle.addEventListener('click', () => this.toggleDarkMode());
           }
           
           if (this.elements.scrollTopBtn) {
               this.elements.scrollTopBtn.addEventListener('click', () => this.scrollToTop());
           }
           
           if (this.elements.contactForm) {
               this.elements.contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
           }
           
           document.addEventListener('click', (e) => this.handleDocumentClick(e));
       },
   
       /* ----------------------------------------
          معالجة حدث التحميل
          ---------------------------------------- */
       handleLoad: function() {
           this.state.loading = false;
           setTimeout(() => {
               if (this.elements.loadingScreen) {
                   this.elements.loadingScreen.classList.add('hidden');
               }
           }, 500);
           
           this.initStatistics();
           this.checkHash();
       },
   
       /* ----------------------------------------
          معالجة حدث التمرير
          ---------------------------------------- */
       handleScroll: function() {
           this.handleHeaderScroll();
           this.handleActiveNav();
           this.handleScrollToTopVisibility();
           this.handleParallax();
           this.handleRevealOnScroll();
       },
   
       /* ----------------------------------------
          معالجة حدث تغيير حجم النافذة
          ---------------------------------------- */
       handleResize: function() {
           this.handleMobileMenuClose();
           this.handleResponsive();
       },
   
       /* ----------------------------------------
          معالجة حدث تغيير اتجاه الشاشة
          ---------------------------------------- */
       handleOrientationChange: function() {
           setTimeout(() => {
               this.handleResponsive();
           }, 200);
       },
   
       /* ----------------------------------------
          معالجة النقر خارج القائمة
          ---------------------------------------- */
       handleDocumentClick: function(e) {
           if (this.state.isMobileMenuOpen && 
               !this.elements.mobileMenu?.contains(e.target) && 
               !this.elements.mobileMenuBtn?.contains(e.target)) {
               this.closeMobileMenu();
           }
       },
   
       /* ----------------------------------------
          تهيئة AOS
          ---------------------------------------- */
       initAOS: function() {
           if (typeof AOS !== 'undefined') {
               AOS.init({
                   duration: 800,
                   once: true,
                   easing: 'ease-in-out',
                   offset: 100,
                   delay: 0,
                   disable: window.innerWidth < 768 ? true : false
               });
           }
       },
   
       /* ----------------------------------------
          تهيئة شاشة التحميل
          ---------------------------------------- */
       initLoadingScreen: function() {
           if (!this.elements.loadingScreen) {
               const loadingScreen = document.createElement('div');
               loadingScreen.className = 'loading-screen';
               loadingScreen.id = 'loadingScreen';
               loadingScreen.innerHTML = `
                   <div class="loading-spinner"></div>
                   <div class="loading-text">Easy Smile</div>
               `;
               document.body.appendChild(loadingScreen);
               this.elements.loadingScreen = loadingScreen;
           }
       },
   
       /* ----------------------------------------
          تهيئة قائمة الموبايل
          ---------------------------------------- */
       initMobileMenu: function() {
           if (!this.elements.mobileMenuBtn || !this.elements.mobileMenu) return;
           
           // إضافة روابط القائمة
           this.elements.mobileNavLinks.forEach(link => {
               link.addEventListener('click', () => this.closeMobileMenu());
           });
       },
   
       /* ----------------------------------------
          تبديل قائمة الموبايل
          ---------------------------------------- */
       toggleMobileMenu: function(e) {
           e?.stopPropagation();
           
           if (this.state.isMobileMenuOpen) {
               this.closeMobileMenu();
           } else {
               this.openMobileMenu();
           }
       },
   
       /* ----------------------------------------
          فتح قائمة الموبايل
          ---------------------------------------- */
       openMobileMenu: function() {
           this.elements.mobileMenu?.classList.add('mobile-menu--open');
           this.elements.mobileMenuBtn?.classList.add('active');
           this.state.isMobileMenuOpen = true;
           document.body.style.overflow = 'hidden';
           
           // تغيير الأيقونة
           const icon = this.elements.mobileMenuBtn?.querySelector('i');
           if (icon) {
               icon.classList.remove('fa-bars');
               icon.classList.add('fa-times');
           }
       },
   
       /* ----------------------------------------
          إغلاق قائمة الموبايل
          ---------------------------------------- */
       closeMobileMenu: function() {
           this.elements.mobileMenu?.classList.remove('mobile-menu--open');
           this.elements.mobileMenuBtn?.classList.remove('active');
           this.state.isMobileMenuOpen = false;
           document.body.style.overflow = '';
           
           // تغيير الأيقونة
           const icon = this.elements.mobileMenuBtn?.querySelector('i');
           if (icon) {
               icon.classList.remove('fa-times');
               icon.classList.add('fa-bars');
           }
       },
   
       /* ----------------------------------------
          إغلاق قائمة الموبايل عند التجاوب
          ---------------------------------------- */
       handleMobileMenuClose: function() {
           if (window.innerWidth >= 1024 && this.state.isMobileMenuOpen) {
               this.closeMobileMenu();
           }
       },
   
       /* ----------------------------------------
          تهيئة الهيدر عند التمرير
          ---------------------------------------- */
       initHeaderScroll: function() {
           this.handleHeaderScroll();
       },
   
       /* ----------------------------------------
          معالجة الهيدر عند التمرير
          ---------------------------------------- */
       handleHeaderScroll: function() {
           if (!this.elements.header) return;
           
           const scrollY = window.scrollY;
           
           if (scrollY > 100 && !this.state.isScrolled) {
               this.elements.header.classList.add('header--scrolled');
               this.state.isScrolled = true;
           } else if (scrollY <= 100 && this.state.isScrolled) {
               this.elements.header.classList.remove('header--scrolled');
               this.state.isScrolled = false;
           }
       },
   
       /* ----------------------------------------
          تهيئة زر العودة للأعلى
          ---------------------------------------- */
       initScrollToTop: function() {
           if (!this.elements.scrollTopBtn) {
               const btn = document.createElement('button');
               btn.className = 'scroll-top';
               btn.id = 'scrollToTop';
               btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
               document.body.appendChild(btn);
               this.elements.scrollTopBtn = btn;
               
               btn.addEventListener('click', () => this.scrollToTop());
           }
       },
   
       /* ----------------------------------------
          معالجة ظهور زر العودة للأعلى
          ---------------------------------------- */
       handleScrollToTopVisibility: function() {
           if (!this.elements.scrollTopBtn) return;
           
           if (window.scrollY > 500) {
               this.elements.scrollTopBtn.classList.add('scroll-top--visible');
           } else {
               this.elements.scrollTopBtn.classList.remove('scroll-top--visible');
           }
       },
   
       /* ----------------------------------------
          العودة للأعلى
          ---------------------------------------- */
       scrollToTop: function() {
           window.scrollTo({
               top: 0,
               behavior: 'smooth'
           });
       },
   
       /* ----------------------------------------
          تهيئة التمرير السلس
          ---------------------------------------- */
       initSmoothScroll: function() {
           document.querySelectorAll('a[href^="#"]').forEach(anchor => {
               anchor.addEventListener('click', (e) => this.handleSmoothScroll(e, anchor));
           });
       },
   
       /* ----------------------------------------
          معالجة التمرير السلس
          ---------------------------------------- */
       handleSmoothScroll: function(e, anchor) {
           const targetId = anchor.getAttribute('href');
           if (targetId === '#' || !targetId) return;
           
           const targetElement = document.querySelector(targetId);
           if (!targetElement) return;
           
           e.preventDefault();
           
           const headerOffset = this.elements.header?.offsetHeight || 80;
           const elementPosition = targetElement.getBoundingClientRect().top;
           const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
   
           window.scrollTo({
               top: offsetPosition,
               behavior: 'smooth'
           });
           
           // تحديث الرابط النشط
           this.updateActiveNav(targetId.substring(1));
       },
   
       /* ----------------------------------------
          تهيئة التنقل النشط
          ---------------------------------------- */
       initActiveNav: function() {
           this.handleActiveNav();
       },
   
       /* ----------------------------------------
          معالجة التنقل النشط
          ---------------------------------------- */
       handleActiveNav: function() {
           const scrollPosition = window.scrollY + 200;
           
           this.elements.sections.forEach(section => {
               const sectionTop = section.offsetTop;
               const sectionHeight = section.offsetHeight;
               const sectionId = section.getAttribute('id');
               
               if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                   this.updateActiveNav(sectionId);
               }
           });
       },
   
       /* ----------------------------------------
          تحديث الرابط النشط
          ---------------------------------------- */
       updateActiveNav: function(sectionId) {
           if (!sectionId || this.state.activeSection === sectionId) return;
           
           this.state.activeSection = sectionId;
           
           // تحديث روابط سطح المكتب
           this.elements.navLinks.forEach(link => {
               const href = link.getAttribute('href')?.substring(1);
               if (href === sectionId) {
                   link.classList.add('nav__link--active');
               } else {
                   link.classList.remove('nav__link--active');
               }
           });
           
           // تحديث روابط الموبايل
           this.elements.mobileNavLinks.forEach(link => {
               const href = link.getAttribute('href')?.substring(1);
               if (href === sectionId) {
                   link.classList.add('mobile-menu__link--active');
               } else {
                   link.classList.remove('mobile-menu__link--active');
               }
           });
       },
   
       /* ----------------------------------------
          تهيئة عداد الإحصائيات
          ---------------------------------------- */
       initCounterAnimation: function() {
           this.elements.statNumbers.forEach(stat => {
               const target = parseInt(stat.getAttribute('data-target') || stat.textContent);
               stat.setAttribute('data-target', target);
               stat.textContent = '0';
           });
       },
   
       /* ----------------------------------------
          تحديث الإحصائيات
          ---------------------------------------- */
       initStatistics: function() {
           const observer = new IntersectionObserver((entries) => {
               entries.forEach(entry => {
                   if (entry.isIntersecting) {
                       this.animateNumbers();
                       observer.unobserve(entry.target);
                   }
               });
           }, { threshold: 0.5 });
           
           this.elements.statNumbers.forEach(stat => {
               observer.observe(stat);
           });
       },
   
       /* ----------------------------------------
          تحريك الأرقام
          ---------------------------------------- */
       animateNumbers: function() {
           this.elements.statNumbers.forEach(stat => {
               const target = parseInt(stat.getAttribute('data-target'));
               this.animateNumber(stat, 0, target, 2000);
           });
       },
   
       /* ----------------------------------------
          تحريك رقم واحد
          ---------------------------------------- */
       animateNumber: function(element, start, end, duration) {
           let startTimestamp = null;
           
           const step = (timestamp) => {
               if (!startTimestamp) startTimestamp = timestamp;
               const progress = Math.min((timestamp - startTimestamp) / duration, 1);
               const current = Math.floor(progress * (end - start) + start);
               element.textContent = current.toLocaleString();
               
               if (progress < 1) {
                   window.requestAnimationFrame(step);
               } else {
                   element.textContent = end.toLocaleString();
               }
           };
           
           window.requestAnimationFrame(step);
       },
   
       /* ----------------------------------------
          تهيئة التحقق من النموذج
          ---------------------------------------- */
       initFormValidation: function() {
           // إضافة التحقق المخصص
       },
   
       /* ----------------------------------------
          معالجة تقديم النموذج
          ---------------------------------------- */
       handleFormSubmit: function(e) {
           e.preventDefault();
           
           if (this.state.formSubmitting) return;
           
           this.state.formSubmitting = true;
           
           const form = e.target;
           const formData = new FormData(form);
           const data = Object.fromEntries(formData.entries());
           
           // التحقق من البيانات
           if (!this.validateForm(data)) {
               this.state.formSubmitting = false;
               return;
           }
           
           // إظهار رسالة التحميل
           this.showFormLoading(form);
           
           // محاكاة إرسال النموذج
           setTimeout(() => {
               this.hideFormLoading(form);
               this.showFormSuccess();
               form.reset();
               this.state.formSubmitting = false;
           }, 2000);
       },
   
       /* ----------------------------------------
          التحقق من صحة النموذج
          ---------------------------------------- */
       validateForm: function(data) {
           // التحقق من الاسم
           if (!data.name || data.name.trim().length < 3) {
               this.showFormError('الاسم يجب أن يكون 3 أحرف على الأقل');
               return false;
           }
           
           // التحقق من رقم الهاتف
           const phoneRegex = /^01[0-9]{9}$/;
           if (!data.phone || !phoneRegex.test(data.phone.replace(/\s/g, ''))) {
               this.showFormError('رقم الهاتف غير صحيح');
               return false;
           }
           
           // التحقق من البريد الإلكتروني
           const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
           if (data.email && !emailRegex.test(data.email)) {
               this.showFormError('البريد الإلكتروني غير صحيح');
               return false;
           }
           
           // التحقق من الرسالة
           if (!data.message || data.message.trim().length < 10) {
               this.showFormError('الرسالة يجب أن تكون 10 أحرف على الأقل');
               return false;
           }
           
           return true;
       },
   
       /* ----------------------------------------
          إظهار خطأ النموذج
          ---------------------------------------- */
       showFormError: function(message) {
           // إنشاء عنصر الخطأ
           const toast = document.createElement('div');
           toast.className = 'toast toast--error';
           toast.innerHTML = `
               <i class="fas fa-exclamation-circle"></i>
               <span>${message}</span>
           `;
           
           document.body.appendChild(toast);
           
           setTimeout(() => {
               toast.classList.add('toast--show');
           }, 100);
           
           setTimeout(() => {
               toast.classList.remove('toast--show');
               setTimeout(() => toast.remove(), 300);
           }, 3000);
       },
   
       /* ----------------------------------------
          إظهار نجاح النموذج
          ---------------------------------------- */
       showFormSuccess: function() {
           const toast = document.createElement('div');
           toast.className = 'toast toast--success';
           toast.innerHTML = `
               <i class="fas fa-check-circle"></i>
               <span>تم إرسال رسالتك بنجاح، سنتواصل معك قريباً</span>
           `;
           
           document.body.appendChild(toast);
           
           setTimeout(() => {
               toast.classList.add('toast--show');
           }, 100);
           
           setTimeout(() => {
               toast.classList.remove('toast--show');
               setTimeout(() => toast.remove(), 300);
           }, 3000);
       },
   
       /* ----------------------------------------
          إظهار تحميل النموذج
          ---------------------------------------- */
       showFormLoading: function(form) {
           const button = form.querySelector('button[type="submit"]');
           if (!button) return;
           
           button.disabled = true;
           const originalText = button.innerHTML;
           button.dataset.originalText = originalText;
           button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
       },
   
       /* ----------------------------------------
          إخفاء تحميل النموذج
          ---------------------------------------- */
       hideFormLoading: function(form) {
           const button = form.querySelector('button[type="submit"]');
           if (!button) return;
           
           button.disabled = false;
           button.innerHTML = button.dataset.originalText || 'إرسال الرسالة';
       },
   
       /* ----------------------------------------
          تهيئة روابط الواتساب
          ---------------------------------------- */
       initWhatsAppLinks: function() {
           const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
           
           whatsappLinks.forEach(link => {
               const href = link.getAttribute('href');
               if (!href.includes('text=')) {
                   const newHref = href + '?text=' + this.config.whatsappMessage;
                   link.setAttribute('href', newHref);
               }
           });
       },
   
       /* ----------------------------------------
          تهيئة السنة الحالية
          ---------------------------------------- */
       initCurrentYear: function() {
           this.elements.yearElements.forEach(el => {
               el.textContent = this.state.currentYear;
           });
       },
   
       /* ----------------------------------------
          تهيئة رسالة الترحيب في الكونسول
          ---------------------------------------- */
       initConsoleWelcome: function() {
           console.log('%c✨ Easy Smile ✨', 'font-size: 24px; color: #06b6d4; font-weight: bold;');
           console.log('%cد. محمد شعبى شيع - إبتسم من قلبك', 'font-size: 18px; color: #0891b2;');
           console.log('%c📞 012 20207720', 'font-size: 16px; color: #22c55e;');
           console.log('%c📍 مدينة نصر | المرج', 'font-size: 16px; color: #f59e0b;');
           console.log('%cتم التطوير بواسطة Momen Aboud', 'font-size: 14px; color: #9ca3af;');
           
           // عرض إحصائيات الموقع
           console.table({
               'اسم العيادة': this.config.clinicName,
               'الدكتور': this.config.doctorName,
               'الهاتف': this.config.phoneFormatted,
               'سنوات الخبرة': this.config.stats.years,
               'الحالات الناجحة': this.config.stats.patients.toLocaleString(),
               'رضا المرضى': this.config.stats.satisfaction + '%'
           });
       },
   
       /* ----------------------------------------
          تهيئة التحميل البطيء للصور
          ---------------------------------------- */
       initLazyLoading: function() {
           if ('IntersectionObserver' in window) {
               const imageObserver = new IntersectionObserver((entries, observer) => {
                   entries.forEach(entry => {
                       if (entry.isIntersecting) {
                           const img = entry.target;
                           const src = img.getAttribute('data-src');
                           
                           if (src) {
                               img.src = src;
                               img.removeAttribute('data-src');
                           }
                           
                           imageObserver.unobserve(img);
                       }
                   });
               });
               
               this.elements.lazyImages.forEach(img => imageObserver.observe(img));
           }
       },
   
       /* ----------------------------------------
          تهيئة التلميحات
          ---------------------------------------- */
       initTooltips: function() {
           const tooltips = document.querySelectorAll('[data-tooltip]');
           
           tooltips.forEach(element => {
               const tooltipText = element.getAttribute('data-tooltip');
               
               element.addEventListener('mouseenter', () => {
                   const tooltip = document.createElement('div');
                   tooltip.className = 'tooltip';
                   tooltip.textContent = tooltipText;
                   
                   element.appendChild(tooltip);
                   
                   setTimeout(() => {
                       tooltip.classList.add('tooltip--show');
                   }, 10);
               });
               
               element.addEventListener('mouseleave', () => {
                   const tooltip = element.querySelector('.tooltip');
                   if (tooltip) {
                       tooltip.classList.remove('tooltip--show');
                       setTimeout(() => tooltip.remove(), 200);
                   }
               });
           });
       },
   
       /* ----------------------------------------
          تهيئة العودة للأعلى
          ---------------------------------------- */
       initBackToTop: function() {
           this.handleScrollToTopVisibility();
       },
   
       /* ----------------------------------------
          معالجة التجاوب
          ---------------------------------------- */
       handleResponsive: function() {
           if (window.innerWidth < 768) {
               document.body.classList.add('is-mobile');
           } else {
               document.body.classList.remove('is-mobile');
           }
       },
   
       /* ----------------------------------------
          معالجة البارالاكس
          ---------------------------------------- */
       handleParallax: function() {
           const parallaxElements = document.querySelectorAll('[data-parallax]');
           
           parallaxElements.forEach(element => {
               const speed = element.getAttribute('data-parallax') || 0.5;
               const yPos = window.scrollY * speed;
               element.style.transform = `translateY(${yPos}px)`;
           });
       },
   
       /* ----------------------------------------
          معالجة الظهور عند التمرير
          ---------------------------------------- */
       handleRevealOnScroll: function() {
           const revealElements = document.querySelectorAll('[data-reveal]');
           
           revealElements.forEach(element => {
               const elementTop = element.getBoundingClientRect().top;
               const windowHeight = window.innerHeight;
               
               if (elementTop < windowHeight - 100) {
                   element.classList.add('revealed');
               }
           });
       },
   
       /* ----------------------------------------
          التحقق من الهاش
          ---------------------------------------- */
       checkHash: function() {
           const hash = window.location.hash;
           if (hash) {
               setTimeout(() => {
                   const targetElement = document.querySelector(hash);
                   if (targetElement) {
                       const headerOffset = this.elements.header?.offsetHeight || 80;
                       const elementPosition = targetElement.getBoundingClientRect().top;
                       const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                       
                       window.scrollTo({
                           top: offsetPosition,
                           behavior: 'smooth'
                       });
                       
                       this.updateActiveNav(hash.substring(1));
                   }
               }, 500);
           }
       },
   
       /* ----------------------------------------
          تبديل الوضع المظلم
          ---------------------------------------- */
       toggleDarkMode: function() {
           document.body.classList.toggle('dark-mode');
           this.state.isDarkMode = document.body.classList.contains('dark-mode');
           
           const icon = this.elements.darkModeToggle?.querySelector('i');
           if (icon) {
               if (this.state.isDarkMode) {
                   icon.classList.remove('fa-moon');
                   icon.classList.add('fa-sun');
               } else {
                   icon.classList.remove('fa-sun');
                   icon.classList.add('fa-moon');
               }
           }
           
           // حفظ التفضيل
           localStorage.setItem('darkMode', this.state.isDarkMode ? 'enabled' : 'disabled');
           
           // إطلاق حدث مخصص
           window.dispatchEvent(new CustomEvent('darkModeToggle', {
               detail: { enabled: this.state.isDarkMode }
           }));
       },
   
       /* ----------------------------------------
          تحميل التفضيلات المحفوظة
          ---------------------------------------- */
       loadSavedPreferences: function() {
           const savedDarkMode = localStorage.getItem('darkMode');
           
           if (savedDarkMode === 'enabled') {
               document.body.classList.add('dark-mode');
               this.state.isDarkMode = true;
               
               const icon = this.elements.darkModeToggle?.querySelector('i');
               if (icon) {
                   icon.classList.remove('fa-moon');
                   icon.classList.add('fa-sun');
               }
           }
       }
   };
   
   /* ----------------------------------------
      تهيئة الموقع بعد تحميل الصفحة
      ---------------------------------------- */
   document.addEventListener('DOMContentLoaded', () => {
       EasySmile.init();
       EasySmile.loadSavedPreferences();
   });
   
   /* ----------------------------------------
      إضافة كلاس للتحميل
      ---------------------------------------- */
   window.addEventListener('load', () => {
       document.body.classList.add('loaded');
   });
   
   /* ----------------------------------------
      تصدير للاستخدام العام
      ---------------------------------------- */
   window.EasySmile = EasySmile;