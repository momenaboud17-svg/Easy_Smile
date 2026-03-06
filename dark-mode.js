/* ========================================
   Easy Smile Dental Clinic - Dark Mode
   Created by Momen Aboud
   Version: 3.0.0
   ======================================== */

   'use strict';

   const EasySmileDarkMode = {
       
       /* ----------------------------------------
          تهيئة الوضع المظلم
          ---------------------------------------- */
       init: function() {
           this.toggle = document.getElementById('darkModeToggle');
           if (!this.toggle) return;
           
           this.icon = this.toggle.querySelector('i');
           this.body = document.body;
           
           this.loadSavedPreference();
           this.bindEvents();
           this.checkSystemPreference();
       },
   
       /* ----------------------------------------
          تحميل التفضيل المحفوظ
          ---------------------------------------- */
       loadSavedPreference: function() {
           const savedMode = localStorage.getItem('darkMode');
           
           if (savedMode === 'enabled') {
               this.enable();
           } else if (savedMode === 'disabled') {
               this.disable();
           }
       },
   
       /* ----------------------------------------
          التحقق من تفضيل النظام
          ---------------------------------------- */
       checkSystemPreference: function() {
           const savedMode = localStorage.getItem('darkMode');
           
           if (!savedMode && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
               this.enable();
           }
       },
   
       /* ----------------------------------------
          ربط الأحداث
          ---------------------------------------- */
       bindEvents: function() {
           this.toggle.addEventListener('click', () => this.toggleMode());
           
           window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
               const savedMode = localStorage.getItem('darkMode');
               if (!savedMode) {
                   if (e.matches) {
                       this.enable();
                   } else {
                       this.disable();
                   }
               }
           });
       },
   
       /* ----------------------------------------
          تبديل الوضع
          ---------------------------------------- */
       toggleMode: function() {
           if (this.body.classList.contains('dark-mode')) {
               this.disable();
           } else {
               this.enable();
           }
           
           // تأثير حركي
           this.animateToggle();
       },
   
       /* ----------------------------------------
          تفعيل الوضع المظلم
          ---------------------------------------- */
       enable: function() {
           this.body.classList.add('dark-mode');
           this.icon.classList.remove('fa-moon');
           this.icon.classList.add('fa-sun');
           localStorage.setItem('darkMode', 'enabled');
           
           // تحديث متغيرات CSS
           document.documentElement.style.setProperty('--transition', 'all 0.5s ease');
           
           // إطلاق حدث
           window.dispatchEvent(new CustomEvent('darkModeChange', {
               detail: { enabled: true }
           }));
           
           // تحديث المكونات
           this.updateComponents(true);
       },
   
       /* ----------------------------------------
          تعطيل الوضع المظلم
          ---------------------------------------- */
       disable: function() {
           this.body.classList.remove('dark-mode');
           this.icon.classList.remove('fa-sun');
           this.icon.classList.add('fa-moon');
           localStorage.setItem('darkMode', 'disabled');
           
           // تحديث متغيرات CSS
           document.documentElement.style.setProperty('--transition', 'all 0.3s ease');
           
           // إطلاق حدث
           window.dispatchEvent(new CustomEvent('darkModeChange', {
               detail: { enabled: false }
           }));
           
           // تحديث المكونات
           this.updateComponents(false);
       },
   
       /* ----------------------------------------
          تأثير حركي عند التبديل
          ---------------------------------------- */
       animateToggle: function() {
           this.toggle.style.transform = 'rotate(360deg)';
           setTimeout(() => {
               this.toggle.style.transform = '';
           }, 500);
       },
   
       /* ----------------------------------------
          تحديث المكونات
          ---------------------------------------- */
       updateComponents: function(isDark) {
           // تحديث الرسوم البيانية إذا وجدت
           if (window.EasySmileCharts) {
               window.EasySmileCharts.updateTheme(isDark);
           }
           
           // تحديث الخرائط إذا وجدت
           if (window.EasySmileMaps) {
               window.EasySmileMaps.updateTheme(isDark);
           }
           
           // تحديث السلايدرات
           if (window.EasySmileSliders) {
               setTimeout(() => {
                   window.EasySmileSliders.refreshSliders();
               }, 300);
           }
       },
   
       /* ----------------------------------------
          الحصول على الحالة الحالية
          ---------------------------------------- */
       isEnabled: function() {
           return this.body.classList.contains('dark-mode');
       },
   
       /* ----------------------------------------
          تبديل مؤقت
          ---------------------------------------- */
       temporaryToggle: function(duration = 3000) {
           const wasEnabled = this.isEnabled();
           this.toggleMode();
           
           setTimeout(() => {
               if (this.isEnabled() !== wasEnabled) {
                   this.toggleMode();
               }
           }, duration);
       },
   };
   
   /* ----------------------------------------
      تهيئة الوضع المظلم بعد تحميل الصفحة
      ---------------------------------------- */
   document.addEventListener('DOMContentLoaded', () => {
       EasySmileDarkMode.init();
   });
   
   /* ----------------------------------------
      تصدير للاستخدام العام
      ---------------------------------------- */
   window.EasySmileDarkMode = EasySmileDarkMode;