// Basic interactivity: menu toggle, theme, modal, form validation
document.addEventListener('DOMContentLoaded', () => {
    // year
    document.getElementById('year').textContent = new Date().getFullYear();
  
    // mobile nav
    const menuBtn = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('show');
    });
  
    // theme toggle (persist in localStorage)
    const themeBtn = document.getElementById('themeToggle');
    function setLightMode(on){
      if(on){
        document.documentElement.classList.add('light-mode');
        themeBtn.textContent = '🌞';
      } else {
        document.documentElement.classList.remove('light-mode');
        themeBtn.textContent = '🌙';
      }
      localStorage.setItem('lightMode', on ? '1' : '0');
    }
    const saved = localStorage.getItem('lightMode');
    setLightMode(saved === '1');
  
    themeBtn.addEventListener('click', () => {
      setLightMode(!document.documentElement.classList.contains('light-mode'));
    });
  
    // Project detail modal
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const closeModal = document.getElementById('closeModal');
  
    document.querySelectorAll('[data-project]').forEach(btn => {
      btn.addEventListener('click', () => {
        const data = JSON.parse(btn.getAttribute('data-project'));
        modalTitle.textContent = data.title || 'Project';
        modalDesc.textContent = data.desc || '';
        modal.setAttribute('aria-hidden', 'false');
      });
    });
  
    function hideModal(){
      modal.setAttribute('aria-hidden', 'true');
    }
    closeModal.addEventListener('click', hideModal);
    modal.addEventListener('click', e => {
      if(e.target === modal) hideModal();
    });
  
    // Simple contact form validation and fake submit
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fm = new FormData(form);
      const name = fm.get('name').trim();
      const email = fm.get('email').trim();
      const message = fm.get('message').trim();
  
      if(!name || !email || !message){
        alert('Please fill all fields.');
        return;
      }
      // very basic email check
      if(!/^\S+@\S+\.\S+$/.test(email)){
        alert('Please enter a valid email.');
        return;
      }
  
      // Simulate send
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending...';
  
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = 'Send message';
        alert('Thanks — message sent (demo). Replace this with your backend endpoint or email handler.');
        form.reset();
      }, 900);
    });
  
    // close mobile nav when clicking a link
    document.querySelectorAll('#nav a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('show');
      });
    });
  });
  