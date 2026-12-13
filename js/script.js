/* M.S Furniture & Interiors – vanilla JS, no backend */
(() => {
  'use strict';
  const PHONE = '919026279351';               // WhatsApp number (country code + number)

  /* ----- Static data ----- */
  const categories = [
    { name: 'Sofa', icon: 'fa-couch', img: 'images/image-1.jpeg' },
    { name: 'Bedroom', icon: 'fa-bed', img: 'images/image-143.jpeg' },
    { name: 'Dining', icon: 'fa-utensils', img: 'images/image-132.jpeg' },
    { name: 'Chairs', icon: 'fa-chair', img: 'images/image-26.jpeg' },
    { name: 'Curtains', label: 'Curtains & Interiors', icon: 'fa-window-maximize', img: 'images/curtains-1.jpg' }
  ];
  const products = [
    { id: 1, name: 'L-Shape Corner Sofa', cat: 'Sofa', rating: 5, img: 'images/image-1.jpeg' },
    { id: 2, name: 'Three-Seater Sofa Set', cat: 'Sofa', rating: 4.5, img: 'images/image-7.jpeg' },
    { id: 3, name: 'Designer Cushion Set', cat: 'Sofa', rating: 4.5, img: 'images/image-8.jpeg' },
    { id: 4, name: 'Marble Centre Table', cat: 'Sofa', rating: 5, img: 'images/image-15.jpeg' },
    { id: 5, name: 'Upholstered Bed', cat: 'Bedroom', rating: 5, img: 'images/Bedroom-1.png' },
    { id: 6, name: 'Padded Headboard', cat: 'Bedroom', rating: 4.5, img: 'images/image-141.jpeg' },
    { id: 7, name: 'Bedside Table & Lamp', cat: 'Bedroom', rating: 4, img: 'images/image-143.jpeg' },
    { id: 8, name: 'Luxury Bedding Set', cat: 'Bedroom', rating: 4.5, img: 'images/image-145.jpeg' },
    { id: 9, name: 'Six-Seater Dining Set', cat: 'Dining', rating: 5, img: 'images/image-130.jpeg' },
    { id: 10, name: 'Cushioned Dining Chairs', cat: 'Dining', rating: 4, img: 'images/image-131.jpeg' },
    { id: 11, name: 'Pendant Lighting', cat: 'Dining', rating: 4.5, img: 'images/image-132.jpeg' },
    { id: 12, name: 'Solid Wood Dining Table', cat: 'Dining', rating: 5, img: 'images/image-133.jpeg' },
    { id: 13, name: 'Curtains & Blinds', cat: 'Curtains', rating: 5, img: 'images/curtains-2.jpg' },
    { id: 14, name: 'Maroon Velvet Curtains', cat: 'Curtains', rating: 4.5, img: 'images/curtains-3.jpg' },
    { id: 15, name: 'Custom TV Unit', cat: 'Curtains', rating: 5, img: 'images/curtains-4.jpg' },
    { id: 16, name: 'Sliding Wardrobe', cat: 'Curtains', rating: 4.5, img: 'images/curtains-5.jpg' },
    { id: 17, name: 'Designer Accent Chair', cat: 'Chairs', rating: 4.5, img: 'images/image-31.jpeg' },
    { id: 18, name: 'Designer Accent Chair', cat: 'Chairs', rating: 4.5, img: 'images/image-39.jpeg' },
    { id: 19, name: 'Designer Accent Chair', cat: 'Chairs', rating: 4.5, img: 'images/image-43.jpeg' },
    { id: 20, name: 'Designer Accent Chair', cat: 'Chairs', rating: 4.5, img: 'images/image-54.jpeg' }
  ];
  const services = [
    ['fa-chair', 'Chairs & Sofa Repairing'], ['fa-bed', 'Mattress & Headboard'],
    ['fa-rug', 'Carpets'], ['fa-window-restore', 'Blinds (Parda) & Maintenance'],
    ['fa-bars', 'Vertical & Venetian Blinds'], ['fa-sun', 'Sun Control Film'],
    ['fa-screwdriver-wrench', 'Furniture Repairing Works'], ['fa-paint-roller', 'Pasting & Maintenance']
  ];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const FALLBACK = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='4' height='3'><rect width='4' height='3' fill='%23f1e7d3'/></svg>";
  const imgFallback = e => { e.target.onerror = null; e.target.src = FALLBACK; };
  const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const stars = r => [1, 2, 3, 4, 5].map(i => r >= i ? '<i class="fa-solid fa-star"></i>' : r >= i - .5 ? '<i class="fa-solid fa-star-half-stroke"></i>' : '<i class="fa-regular fa-star"></i>').join('');
  function toast(msg) { $('#toastBody').textContent = msg; bootstrap.Toast.getOrCreateInstance($('#toast'), { delay: 2000 }).show(); }

  let filter = 'all', term = '';
  const wishlist = new Set();

  /* ----- Render ----- */
  $('#categoryGrid').innerHTML = categories.map(c => `
    <div class="col-6 col-md-4 col-lg"><a href="#collection" class="cat-card" data-filter="${c.name}">
      <img src="${c.img}" alt="${c.label || c.name}" loading="lazy">
      <div><i class="fa-solid ${c.icon}"></i><h5>${c.label || c.name}</h5><span class="go"><i class="fa-solid fa-arrow-right"></i></span></div>
    </a></div>`).join('');

  $('#serviceGrid').innerHTML = services.map(([i, t]) => `
    <div class="col-6 col-lg-3"><div class="service"><i class="fa-solid ${i}"></i><h6>${t}</h6></div></div>`).join('');

  function renderProducts() {
    const list = products.filter(p => (filter === 'all' || p.cat === filter) && (p.name + ' ' + p.cat).toLowerCase().includes(term));
    $('#productGrid').innerHTML = list.map(p => `
      <div class="col-sm-6 col-lg-3"><article class="product">
        <div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy">
          <button class="wish ${wishlist.has(p.id) ? 'active' : ''}" data-id="${p.id}" aria-label="Save to wishlist"><i class="${wishlist.has(p.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i></button></div>
        <div class="product-body"><h5>${p.name}</h5><span class="cat">${p.cat}</span><div class="stars">${stars(p.rating)}</div>
          <a class="enq-btn" href="${wa('Hello M.S Furniture & Interiors, I want to enquire about: ' + p.name)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp me-1"></i>Get a Quote</a></div>
      </article></div>`).join('');
    $('#noResults').classList.toggle('d-none', list.length > 0);
    $$('#productGrid img').forEach(i => i.onerror = imgFallback);
  }
  function setFilter(f) { filter = f; $$('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === f)); renderProducts(); }

  document.addEventListener('click', e => {
    const w = e.target.closest('.wish');
    if (w) {
      const id = +w.dataset.id; wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id);
      w.classList.toggle('active', wishlist.has(id));
      w.innerHTML = `<i class="${wishlist.has(id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
      toast(wishlist.has(id) ? 'Saved to wishlist' : 'Removed from wishlist');
    }
    const c = e.target.closest('.cat-card'); if (c) setFilter(c.dataset.filter);
    const f = e.target.closest('.filter-btn'); if (f) setFilter(f.dataset.filter);
  });

  /* ----- Search ----- */
  $('#searchToggle').addEventListener('click', () => { $('#searchBar').classList.toggle('open'); $('#searchInput').focus(); });
  $('#searchInput').addEventListener('input', e => {
    term = e.target.value.trim().toLowerCase(); renderProducts();
    if (term) $('#collection').scrollIntoView({ behavior: 'smooth' });
  });

  /* ----- Enquiry form: validate, then open WhatsApp with the message ----- */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = id => $(id).value.trim();
    const rules = [['#cName', x => x.length >= 2], ['#cPhone', x => /^[6-9]\d{9}$/.test(x.replace(/\D/g, '').slice(-10))], ['#cSubject', x => x], ['#cMessage', x => x.length >= 10]];
    let ok = true;
    rules.forEach(([s, t]) => { const good = !!t(v(s)); $(s).classList.toggle('is-invalid', !good); if (!good) ok = false; });
    const msg = $('#contactMsg');
    if (!ok) { msg.className = 'form-msg err'; msg.textContent = 'Please fix the highlighted fields.'; return; }
    window.open(wa(`Hello M.S Furniture & Interiors,\nName: ${v('#cName')}\nPhone: ${v('#cPhone')}\nNeed: ${v('#cSubject')}\n${v('#cMessage')}`), '_blank');
    msg.className = 'form-msg ok'; msg.textContent = 'Opening WhatsApp. Press send to share your enquiry.';
    e.target.reset();
  });

  /* ----- Back to top, smooth scroll offset ----- */
  const top = $('#backToTop');
  window.addEventListener('scroll', () => top.classList.toggle('show', scrollY > 500), { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href')); if (!t || a.getAttribute('href') === '#') return;
    e.preventDefault(); scrollTo({ top: t.offsetTop - 70, behavior: 'smooth' });
    const m = $('#navMenu'); if (m.classList.contains('show')) bootstrap.Collapse.getInstance(m).hide();
  }));

  renderProducts();
  $('#year').textContent = new Date().getFullYear();
})();
