const form = document.getElementById('contact-form');
const sendBtn = document.getElementById('send-btn');
if (form && sendBtn) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    // Demo: print the data - replace with fetch to your real API endpoint
    console.log('Contact form (demo):', data);
    sendBtn.textContent = 'Sent ✓';
    setTimeout(()=>sendBtn.textContent = 'Send', 2500);
    form.reset();
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const target = document.querySelector(a.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      if(siteNav.classList.contains('show')) siteNav.classList.remove('show');
    }
  });
});
