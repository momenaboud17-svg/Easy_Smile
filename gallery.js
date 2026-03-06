/* ========================================
   Easy Smile Dental Clinic - Advanced Gallery
   Created by Momen Aboud
   Version: 3.0.0
   ======================================== */

   'use strict';

   const EasySmileGallery = {
       
       /* ----------------------------------------
          تهيئة المعرض
          ---------------------------------------- */
       init: function() {
           this.createLightbox();
           this.initGalleryItems();
           this.initFilters();
           this.initLightboxEvents();
       },
   
       /* ----------------------------------------
          إنشاء عنصر الـ Lightbox
          ---------------------------------------- */
       createLightbox: function() {
           // التحقق من وجود الـ Lightbox مسبقاً
           if (document.getElementById('galleryLightbox')) return;
           
           const lightbox = document.createElement('div');
           lightbox.id = 'galleryLightbox';
           lightbox.className = 'gallery-lightbox';
           lightbox.innerHTML = `
               <div class="gallery-lightbox__overlay"></div>
               <div class="gallery-lightbox__container">
                   <button class="gallery-lightbox__close" aria-label="إغلاق">
                       <i class="fas fa-times"></i>
                   </button>
                   <button class="gallery-lightbox__prev" aria-label="السابق">
                       <i class="fas fa-chevron-right"></i>
                   </button>
                   <button class="gallery-lightbox__next" aria-label="التالي">
                       <i class="fas fa-chevron-left"></i>
                   </button>
                   <div class="gallery-lightbox__content">
                       <img src="" alt="" class="gallery-lightbox__image">
                       <div class="gallery-lightbox__caption"></div>
                   </div>
                   <div class="gallery-lightbox__counter">
                       <span class="gallery-lightbox__current">0</span> / 
                       <span class="gallery-lightbox__total">0</span>
                   </div>
                   <div class="gallery-lightbox__thumbnails"></div>
               </div>
           `;
           
           document.body.appendChild(lightbox);
           
           this.lightbox = lightbox;
           this.lightboxImage = lightbox.querySelector('.gallery-lightbox__image');
           this.lightboxCaption = lightbox.querySelector('.gallery-lightbox__caption');
           this.lightboxCurrent = lightbox.querySelector('.gallery-lightbox__current');
           this.lightboxTotal = lightbox.querySelector('.gallery-lightbox__total');
           this.lightboxThumbnails = lightbox.querySelector('.gallery-lightbox__thumbnails');
           
           this.currentIndex = 0;
           this.galleryItems = [];
       },
   
       /* ----------------------------------------
          تهيئة عناصر المعرض
          ---------------------------------------- */
       initGalleryItems: function() {
           const galleryItems = document.querySelectorAll('.gallery-item, .comparison-card, .blog-card, .team-card, .service-card');
           
           galleryItems.forEach((item, index) => {
               // إضافة مؤشر
               item.setAttribute('data-gallery-index', index);
               
               // جلب الصورة
               const img = item.querySelector('img');
               if (!img) return;
               
               // جلب العنوان
               const title = item.querySelector('.gallery-item__title, .comparison-card__title, .blog-card__title, .team-card__name, .service-card__title');
               const description = item.querySelector('.gallery-item__subtitle, .comparison-card__patient, .blog-card__excerpt, .team-card__position, .service-card__description');
               
               // تخزين بيانات الصورة
               this.galleryItems.push({
                   element: item,
                   src: img.src,
                   alt: img.alt || 'صورة المعرض',
                   title: title ? title.textContent : '',
                   description: description ? description.textContent : '',
                   thumbnail: img.src
               });
               
               // إضافة حدث النقر
               item.addEventListener('click', (e) => {
                   e.preventDefault();
                   this.openLightbox(index);
               });
               
               // إضافة مؤشر بصري
               item.classList.add('has-gallery');
           });
           
           // تحديث العدد الإجمالي
           if (this.lightboxTotal) {
               this.lightboxTotal.textContent = this.galleryItems.length;
           }
       },
   
       /* ----------------------------------------
          فتح الـ Lightbox
          ---------------------------------------- */
       openLightbox: function(index) {
           if (!this.galleryItems.length) return;
           
           this.currentIndex = index;
           this.updateLightboxContent();
           this.updateThumbnails();
           
           this.lightbox.classList.add('gallery-lightbox--show');
           document.body.style.overflow = 'hidden';
           
           // إطلاق حدث
           window.dispatchEvent(new CustomEvent('galleryOpened', {
               detail: { index: this.currentIndex }
           }));
       },
   
       /* ----------------------------------------
          إغلاق الـ Lightbox
          ---------------------------------------- */
       closeLightbox: function() {
           this.lightbox.classList.remove('gallery-lightbox--show');
           document.body.style.overflow = '';
           
           // إطلاق حدث
           window.dispatchEvent(new CustomEvent('galleryClosed'));
       },
   
       /* ----------------------------------------
          تحديث محتوى الـ Lightbox
          ---------------------------------------- */
       updateLightboxContent: function() {
           const item = this.galleryItems[this.currentIndex];
           if (!item) return;
           
           this.lightboxImage.src = item.src;
           this.lightboxImage.alt = item.alt;
           
           // تحديث التسمية
           let caption = '';
           if (item.title) {
               caption += `<h3 class="gallery-lightbox__title">${item.title}</h3>`;
           }
           if (item.description) {
               caption += `<p class="gallery-lightbox__description">${item.description}</p>`;
           }
           this.lightboxCaption.innerHTML = caption;
           
           // تحديث العداد
           this.lightboxCurrent.textContent = this.currentIndex + 1;
           
           // تحديث حالة الأزرار
           this.updateNavButtons();
       },
   
       /* ----------------------------------------
          تحديث أزرار التنقل
          ---------------------------------------- */
       updateNavButtons: function() {
           const prevBtn = this.lightbox.querySelector('.gallery-lightbox__prev');
           const nextBtn = this.lightbox.querySelector('.gallery-lightbox__next');
           
           if (this.galleryItems.length <= 1) {
               prevBtn.style.display = 'none';
               nextBtn.style.display = 'none';
               return;
           }
           
           prevBtn.style.display = 'flex';
           nextBtn.style.display = 'flex';
       },
   
       /* ----------------------------------------
          تحديث الصور المصغرة
          ---------------------------------------- */
       updateThumbnails: function() {
           if (!this.lightboxThumbnails) return;
           
           let html = '';
           this.galleryItems.forEach((item, index) => {
               html += `
                   <div class="gallery-lightbox__thumbnail ${index === this.currentIndex ? 'active' : ''}" data-index="${index}">
                       <img src="${item.thumbnail}" alt="${item.alt}">
                   </div>
               `;
           });
           
           this.lightboxThumbnails.innerHTML = html;
           
           // إضافة أحداث النقر على الصور المصغرة
           this.lightboxThumbnails.querySelectorAll('.gallery-lightbox__thumbnail').forEach(thumb => {
               thumb.addEventListener('click', () => {
                   const index = parseInt(thumb.dataset.index);
                   this.goToSlide(index);
               });
           });
       },
   
       /* ----------------------------------------
          الانتقال إلى صورة محددة
          ---------------------------------------- */
       goToSlide: function(index) {
           if (index < 0) index = this.galleryItems.length - 1;
           if (index >= this.galleryItems.length) index = 0;
           
           this.currentIndex = index;
           this.updateLightboxContent();
           this.updateThumbnails();
           
           // تأثير حركي
           this.lightboxImage.classList.add('gallery-lightbox__image--transition');
           setTimeout(() => {
               this.lightboxImage.classList.remove('gallery-lightbox__image--transition');
           }, 300);
       },
   
       /* ----------------------------------------
          الصورة التالية
          ---------------------------------------- */
       nextSlide: function() {
           this.goToSlide(this.currentIndex + 1);
       },
   
       /* ----------------------------------------
          الصورة السابقة
          ---------------------------------------- */
       prevSlide: function() {
           this.goToSlide(this.currentIndex - 1);
       },
   
       /* ----------------------------------------
          تهيئة أحداث الـ Lightbox
          ---------------------------------------- */
       initLightboxEvents: function() {
           if (!this.lightbox) return;
           
           // إغلاق
           const closeBtn = this.lightbox.querySelector('.gallery-lightbox__close');
           const overlay = this.lightbox.querySelector('.gallery-lightbox__overlay');
           
           closeBtn.addEventListener('click', () => this.closeLightbox());
           overlay.addEventListener('click', () => this.closeLightbox());
           
           // تنقل
           const prevBtn = this.lightbox.querySelector('.gallery-lightbox__prev');
           const nextBtn = this.lightbox.querySelector('.gallery-lightbox__next');
           
           prevBtn.addEventListener('click', () => this.prevSlide());
           nextBtn.addEventListener('click', () => this.nextSlide());
           
           // أحداث لوحة المفاتيح
           document.addEventListener('keydown', (e) => {
               if (!this.lightbox.classList.contains('gallery-lightbox--show')) return;
               
               switch(e.key) {
                   case 'Escape':
                       this.closeLightbox();
                       break;
                   case 'ArrowLeft':
                       this.nextSlide();
                       break;
                   case 'ArrowRight':
                       this.prevSlide();
                       break;
               }
           });
           
           // أحداث اللمس (سحب)
           let touchStartX = 0;
           let touchEndX = 0;
           
           this.lightbox.addEventListener('touchstart', (e) => {
               touchStartX = e.changedTouches[0].screenX;
           }, { passive: true });
           
           this.lightbox.addEventListener('touchend', (e) => {
               touchEndX = e.changedTouches[0].screenX;
               const diff = touchStartX - touchEndX;
               
               if (Math.abs(diff) > 50) {
                   if (diff > 0) {
                       this.nextSlide();
                   } else {
                       this.prevSlide();
                   }
               }
           }, { passive: true });
       },
   
       /* ----------------------------------------
          تهيئة تصفية المعرض
          ---------------------------------------- */
       initFilters: function() {
           const filterButtons = document.querySelectorAll('.gallery-filter');
           if (!filterButtons.length) return;
           
           filterButtons.forEach(button => {
               button.addEventListener('click', () => {
                   const filter = button.dataset.filter;
                   
                   // تحديث حالة الأزرار
                   filterButtons.forEach(btn => btn.classList.remove('active'));
                   button.classList.add('active');
                   
                   // تصفية العناصر
                   this.filterGallery(filter);
               });
           });
       },
   
       /* ----------------------------------------
          تصفية عناصر المعرض
          ---------------------------------------- */
       filterGallery: function(filter) {
           const items = document.querySelectorAll('.gallery-item, .comparison-card, .blog-card, .team-card');
           
           items.forEach(item => {
               if (filter === 'all' || item.classList.contains(filter)) {
                   item.style.display = 'block';
                   setTimeout(() => {
                       item.style.opacity = '1';
                       item.style.transform = 'scale(1)';
                   }, 50);
               } else {
                   item.style.opacity = '0';
                   item.style.transform = 'scale(0.8)';
                   setTimeout(() => {
                       item.style.display = 'none';
                   }, 300);
               }
           });
           
           // إعادة تهيئة السلايدرات بعد التصفية
           setTimeout(() => {
               if (window.EasySmileSliders) {
                   window.EasySmileSliders.refreshSliders();
               }
           }, 350);
       },
   
       /* ----------------------------------------
          تحميل المزيد من الصور
          ---------------------------------------- */
       loadMore: function() {
           // يمكن إضافة منطق تحميل المزيد هنا
       },
   
       /* ----------------------------------------
          تحديث المعرض
          ---------------------------------------- */
       refresh: function() {
           this.galleryItems = [];
           this.initGalleryItems();
       },
   
       /* ----------------------------------------
          الحصول على الصورة الحالية
          ---------------------------------------- */
       getCurrentImage: function() {
           return this.galleryItems[this.currentIndex];
       },
   
       /* ----------------------------------------
          الحصول على جميع الصور
          ---------------------------------------- */
       getAllImages: function() {
           return this.galleryItems;
       },
   
       /* ----------------------------------------
          تصدير الصور
          ---------------------------------------- */
       exportImages: function() {
           return this.galleryItems.map(item => ({
               src: item.src,
               alt: item.alt,
               title: item.title
           }));
       },
   };
   
   /* ----------------------------------------
      تهيئة المعرض بعد تحميل الصفحة
      ---------------------------------------- */
   document.addEventListener('DOMContentLoaded', () => {
       EasySmileGallery.init();
   });
   
   /* ----------------------------------------
      إعادة تهيئة المعرض عند تحميل محتوى جديد
      ---------------------------------------- */
   const galleryObserver = new MutationObserver(() => {
       EasySmileGallery.refresh();
   });
   
   galleryObserver.observe(document.body, {
       childList: true,
       subtree: true
   });
   
   /* ----------------------------------------
      تصدير للاستخدام العام
      ---------------------------------------- */
   window.EasySmileGallery = EasySmileGallery;