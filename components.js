/* ========================================
   Easy Smile Dental Clinic - Additional Components
   Created by Momen Aboud
   Version: 3.0.0
   ======================================== */

   'use strict';

   const EasySmileComponents = {
       
       /* ----------------------------------------
          تهيئة جميع المكونات
          ---------------------------------------- */
       init: function() {
           this.initAccordions();
           this.initTabs();
           this.initModals();
           this.initTooltips();
           this.initDropdowns();
           this.initCountdowns();
           this.initProgressBars();
           this.initCopyToClipboard();
           this.initBackToTop();
           this.initSmoothScroll();
           this.initParallax();
           this.initTypingEffect();
           this.initNumberCounters();
           this.initDatePickers();
           this.initTimePickers();
           this.initRatingStars();
           this.initFileUpload();
           this.initColorPickers();
           this.initRangeSliders();
       },
   
       /* ----------------------------------------
          القوائم المنسدلة (Accordions)
          ---------------------------------------- */
       initAccordions: function() {
           const accordions = document.querySelectorAll('.accordion');
           
           accordions.forEach(accordion => {
               const items = accordion.querySelectorAll('.accordion__item');
               
               items.forEach(item => {
                   const header = item.querySelector('.accordion__header');
                   const content = item.querySelector('.accordion__content');
                   
                   if (!header || !content) return;
                   
                   header.addEventListener('click', () => {
                       const isActive = item.classList.contains('accordion__item--active');
                       
                       // إذا كان الـ accordion يسمح بفتح عنصر واحد فقط
                       if (!accordion.classList.contains('accordion--multiple')) {
                           items.forEach(otherItem => {
                               if (otherItem !== item) {
                                   otherItem.classList.remove('accordion__item--active');
                                   const otherContent = otherItem.querySelector('.accordion__content');
                                   if (otherContent) {
                                       otherContent.style.maxHeight = null;
                                   }
                               }
                           });
                       }
                       
                       // تبديل حالة العنصر الحالي
                       if (isActive) {
                           item.classList.remove('accordion__item--active');
                           content.style.maxHeight = null;
                       } else {
                           item.classList.add('accordion__item--active');
                           content.style.maxHeight = content.scrollHeight + 'px';
                       }
                   });
               });
           });
       },
   
       /* ----------------------------------------
          التبويبات (Tabs)
          ---------------------------------------- */
       initTabs: function() {
           const tabsContainers = document.querySelectorAll('.tabs');
           
           tabsContainers.forEach(container => {
               const tabs = container.querySelectorAll('.tabs__btn');
               const contents = container.querySelectorAll('.tabs__content');
               
               tabs.forEach((tab, index) => {
                   tab.addEventListener('click', () => {
                       // إزالة الحالة النشطة من جميع التبويبات
                       tabs.forEach(t => t.classList.remove('tabs__btn--active'));
                       contents.forEach(c => c.classList.remove('tabs__content--active'));
                       
                       // تفعيل التبويب الحالي
                       tab.classList.add('tabs__btn--active');
                       if (contents[index]) {
                           contents[index].classList.add('tabs__content--active');
                       }
                       
                       // إطلاق حدث
                       window.dispatchEvent(new CustomEvent('tabChanged', {
                           detail: { tab: index, container }
                       }));
                   });
               });
           });
       },
   
       /* ----------------------------------------
          النوافذ المنبثقة (Modals)
          ---------------------------------------- */
       initModals: function() {
           const modalTriggers = document.querySelectorAll('[data-modal]');
           
           modalTriggers.forEach(trigger => {
               const modalId = trigger.dataset.modal;
               const modal = document.getElementById(modalId);
               
               if (!modal) return;
               
               const openModal = () => {
                   modal.classList.add('modal--show');
                   document.body.style.overflow = 'hidden';
                   
                   // إطلاق حدث
                   window.dispatchEvent(new CustomEvent('modalOpened', {
                       detail: { modal: modalId }
                   }));
               };
               
               const closeModal = () => {
                   modal.classList.remove('modal--show');
                   document.body.style.overflow = '';
               };
               
               trigger.addEventListener('click', openModal);
               
               // إغلاق عند النقر على زر الإغلاق
               const closeBtn = modal.querySelector('.modal__close');
               if (closeBtn) {
                   closeBtn.addEventListener('click', closeModal);
               }
               
               // إغلاق عند النقر على الخلفية
               const overlay = modal.querySelector('.modal__overlay');
               if (overlay) {
                   overlay.addEventListener('click', closeModal);
               }
               
               // إغلاق عند الضغط على ESC
               document.addEventListener('keydown', (e) => {
                   if (e.key === 'Escape' && modal.classList.contains('modal--show')) {
                       closeModal();
                   }
               });
           });
       },
   
       /* ----------------------------------------
          التلميحات (Tooltips)
          ---------------------------------------- */
       initTooltips: function() {
           const tooltips = document.querySelectorAll('[data-tooltip]');
           
           tooltips.forEach(element => {
               const text = element.dataset.tooltip;
               const position = element.dataset.tooltipPosition || 'top';
               
               const tooltip = document.createElement('div');
               tooltip.className = `tooltip__content tooltip__content--${position}`;
               tooltip.textContent = text;
               
               element.classList.add('tooltip');
               element.appendChild(tooltip);
           });
       },
   
       /* ----------------------------------------
          القوائم المنسدلة (Dropdowns)
          ---------------------------------------- */
       initDropdowns: function() {
           const dropdowns = document.querySelectorAll('.dropdown');
           
           dropdowns.forEach(dropdown => {
               const toggle = dropdown.querySelector('.dropdown__toggle');
               const menu = dropdown.querySelector('.dropdown__menu');
               
               if (!toggle || !menu) return;
               
               toggle.addEventListener('click', (e) => {
                   e.stopPropagation();
                   
                   // إغلاق جميع القوائم الأخرى
                   dropdowns.forEach(other => {
                       if (other !== dropdown) {
                           other.classList.remove('dropdown--show');
                       }
                   });
                   
                   dropdown.classList.toggle('dropdown--show');
               });
               
               // إغلاق عند النقر خارج القائمة
               document.addEventListener('click', (e) => {
                   if (!dropdown.contains(e.target)) {
                       dropdown.classList.remove('dropdown--show');
                   }
               });
           });
       },
   
       /* ----------------------------------------
          العد التنازلي (Countdown)
          ---------------------------------------- */
       initCountdowns: function() {
           const countdowns = document.querySelectorAll('[data-countdown]');
           
           countdowns.forEach(countdown => {
               const targetDate = new Date(countdown.dataset.countdown).getTime();
               
               const updateCountdown = () => {
                   const now = new Date().getTime();
                   const distance = targetDate - now;
                   
                   if (distance < 0) {
                       countdown.innerHTML = 'انتهى';
                       return;
                   }
                   
                   const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                   const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                   const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                   const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                   
                   countdown.querySelector('[data-days]').textContent = days.toString().padStart(2, '0');
                   countdown.querySelector('[data-hours]').textContent = hours.toString().padStart(2, '0');
                   countdown.querySelector('[data-minutes]').textContent = minutes.toString().padStart(2, '0');
                   countdown.querySelector('[data-seconds]').textContent = seconds.toString().padStart(2, '0');
               };
               
               updateCountdown();
               setInterval(updateCountdown, 1000);
           });
       },
   
       /* ----------------------------------------
          أشرطة التقدم (Progress Bars)
          ---------------------------------------- */
       initProgressBars: function() {
           const progressBars = document.querySelectorAll('[data-progress]');
           
           progressBars.forEach(bar => {
               const target = parseInt(bar.dataset.progress);
               const fill = bar.querySelector('.progress__bar');
               
               if (!fill) return;
               
               const observer = new IntersectionObserver((entries) => {
                   entries.forEach(entry => {
                       if (entry.isIntersecting) {
                           fill.style.width = target + '%';
                           observer.unobserve(bar);
                       }
                   });
               }, { threshold: 0.5 });
               
               observer.observe(bar);
           });
           
           // دوائر التقدم
           const circles = document.querySelectorAll('[data-circle-progress]');
           
           circles.forEach(circle => {
               const target = parseInt(circle.dataset.circleProgress);
               const fill = circle.querySelector('.progress-circle__fill');
               const text = circle.querySelector('.progress-circle__text');
               
               if (!fill) return;
               
               const radius = 50;
               const circumference = 2 * Math.PI * radius;
               const offset = circumference - (target / 100) * circumference;
               
               fill.style.strokeDasharray = circumference;
               fill.style.strokeDashoffset = circumference;
               
               const observer = new IntersectionObserver((entries) => {
                   entries.forEach(entry => {
                       if (entry.isIntersecting) {
                           fill.style.strokeDashoffset = offset;
                           if (text) {
                               let current = 0;
                               const interval = setInterval(() => {
                                   current++;
                                   text.textContent = current + '%';
                                   if (current >= target) {
                                       clearInterval(interval);
                                   }
                               }, 20);
                           }
                           observer.unobserve(circle);
                       }
                   });
               }, { threshold: 0.5 });
               
               observer.observe(circle);
           });
       },
   
       /* ----------------------------------------
          نسخ النص (Copy to Clipboard)
          ---------------------------------------- */
       initCopyToClipboard: function() {
           const copyButtons = document.querySelectorAll('[data-copy]');
           
           copyButtons.forEach(button => {
               button.addEventListener('click', async () => {
                   const textToCopy = button.dataset.copy;
                   
                   try {
                       await navigator.clipboard.writeText(textToCopy);
                       
                       // إظهار رسالة نجاح
                       const originalText = button.innerHTML;
                       button.innerHTML = '<i class="fas fa-check"></i> تم النسخ';
                       button.classList.add('btn--success');
                       
                       setTimeout(() => {
                           button.innerHTML = originalText;
                           button.classList.remove('btn--success');
                       }, 2000);
                       
                   } catch (err) {
                       console.error('فشل النسخ:', err);
                       
                       // إظهار رسالة خطأ
                       const originalText = button.innerHTML;
                       button.innerHTML = '<i class="fas fa-times"></i> فشل';
                       button.classList.add('btn--danger');
                       
                       setTimeout(() => {
                           button.innerHTML = originalText;
                           button.classList.remove('btn--danger');
                       }, 2000);
                   }
               });
           });
       },
   
       /* ----------------------------------------
          تأثير الكتابة (Typing Effect)
          ---------------------------------------- */
       initTypingEffect: function() {
           const typingElements = document.querySelectorAll('[data-typing]');
           
           typingElements.forEach(element => {
               const text = element.dataset.typing;
               const speed = parseInt(element.dataset.typingSpeed) || 100;
               const delay = parseInt(element.dataset.typingDelay) || 0;
               
               element.textContent = '';
               element.classList.add('typing-effect');
               
               setTimeout(() => {
                   let i = 0;
                   const type = () => {
                       if (i < text.length) {
                           element.textContent += text.charAt(i);
                           i++;
                           setTimeout(type, speed);
                       }
                   };
                   type();
               }, delay);
           });
       },
   
       /* ----------------------------------------
          عد الأرقام (Number Counters)
          ---------------------------------------- */
       initNumberCounters: function() {
           const counters = document.querySelectorAll('[data-counter]');
           
           counters.forEach(counter => {
               const target = parseInt(counter.dataset.counter);
               const speed = parseInt(counter.dataset.counterSpeed) || 50;
               const delay = parseInt(counter.dataset.counterDelay) || 0;
               
               const observer = new IntersectionObserver((entries) => {
                   entries.forEach(entry => {
                       if (entry.isIntersecting) {
                           setTimeout(() => {
                               let current = 0;
                               const increment = target / (2000 / speed); // 2 seconds total
                               
                               const updateCounter = () => {
                                   current += increment;
                                   if (current < target) {
                                       counter.textContent = Math.floor(current);
                                       requestAnimationFrame(updateCounter);
                                   } else {
                                       counter.textContent = target;
                                   }
                               };
                               
                               requestAnimationFrame(updateCounter);
                           }, delay);
                           
                           observer.unobserve(counter);
                       }
                   });
               }, { threshold: 0.5 });
               
               observer.observe(counter);
           });
       },
   
       /* ----------------------------------------
          منتقي التاريخ (Date Picker)
          ---------------------------------------- */
       initDatePickers: function() {
           const datePickers = document.querySelectorAll('[data-datepicker]');
           
           datePickers.forEach(picker => {
               picker.addEventListener('focus', () => {
                   picker.type = 'date';
               });
               
               picker.addEventListener('blur', () => {
                   if (!picker.value) {
                       picker.type = 'text';
                   }
               });
           });
       },
   
       /* ----------------------------------------
          منتقي الوقت (Time Picker)
          ---------------------------------------- */
       initTimePickers: function() {
           const timePickers = document.querySelectorAll('[data-timepicker]');
           
           timePickers.forEach(picker => {
               picker.addEventListener('focus', () => {
                   picker.type = 'time';
               });
               
               picker.addEventListener('blur', () => {
                   if (!picker.value) {
                       picker.type = 'text';
                   }
               });
           });
       },
   
       /* ----------------------------------------
          تقييم النجوم (Rating Stars)
          ---------------------------------------- */
       initRatingStars: function() {
           const ratings = document.querySelectorAll('[data-rating]');
           
           ratings.forEach(rating => {
               const value = parseFloat(rating.dataset.rating);
               const max = parseInt(rating.dataset.ratingMax) || 5;
               const interactive = rating.dataset.ratingInteractive === 'true';
               
               rating.innerHTML = '';
               
               for (let i = 1; i <= max; i++) {
                   const star = document.createElement('i');
                   
                   if (i <= value) {
                       star.className = 'fas fa-star';
                   } else if (i - 0.5 <= value) {
                       star.className = 'fas fa-star-half-alt';
                   } else {
                       star.className = 'far fa-star';
                   }
                   
                   if (interactive) {
                       star.addEventListener('mouseenter', () => {
                           rating.querySelectorAll('i').forEach((s, index) => {
                               s.className = index < i ? 'fas fa-star' : 'far fa-star';
                           });
                       });
                       
                       star.addEventListener('click', () => {
                           rating.dataset.rating = i;
                           rating.dispatchEvent(new CustomEvent('ratingChange', {
                               detail: { value: i }
                           }));
                       });
                   }
                   
                   rating.appendChild(star);
               }
               
               rating.addEventListener('mouseleave', () => {
                   rating.querySelectorAll('i').forEach((s, index) => {
                       if (index < value) {
                           s.className = 'fas fa-star';
                       } else if (index < value + 0.5) {
                           s.className = 'fas fa-star-half-alt';
                       } else {
                           s.className = 'far fa-star';
                       }
                   });
               });
           });
       },
   
       /* ----------------------------------------
          رفع الملفات (File Upload)
          ---------------------------------------- */
       initFileUpload: function() {
           const fileInputs = document.querySelectorAll('[data-fileupload]');
           
           fileInputs.forEach(input => {
               const preview = document.createElement('div');
               preview.className = 'file-preview';
               input.parentNode.insertBefore(preview, input.nextSibling);
               
               input.addEventListener('change', (e) => {
                   const files = Array.from(e.target.files);
                   preview.innerHTML = '';
                   
                   files.forEach(file => {
                       const reader = new FileReader();
                       
                       reader.onload = (e) => {
                           const fileItem = document.createElement('div');
                           fileItem.className = 'file-item';
                           
                           if (file.type.startsWith('image/')) {
                               fileItem.innerHTML = `
                                   <img src="${e.target.result}" alt="${file.name}">
                                   <span>${file.name}</span>
                                   <button type="button" class="file-remove"><i class="fas fa-times"></i></button>
                               `;
                           } else {
                               fileItem.innerHTML = `
                                   <i class="fas fa-file"></i>
                                   <span>${file.name}</span>
                                   <button type="button" class="file-remove"><i class="fas fa-times"></i></button>
                               `;
                           }
                           
                           fileItem.querySelector('.file-remove').addEventListener('click', () => {
                               fileItem.remove();
                               // إعادة تعيين input
                               input.value = '';
                           });
                           
                           preview.appendChild(fileItem);
                       };
                       
                       reader.readAsDataURL(file);
                   });
               });
           });
       },
   
       /* ----------------------------------------
          منتقي الألوان (Color Picker)
          ---------------------------------------- */
       initColorPickers: function() {
           const colorPickers = document.querySelectorAll('[data-colorpicker]');
           
           colorPickers.forEach(picker => {
               picker.addEventListener('input', (e) => {
                   const target = document.querySelector(picker.dataset.colorTarget);
                   if (target) {
                       target.style.backgroundColor = e.target.value;
                   }
                   
                   picker.dispatchEvent(new CustomEvent('colorChange', {
                       detail: { value: e.target.value }
                   }));
               });
           });
       },
   
       /* ----------------------------------------
          شريط التمرير (Range Slider)
          ---------------------------------------- */
       initRangeSliders: function() {
           const sliders = document.querySelectorAll('[data-rangeslider]');
           
           sliders.forEach(slider => {
               const output = document.querySelector(slider.dataset.rangesliderOutput);
               
               const updateOutput = () => {
                   if (output) {
                       output.textContent = slider.value;
                       
                       if (slider.dataset.rangesliderUnit) {
                           output.textContent += ' ' + slider.dataset.rangesliderUnit;
                       }
                   }
               };
               
               slider.addEventListener('input', updateOutput);
               updateOutput();
           });
       },
   
       /* ----------------------------------------
          تحديث جميع المكونات
          ---------------------------------------- */
       refresh: function() {
           this.initAccordions();
           this.initTabs();
           this.initTooltips();
           this.initDropdowns();
           this.initProgressBars();
           this.initRatingStars();
           this.initRangeSliders();
       },
   };
   
   /* ----------------------------------------
      تهيئة المكونات بعد تحميل الصفحة
      ---------------------------------------- */
   document.addEventListener('DOMContentLoaded', () => {
       EasySmileComponents.init();
   });
   
   /* ----------------------------------------
      تصدير للاستخدام العام
      ---------------------------------------- */
   window.EasySmileComponents = EasySmileComponents;