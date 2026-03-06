/* ========================================
   Easy Smile Dental Clinic - Advanced Sliders
   Created by Momen Aboud
   Version: 3.0.0
   ======================================== */

   'use strict';

   const EasySmileSliders = {
       
       /* ----------------------------------------
          تهيئة جميع السلايدرات
          ---------------------------------------- */
       init: function() {
           this.initBeforeAfterSliders();
           this.initTestimonialsSlider();
           this.initGallerySlider();
           this.initServicesSlider();
           this.initTeamSlider();
           this.initBlogSlider();
       },
   
       /* ----------------------------------------
          سلايدرات قبل وبعد
          ---------------------------------------- */
       initBeforeAfterSliders: function() {
           const sliders = document.querySelectorAll('.comparison-card__slider');
           
           sliders.forEach((slider, index) => {
               this.createBeforeAfterSlider(slider, index);
           });
       },
   
       /* ----------------------------------------
          إنشاء سلايدر قبل وبعد
          ---------------------------------------- */
       createBeforeAfterSlider: function(slider, index) {
           const afterImg = slider.querySelector('.comparison-card__image--after');
           const handle = slider.querySelector('.comparison-card__handle');
           const range = slider.querySelector('.comparison-card__range');
           
           if (!afterImg || !handle || !range) return;
           
           // تعيين معرف فريد
           slider.id = `comparison-${index}`;
           
           const updateSlider = (value) => {
               const percent = value / 100;
               afterImg.style.clipPath = `polygon(${percent * 100}% 0, 100% 0, 100% 100%, ${percent * 100}% 100%)`;
               handle.style.left = `${percent * 100}%`;
           };
           
           // تحديث من الـ range
           range.addEventListener('input', (e) => {
               updateSlider(e.target.value);
           });
           
           // تفعيل السحب على المقبض
           let isDragging = false;
           
           const startDrag = (e) => {
               isDragging = true;
               e.preventDefault();
               slider.classList.add('dragging');
           };
           
           const onDrag = (e) => {
               if (!isDragging) return;
               
               const rect = slider.getBoundingClientRect();
               let x = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
               x = x - rect.left;
               x = Math.max(0, Math.min(x, rect.width));
               const percent = (x / rect.width) * 100;
               range.value = percent;
               updateSlider(percent);
           };
           
           const stopDrag = () => {
               isDragging = false;
               slider.classList.remove('dragging');
           };
           
           // أحداث الماوس
           handle.addEventListener('mousedown', startDrag);
           window.addEventListener('mousemove', onDrag);
           window.addEventListener('mouseup', stopDrag);
           
           // أحداث اللمس
           handle.addEventListener('touchstart', startDrag);
           window.addEventListener('touchmove', onDrag);
           window.addEventListener('touchend', stopDrag);
           
           // تحديث أولي
           updateSlider(range.value);
           
           // تخزين المرجع
           slider.sliderData = {
               afterImg,
               handle,
               range,
               updateSlider
           };
       },
   
       /* ----------------------------------------
          إعادة ضبط سلايدر
          ---------------------------------------- */
       resetSlider: function(sliderId) {
           const slider = document.getElementById(sliderId);
           if (slider && slider.sliderData) {
               slider.sliderData.range.value = 50;
               slider.sliderData.updateSlider(50);
           }
       },
   
       /* ----------------------------------------
          سلايدر آراء المرضى
          ---------------------------------------- */
       initTestimonialsSlider: function() {
           const testimonialsSlider = document.querySelector('.testimonials-slider');
           if (!testimonialsSlider) return;
           
           if (typeof Swiper !== 'undefined') {
               new Swiper('.testimonials-slider', {
                   slidesPerView: 1,
                   spaceBetween: 30,
                   loop: true,
                   autoplay: {
                       delay: 5000,
                       disableOnInteraction: false,
                   },
                   pagination: {
                       el: '.swiper-pagination',
                       clickable: true,
                   },
                   navigation: {
                       nextEl: '.swiper-button-next',
                       prevEl: '.swiper-button-prev',
                   },
                   breakpoints: {
                       640: {
                           slidesPerView: 1,
                       },
                       768: {
                           slidesPerView: 2,
                       },
                       1024: {
                           slidesPerView: 3,
                       },
                   },
                   on: {
                       init: function() {
                           console.log('Testimonials slider initialized');
                       },
                   },
               });
           } else {
               console.warn('Swiper library not loaded');
               this.fallbackTestimonialsSlider();
           }
       },
   
       /* ----------------------------------------
          سلايدر بديل في حالة عدم وجود Swiper
          ---------------------------------------- */
       fallbackTestimonialsSlider: function() {
           const container = document.querySelector('.testimonials-slider');
           if (!container) return;
           
           const slides = container.querySelectorAll('.testimonial-card');
           let currentSlide = 0;
           
           // إخفاء جميع الشرائح ما عدا الأولى
           slides.forEach((slide, index) => {
               if (index !== 0) {
                   slide.style.display = 'none';
               }
           });
           
           // إنشاء أزرار التنقل
           const nav = document.createElement('div');
           nav.className = 'testimonials-nav';
           nav.innerHTML = `
               <button class="testimonials-nav__prev"><i class="fas fa-chevron-right"></i></button>
               <button class="testimonials-nav__next"><i class="fas fa-chevron-left"></i></button>
           `;
           container.appendChild(nav);
           
           const showSlide = (index) => {
               slides.forEach((slide, i) => {
                   slide.style.display = i === index ? 'block' : 'none';
               });
           };
           
           nav.querySelector('.testimonials-nav__prev').addEventListener('click', () => {
               currentSlide = (currentSlide - 1 + slides.length) % slides.length;
               showSlide(currentSlide);
           });
           
           nav.querySelector('.testimonials-nav__next').addEventListener('click', () => {
               currentSlide = (currentSlide + 1) % slides.length;
               showSlide(currentSlide);
           });
       },
   
       /* ----------------------------------------
          سلايدر معرض الصور
          ---------------------------------------- */
       initGallerySlider: function() {
           const gallerySlider = document.querySelector('.gallery-slider');
           if (!gallerySlider) return;
           
           if (typeof Swiper !== 'undefined') {
               new Swiper('.gallery-slider', {
                   slidesPerView: 1,
                   spaceBetween: 20,
                   loop: true,
                   autoplay: {
                       delay: 4000,
                       disableOnInteraction: false,
                   },
                   pagination: {
                       el: '.swiper-pagination',
                       clickable: true,
                   },
                   navigation: {
                       nextEl: '.swiper-button-next',
                       prevEl: '.swiper-button-prev',
                   },
                   breakpoints: {
                       640: {
                           slidesPerView: 2,
                       },
                       1024: {
                           slidesPerView: 3,
                       },
                       1280: {
                           slidesPerView: 4,
                       },
                   },
               });
           }
       },
   
       /* ----------------------------------------
          سلايدر الخدمات
          ---------------------------------------- */
       initServicesSlider: function() {
           const servicesSlider = document.querySelector('.services-slider');
           if (!servicesSlider) return;
           
           if (typeof Swiper !== 'undefined') {
               new Swiper('.services-slider', {
                   slidesPerView: 1,
                   spaceBetween: 30,
                   loop: true,
                   autoplay: {
                       delay: 6000,
                       disableOnInteraction: false,
                   },
                   pagination: {
                       el: '.swiper-pagination',
                       clickable: true,
                   },
                   breakpoints: {
                       640: {
                           slidesPerView: 2,
                       },
                       1024: {
                           slidesPerView: 3,
                       },
                   },
               });
           }
       },
   
       /* ----------------------------------------
          سلايدر الفريق
          ---------------------------------------- */
       initTeamSlider: function() {
           const teamSlider = document.querySelector('.team-slider');
           if (!teamSlider) return;
           
           if (typeof Swiper !== 'undefined') {
               new Swiper('.team-slider', {
                   slidesPerView: 1,
                   spaceBetween: 30,
                   loop: true,
                   autoplay: {
                       delay: 5000,
                       disableOnInteraction: false,
                   },
                   pagination: {
                       el: '.swiper-pagination',
                       clickable: true,
                   },
                   breakpoints: {
                       640: {
                           slidesPerView: 2,
                       },
                       1024: {
                           slidesPerView: 3,
                       },
                       1280: {
                           slidesPerView: 4,
                       },
                   },
               });
           }
       },
   
       /* ----------------------------------------
          سلايدر المدونة
          ---------------------------------------- */
       initBlogSlider: function() {
           const blogSlider = document.querySelector('.blog-slider');
           if (!blogSlider) return;
           
           if (typeof Swiper !== 'undefined') {
               new Swiper('.blog-slider', {
                   slidesPerView: 1,
                   spaceBetween: 30,
                   loop: true,
                   autoplay: {
                       delay: 5500,
                       disableOnInteraction: false,
                   },
                   pagination: {
                       el: '.swiper-pagination',
                       clickable: true,
                   },
                   breakpoints: {
                       640: {
                           slidesPerView: 2,
                       },
                       1024: {
                           slidesPerView: 3,
                       },
                   },
               });
           }
       },
   
       /* ----------------------------------------
          تحديث جميع السلايدرات
          ---------------------------------------- */
       refreshSliders: function() {
           this.initBeforeAfterSliders();
           
           if (typeof Swiper !== 'undefined') {
               const swipers = document.querySelectorAll('.swiper-container');
               swipers.forEach(swiperEl => {
                   if (swiperEl.swiper) {
                       swiperEl.swiper.update();
                   }
               });
           }
       },
   
       /* ----------------------------------------
          تدمير جميع السلايدرات
          ---------------------------------------- */
       destroySliders: function() {
           if (typeof Swiper !== 'undefined') {
               const swipers = document.querySelectorAll('.swiper-container');
               swipers.forEach(swiperEl => {
                   if (swiperEl.swiper) {
                       swiperEl.swiper.destroy(true, true);
                   }
               });
           }
       },
   };
   
   /* ----------------------------------------
      تهيئة السلايدرات بعد تحميل الصفحة
      ---------------------------------------- */
   document.addEventListener('DOMContentLoaded', () => {
       EasySmileSliders.init();
   });
   
   /* ----------------------------------------
      إعادة تهيئة السلايدرات عند تغيير حجم النافذة
      ---------------------------------------- */
   window.addEventListener('resize', () => {
       setTimeout(() => {
           EasySmileSliders.refreshSliders();
       }, 200);
   });
   
   /* ----------------------------------------
      تصدير للاستخدام العام
      ---------------------------------------- */
   window.EasySmileSliders = EasySmileSliders;