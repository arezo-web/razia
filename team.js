// اسکریپت مخصوص صفحه تیم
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

  // انیمیشن برای اعضای تیم
  function animateTeamMembers() {
    const teamMembers = document.querySelectorAll(".team-member");
    const chefCards = document.querySelectorAll(".chef-card");
    const staffMembers = document.querySelectorAll(".staff-member");

    teamMembers.forEach((member, index) => {
      const memberPosition = member.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (memberPosition < screenPosition) {
        member.style.opacity = "1";
        member.style.transform = "translateY(0)";
        member.style.transition = `all 0.6s ease ${index * 0.2}s`;
      }
    });

    chefCards.forEach((card, index) => {
      const cardPosition = card.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (cardPosition < screenPosition) {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
      }
    });

    staffMembers.forEach((member, index) => {
      const memberPosition = member.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (memberPosition < screenPosition) {
        member.style.opacity = "1";
        member.style.transform = "translateY(0)";
        member.style.transition = `all 0.6s ease ${index * 0.2}s`;
      }
    });
  }

  // تنظیم حالت اولیه
  const teamMembers = document.querySelectorAll(".team-member");
  const chefCards = document.querySelectorAll(".chef-card");
  const staffMembers = document.querySelectorAll(".staff-member");

  teamMembers.forEach((member) => {
    member.style.opacity = "0";
    member.style.transform = "translateY(30px)";
  });

  chefCards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
  });

  staffMembers.forEach((member) => {
    member.style.opacity = "0";
    member.style.transform = "translateY(30px)";
  });

  window.addEventListener("scroll", animateTeamMembers);
  // اجرای اولیه
  setTimeout(animateTeamMembers, 100);

  // افکت hover برای کارت‌ها
  teamMembers.forEach((member) => {
    member.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-15px)";
    });

    member.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(-10px)";
    });
  });

  chefCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-15px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(-10px)";
    });
  });

  // شماره‌های متحرک برای آمار
  function animateStats() {
    const stats = document.querySelectorAll(".stat .number");

    stats.forEach((stat) => {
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
    const statsSection = document.querySelector(".management-team");
    if (statsSection) {
      const sectionPosition = statsSection.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;

      if (sectionPosition < screenPosition) {
        animateStats();
        window.removeEventListener("scroll", checkStatsScroll);
      }
    }
  }

  window.addEventListener("scroll", checkStatsScroll);

  // رفع مشکل لود تصاویر
  window.addEventListener("load", function () {
    // اجرای مجدد انیمیشن‌ها پس از لود کامل
    animateTeamMembers();
  });
});
