// وقتی DOM کاملاً لود شد
document.addEventListener("DOMContentLoaded", function () {
  // منوی موبایل
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });
  }

  // بستن منو وقتی روی لینک کلیک می‌شود
  const navLinks = document.querySelectorAll(".nav-menu a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    });
  });

  // تغییر هدر هنگام اسکرول
  const header = document.querySelector(".header");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // اسلایدر قهرمان - تصحیح شده
  if ($(".hero-slider").length) {
    $(".hero-slider").slick({
      dots: true,
      arrows: true,
      infinite: true,
      speed: 800,
      fade: true,
      cssEase: "linear",
      autoplay: true,
      autoplaySpeed: 5000,
      rtl: true,
      pauseOnHover: false,
      adaptiveHeight: false,
    });
  }

  // اسلایدر نظرات
  if ($(".testimonial-slider").length) {
    $(".testimonial-slider").slick({
      dots: true,
      arrows: false,
      infinite: true,
      speed: 600,
      slidesToShow: 1,
      adaptiveHeight: true,
      autoplay: true,
      autoplaySpeed: 6000,
      rtl: true,
    });
  }

  // انیمیشن اسکرول
  const animateOnScroll = function () {
    const elements = document.querySelectorAll(
      ".about-content, .menu-item, .feature, .testimonial"
    );

    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (elementPosition < screenPosition) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }
    });
  };

  // تنظیم حالت اولیه برای عناصر متحرک
  const animatedElements = document.querySelectorAll(
    ".about-content, .menu-item, .feature, .testimonial"
  );
  animatedElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  window.addEventListener("scroll", animateOnScroll);
  // یک بار هنگام لود صفحه هم اجرا شود
  animateOnScroll();

  // رفع مشکل لود تصاویر
  window.addEventListener("load", function () {
    // اطمینان از لود کامل اسلایدر
    if ($(".hero-slider").length && $.fn.slick) {
      $(".hero-slider").slick("setPosition");
    }

    // نمایش صفحه پس از لود کامل
    document.body.style.opacity = "1";
  });

  // تنظیم opacity اولیه برای body
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.3s ease";

  // پیش‌بارگذاری تصاویر
  function preloadImages() {
    const images = document.querySelectorAll("img");
    images.forEach((img) => {
      const src = img.getAttribute("src");
      if (src) {
        const image = new Image();
        image.src = src;
        image.onload = function () {
          console.log("تصویر لود شد:", src);
        };
      }
    });
  }

  preloadImages();

  // رفع مشکل ارتفاع اسلایدر در موبایل
  function adjustSliderHeight() {
    const heroSlider = document.querySelector(".hero-slider");
    if (heroSlider) {
      const windowHeight = window.innerHeight;
      const headerHeight = document.querySelector(".header").offsetHeight;
      const sliderHeight = windowHeight - headerHeight;

      heroSlider.style.height = sliderHeight + "px";
      document.querySelectorAll(".hero-slide").forEach((slide) => {
        slide.style.height = sliderHeight + "px";
      });
    }
  }

  // اجرا هنگام تغییر سایز پنجره
  window.addEventListener("resize", adjustSliderHeight);

  // اجرای اولیه
  setTimeout(adjustSliderHeight, 100);
});

// حل مشکل jQuery اگر لود نشده باشد
if (typeof jQuery === "undefined") {
  console.log("jQuery لود نشده است، در حال لود کردن...");
  var script = document.createElement("script");
  script.src = "https://code.jquery.com/jquery-3.6.0.min.js";
  script.onload = function () {
    console.log("jQuery با موفقیت لود شد");
    // اجرای مجدد اسلایدرها پس از لود jQuery
    if (typeof $.fn.slick !== "undefined") {
      $(".hero-slider").slick({
        dots: true,
        arrows: true,
        infinite: true,
        speed: 800,
        fade: true,
        cssEase: "linear",
        autoplay: true,
        autoplaySpeed: 5000,
        rtl: true,
      });
    }
  };
  document.head.appendChild(script);
}

// اسکریپت مخصوص صفحه درباره ما
document.addEventListener('DOMContentLoaded', function() {
    // منوی موبایل
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // بستن منو وقتی روی لینک کلیک می‌شود
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // تغییر هدر هنگام اسکرول
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // انیمیشن شماره‌ها
    function animateNumbers() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current).toLocaleString();
            }, 16);
        });
    }
    
    // فعال‌سازی انیمیشن شماره‌ها هنگام اسکرول
    function checkScroll() {
        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            const sectionPosition = statsSection.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (sectionPosition < screenPosition) {
                animateNumbers();
                window.removeEventListener('scroll', checkScroll);
            }
        }
    }
    
    window.addEventListener('scroll', checkScroll);
    
    // انیمیشن برای timeline
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    function animateTimeline() {
        timelineItems.forEach((item, index) => {
            const itemPosition = item.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (itemPosition < screenPosition) {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
                item.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
            }
        });
    }
    
    // تنظیم حالت اولیه
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
    });
    
    window.addEventListener('scroll', animateTimeline);
    animateTimeline();
});

