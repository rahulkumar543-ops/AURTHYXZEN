document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen);
      menuBtn.textContent = isOpen ? '✕' : '☰';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      }
    });
  }

  // 2. Scroll Reveal Animation (Performance-friendly)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback for very old browsers
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // 3. Active Navbar Link Highlight on Scroll
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('#nav-links a[href^="#"]');

  const setActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((link) => {
          link.style.color =
            link.getAttribute('href') === #${id} ? 'var(--accent)' : ''; }); } }); };  window.addEventListener('scroll', setActiveNav, { passive: true }); setActiveNav();  // 4. Join Form Handler (with Validation + LocalStorage) // Future upgrade: is block ko Formspree, Google Apps Script, ya Flask/Node API se connect kar sakte hain const joinForm = document.getElementById('join-form'); const formMsg = document.getElementById('form-msg');  if (joinForm && formMsg) { joinForm.addEventListener('submit', (e) => { e.preventDefault();  const nameInput = document.getElementById('member-name'); const emailInput = document.getElementById('member-email'); const trackInput = document.getElementById('member-track');  const name = nameInput.value.trim(); const email = emailInput.value.trim(); const track = trackInput.value;  if (name.length < 2) { formMsg.textContent = 'Please enter a valid name.'; return; }  if (!email.includes('@') \vert{}\vert{} !email.includes('.')) { formMsg.textContent = 'Please enter a valid email address.'; return; }  if (!track) { formMsg.textContent = 'Please select your area of interest.'; return; }  // Save locally for demo/testing const entry = { name, email, track, joinedAt: new Date().toISOString(), };  const saved = JSON.parse(localStorage.getItem('aurthyxzen_requests') \vert{}\vert{} '[]'); saved.push(entry); localStorage.setItem('aurthyxzen_requests', JSON.stringify(saved));  formMsg.textContent = `Welcome, ${name}! Your interest in ${track