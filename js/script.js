document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.getElementById('menu-toggle');
  const navList = document.querySelector('.nav-list');
  menuToggle.addEventListener('click', () => {
    navList.classList.toggle('show');
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  const sendBtn = document.getElementById('sendBtn');
  sendBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      formMsg.style.color = 'crimson';
      formMsg.textContent = 'Por favor complete todos los campos.';
      return;
    }
    formMsg.style.color = 'green';
    formMsg.textContent = 'Gracias, ' + name + '. Su mensaje ha sido recibido. Nos comunicaremos pronto.';
    contactForm.reset();
  });
  document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = btn.getAttribute('data-product');
      const price = btn.getAttribute('data-price');
      document.getElementById('message').value = `Estoy interesada en: ${product} — Precio: ${price} Bs. Por favor contacto/orden.`;
      document.getElementById('contact').scrollIntoView({behavior:'smooth'});
    });
  });
  document.querySelectorAll('.gallery-item').forEach(img => {
    img.addEventListener('click', () => {
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.inset = 0;
      overlay.style.background = 'rgba(0,0,0,0.7)';
      overlay.style.display = 'flex';
      overlay.style.justifyContent = 'center';
      overlay.style.alignItems = 'center';
      overlay.style.zIndex = 2000;
      const large = document.createElement('img');
      large.src = img.src;
      large.style.maxWidth = '90%';
      large.style.maxHeight = '90%';
      large.style.borderRadius = '8px';
      overlay.appendChild(large);
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });
});