// اسکریپت مخصوص صفحه خدمات
document.addEventListener('DOMContentLoaded', function() {
    // منوی موبایل
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // بستن منو وقتی روی لینک کلیک می‌شود
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // تغییر هدر هنگام اسکرول
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // انیمیشن برای کارت‌های خدمات
    const serviceCards = document.querySelectorAll('.service-card');
    const specialServices = document.querySelectorAll('.special-service');
    
    function animateElements() {
        // انیمیشن کارت‌های خدمات
        serviceCards.forEach((card, index) => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (cardPosition < screenPosition) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                card.style.transition = `all 0.6s ease ${index * 0.1}s`;
            }
        });
        
        // انیمیشن خدمات ویژه
        specialServices.forEach((service, index) => {
            const servicePosition = service.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (servicePosition < screenPosition) {
                service.style.opacity = '1';
                service.style.transform = 'translateX(0)';
                service.style.transition = `all 0.8s ease ${index * 0.2}s`;
            }
        });
        
        // انیمیشن مراحل فرآیند
        const processSteps = document.querySelectorAll('.process-step');
        processSteps.forEach((step, index) => {
            const stepPosition = step.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (stepPosition < screenPosition) {
                step.style.opacity = '1';
                step.style.transform = 'scale(1)';
                step.style.transition = `all 0.6s ease ${index * 0.1}s`;
            }
        });
    }
    
    // تنظیم حالت اولیه
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
    });
    
    specialServices.forEach(service => {
        service.style.opacity = '0';
        if (service.classList.contains('special-service') && 
            Array.from(specialServices).indexOf(service) % 2 === 0) {
            service.style.transform = 'translateX(-50px)';
        } else {
            service.style.transform = 'translateX(50px)';
        }
    });
    
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'scale(0.8)';
    });
    
    window.addEventListener('scroll', animateElements);
    animateElements();
    
    // افکت hover برای کارت‌های خدمات
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// اسکریپت مخصوص صفحه گالری
document.addEventListener('DOMContentLoaded', function() {
    // منوی موبایل
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // بستن منو وقتی روی لینک کلیک می‌شود
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // تغییر هدر هنگام اسکرول
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // فیلتر گالری
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // حذف کلاس active از همه دکمه‌ها
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // اضافه کردن کلاس active به دکمه کلیک شده
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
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
        });
    });
    
    // LightGallery initialization
    if (typeof lightGallery !== 'undefined') {
        const gallery = document.getElementById('gallery-grid');
        if (gallery) {
            lightGallery(gallery, {
                selector: '.gallery-item',
                download: false,
                counter: false,
                rtl: true
            });
        }
    }
    
    // بارگذاری بیشتر
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال بارگذاری...';
            this.disabled = true;
            
            // شبیه‌سازی بارگذاری بیشتر
            setTimeout(() => {
                // در اینجا می‌توانید تصاویر بیشتری از سرور بارگذاری کنید
                this.innerHTML = 'بارگذاری بیشتر';
                this.disabled = false;
                
                // نمایش پیام
                showNotification('تصاویر بیشتری بارگذاری شد', 'success');
            }, 1500);
        });
    }
    
    // کنترل ویدیوها
    const videoWrappers = document.querySelectorAll('.video-wrapper');
    videoWrappers.forEach(wrapper => {
        const video = wrapper.querySelector('video');
        const overlay = wrapper.querySelector('.video-overlay');
        
        if (overlay) {
            overlay.addEventListener('click', function() {
                video.play();
                this.style.opacity = '0';
                video.setAttribute('controls', 'true');
            });
        }
        
        video.addEventListener('pause', function() {
            overlay.style.opacity = '1';
        });
        
        video.addEventListener('ended', function() {
            overlay.style.opacity = '1';
            video.removeAttribute('controls');
        });
    });
    
    // انیمیشن اسکرول برای گالری
    function animateGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        const videoItems = document.querySelectorAll('.video-item');
        
        galleryItems.forEach((item, index) => {
            const itemPosition = item.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (itemPosition < screenPosition) {
                item.style.animationDelay = `${index * 0.1}s`;
                item.classList.add('animated');
            }
        });
        
        videoItems.forEach((item, index) => {
            const itemPosition = item.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (itemPosition < screenPosition) {
                item.style.animationDelay = `${index * 0.1}s`;
                item.classList.add('animated');
            }
        });
    }
    
    // تنظیم حالت اولیه
    const videoItems = document.querySelectorAll('.video-item');
    
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = 'all 0.6s ease';
    });
    
    videoItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
    });
    
    window.addEventListener('scroll', animateGallery);
    animateGallery();
    
    // تابع نمایش نوتیفیکیشن
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.parentElement.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // اضافه کردن استایل برای نوتیفیکیشن
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            left: 20px;
            background: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            border-right: 4px solid var(--primary-color);
            transform: translateX(-100%);
            transition: transform 0.3s ease;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.success {
            border-right-color: #27ae60;
        }
        
        .notification button {
            background: none;
            border: none;
            font-size: 18px;
            cursor: pointer;
            color: #666;
        }
    `;
    document.head.appendChild(style);
});

// اسکریپت مخصوص صفحه منو و قیمت
document.addEventListener('DOMContentLoaded', function() {
    // منوی موبایل
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // بستن منو وقتی روی لینک کلیک می‌شود
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // تغییر هدر هنگام اسکرول
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // فیلتر منو
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // حذف کلاس active از همه دکمه‌ها
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // اضافه کردن کلاس active به دکمه کلیک شده
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            menuItems.forEach(item => {
                if (category === 'all' || item.classList.contains(category)) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // سیستم سبد خرید
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    const cartFloatingBtn = document.getElementById('cart-floating-btn');
    const closeCart = document.getElementById('close-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    // به روز رسانی نمایش سبد خرید
    function updateCartDisplay() {
        // به روز رسانی تعداد آیتم‌ها
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        
        // به روز رسانی لیست آیتم‌ها
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>سبد خرید شما خالی است</p>
                </div>
            `;
        } else {
            cart.forEach((item, index) => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${formatPrice(item.price)} تومان</div>
                        <div class="cart-item-controls">
                            <button class="quantity-btn decrease" data-index="${index}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn increase" data-index="${index}">+</button>
                            <button class="remove-item" data-index="${index}">حذف</button>
                        </div>
                    </div>
                `;
                cartItems.appendChild(cartItem);
            });
        }
        
        // به روز رسانی جمع کل
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `${formatPrice(total)} تومان`;
        
        // ذخیره در localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    
    // فرمت قیمت
    function formatPrice(price) {
        return new Intl.NumberFormat('fa-IR').format(price);
    }
    
    // افزودن به سبد خرید
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemName = this.getAttribute('data-item');
            const itemPrice = parseInt(this.getAttribute('data-price'));
            const itemImage = this.closest('.menu-item').querySelector('img').src;
            
            // بررسی وجود آیتم در سبد خرید
            const existingItem = cart.find(item => item.name === itemName);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    name: itemName,
                    price: itemPrice,
                    image: itemImage,
                    quantity: 1
                });
            }
            
            updateCartDisplay();
            showNotification(`${itemName} به سبد خرید اضافه شد`, 'success');
            
            // نمایش سبد خرید
            cartSidebar.classList.add('active');
        });
    });
    
    // کنترل‌های سبد خرید
    cartItems.addEventListener('click', function(e) {
        if (e.target.classList.contains('decrease')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            if (cart[index].quantity > 1) {
                cart[index].quantity--;
            } else {
                cart.splice(index, 1);
            }
            updateCartDisplay();
        }
        
        if (e.target.classList.contains('increase')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            cart[index].quantity++;
            updateCartDisplay();
        }
        
        if (e.target.classList.contains('remove-item')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            const itemName = cart[index].name;
            cart.splice(index, 1);
            updateCartDisplay();
            showNotification(`${itemName} از سبد خرید حذف شد`, 'info');
        }
    });
    
    // باز و بسته کردن سبد خرید
    cartFloatingBtn.addEventListener('click', function() {
        cartSidebar.classList.add('active');
    });
    
    closeCart.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
    });
    
    // تکمیل سفارش
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('سبد خرید شما خالی است', 'error');
            return;
        }
        
        // شبیه‌سازی فرآیند پرداخت
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال پردازش...';
        this.disabled = true;
        
        setTimeout(() => {
            showNotification('سفارش شما با موفقیت ثبت شد!', 'success');
            cart = [];
            updateCartDisplay();
            cartSidebar.classList.remove('active');
            
            this.innerHTML = '<i class="fas fa-credit-card"></i> تکمیل سفارش';
            this.disabled = false;
        }, 2000);
    });
    
    // بستن سبد خرید با کلیک خارج از آن
    document.addEventListener('click', function(e) {
        if (!cartSidebar.contains(e.target) && !cartFloatingBtn.contains(e.target) && cartSidebar.classList.contains('active')) {
            cartSidebar.classList.remove('active');
        }
    });
    
    // تابع نمایش نوتیفیکیشن
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.parentElement.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // انیمیشن برای آیتم‌های منو
    function animateMenuItems() {
        const menuItems = document.querySelectorAll('.menu-item');
        
        menuItems.forEach((item, index) => {
            const itemPosition = item.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (itemPosition < screenPosition) {
                item.style.animationDelay = `${index * 0.1}s`;
                item.classList.add('animated');
            }
        });
    }
    
    // تنظیم حالت اولیه
    menuItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
    });
    
    window.addEventListener('scroll', animateMenuItems);
    animateMenuItems();
    
    // مقداردهی اولیه سبد خرید
    updateCartDisplay();
    
    // اضافه کردن استایل برای نوتیفیکیشن و سبد خرید خالی
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            left: 20px;
            background: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            border-right: 4px solid var(--primary-color);
            transform: translateX(-100%);
            transition: transform 0.3s ease;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.success {
            border-right-color: #27ae60;
        }
        
        .notification.error {
            border-right-color: #e74c3c;
        }
        
        .notification.info {
            border-right-color: #3498db;
        }
        
        .notification button {
            background: none;
            border: none;
            font-size: 18px;
            cursor: pointer;
            color: #666;
        }
        
        .empty-cart {
            text-align: center;
            padding: 40px 20px;
            color: #666;
        }
        
        .empty-cart i {
            font-size: 48px;
            margin-bottom: 15px;
            color: #ddd;
        }
    `;
    document.head.appendChild(style);
});

// اسکریپت مخصوص صفحه تیم
document.addEventListener('DOMContentLoaded', function() {
    // منوی موبایل
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // بستن منو وقتی روی لینک کلیک می‌شود
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // تغییر هدر هنگام اسکرول
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // انیمیشن برای اعضای تیم
    function animateTeamMembers() {
        const teamMembers = document.querySelectorAll('.team-member');
        const chefCards = document.querySelectorAll('.chef-card');
        const staffMembers = document.querySelectorAll('.staff-member');
        
        teamMembers.forEach((member, index) => {
            const memberPosition = member.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (memberPosition < screenPosition) {
                member.style.animationDelay = `${index * 0.1}s`;
                member.classList.add('animated');
            }
        });
        
        chefCards.forEach((card, index) => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (cardPosition < screenPosition) {
                card.style.animationDelay = `${index * 0.1}s`;
                card.classList.add('animated');
            }
        });
        
        staffMembers.forEach((member, index) => {
            const memberPosition = member.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (memberPosition < screenPosition) {
                member.style.animationDelay = `${index * 0.1}s`;
                member.classList.add('animated');
            }
        });
    }
    
    // تنظیم حالت اولیه
    const teamMembers = document.querySelectorAll('.team-member');
    const chefCards = document.querySelectorAll('.chef-card');
    const staffMembers = document.querySelectorAll('.staff-member');
    
    teamMembers.forEach(member => {
        member.style.opacity = '0';
        member.style.transform = 'translateY(30px)';
        member.style.transition = 'all 0.6s ease';
    });
    
    chefCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
    });
    
    staffMembers.forEach(member => {
        member.style.opacity = '0';
        member.style.transform = 'translateY(30px)';
        member.style.transition = 'all 0.6s ease';
    });
    
    window.addEventListener('scroll', animateTeamMembers);
    animateTeamMembers();
    
    // افکت hover برای کارت‌ها
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px)';
        });
        
        member.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px)';
        });
    });
    
    chefCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px)';
        });
    });
    
    // شماره‌های متحرک برای آمار
    function animateStats() {
        const stats = document.querySelectorAll('.stat .number');
        
        stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current);
            }, 16);
        });
    }
    
    // فعال‌سازی انیمیشن آمار هنگام اسکرول
    function checkStatsScroll() {
        const statsSection = document.querySelector('.management-team');
        if (statsSection) {
            const sectionPosition = statsSection.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (sectionPosition < screenPosition) {
                animateStats();
                window.removeEventListener('scroll', checkStatsScroll);
            }
        }
    }
    
    window.addEventListener('scroll', checkStatsScroll);
});

