(function () {
  const serviceGroups = {
    'Impresión y terminación de documentos': [
      'Impresiones', 'Empastados', 'Preparación e impresión de tesis y monográficos',
      'Terminación y presentación profesional de documentos', 'Memorias USB y memorias tipo tarjeta',
      'Copias y servicios relacionados con documentos'
    ],
    'Servicios académicos y de digitación': [
      'Digitación profesional', 'Apoyo y acompañamiento académico', 'Tesis', 'Monográficos',
      'Proyectos de investigación', 'Informes de pasantía', 'Investigación-acción',
      'Organización y formato de documentos académicos', 'Revisión y corrección de trabajos',
      'Tablas, gráficos y anexos', 'Ensayos académicos', 'Preparación de diapositivas profesionales',
      'Apoyo para presentaciones y sustentaciones', 'Currículum vitae profesional', 'Cartas y documentos profesionales'
    ],
    'Papelería y servicios complementarios': [
      'Venta de materiales de oficina y papelería', 'Memorias USB', 'Artículos y suministros relacionados',
      'Servicios de apoyo para estudiantes y profesionales'
    ],
    'Servicios digitales': [
      'Creación y edición de presentaciones', 'Edición de documentos digitales', 'Creación y edición de videos',
      'Instalación de Windows', 'Apoyo en procesos y plataformas digitales',
      'Servicios relacionados con inscripciones y procesos universitarios, cuando corresponda'
    ]
  };

  const form = document.querySelector('[data-request-form]');
  if (form) {
    const category = form.elements.namedItem('category');
    const service = form.elements.namedItem('service');

    category.addEventListener('change', () => {
      service.replaceChildren(new Option('Elige un servicio', ''));
      (serviceGroups[category.value] || []).forEach((item) => service.add(new Option(item, item)));
      service.disabled = !category.value;
      service.setAttribute('aria-disabled', String(service.disabled));
      clearError(category);
      clearError(service);
    });

    form.addEventListener('input', (event) => clearError(event.target));
    form.addEventListener('change', (event) => clearError(event.target));
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = ['name', 'category', 'service'].map((name) => form.elements.namedItem(name));
      let firstInvalid = null;
      fields.forEach((field) => {
        const invalid = !field.value.trim() || (field.name === 'service' && service.disabled);
        if (invalid) {
          setError(field, 'Completa este campo para continuar.');
          firstInvalid ||= field;
        }
      });
      if (firstInvalid) {
        firstInvalid.focus();
        form.querySelector('[data-form-status]').textContent = 'Revisa los campos indicados antes de continuar.';
        return;
      }

      const message = [
        "Hola, SAUL'S SERVICES.", '',
        `Mi nombre es ${form.elements.namedItem('name').value.trim()}.`,
        `Necesito: ${service.value}.`,
        '¿Podrias ayudarme?'
      ].join('\n');
      form.querySelector('[data-form-status]').textContent = 'Listo. Revisa el mensaje en WhatsApp y pulsa Enviar.';
      window.open(`https://wa.me/18492642744?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  }

  function setError(field, message) {
    if (!field) return;
    field.setAttribute('aria-invalid', 'true');
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = message;
  }
  function clearError(field) {
    if (!field || !field.id) return;
    field.removeAttribute('aria-invalid');
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = '';
  }

  const timeline = document.querySelector('.timeline-swiper');
  if (timeline && window.Swiper) {
    new Swiper(timeline, {
      slidesPerView: 1,
      spaceBetween: 18,
      grabCursor: true,
      pagination: { el: timeline.querySelector('.swiper-pagination'), clickable: true },
      navigation: { nextEl: document.querySelector('.timeline-next'), prevEl: document.querySelector('.timeline-prev') },
      breakpoints: { 640: { slidesPerView: 2, spaceBetween: 20 }, 1000: { slidesPerView: 3, spaceBetween: 22 } }
    });
  }

  const mapElement = document.getElementById('map');
  if (mapElement && window.L) {
    const coordinates = [18.823646272686474, -71.23536862513741];
    const map = L.map(mapElement, { scrollWheelZoom: false }).setView(coordinates, 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    L.marker(coordinates).addTo(map).bindPopup('<strong>SAUL\'S SERVICES</strong><br>Frente Mirador Nte., San Juan de la Maguana 72000');
  }

  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lightboxImage = lightbox.querySelector('img');
    const closeButton = lightbox.querySelector('.lightbox-close');
    document.querySelectorAll('[data-gallery-image]').forEach((button) => {
      button.addEventListener('click', () => {
        lightboxImage.src = button.dataset.src;
        lightboxImage.alt = button.dataset.alt;
        lightbox.hidden = false;
        closeButton.focus();
      });
    });
    const closeLightbox = () => { lightbox.hidden = true; };
    closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !lightbox.hidden) closeLightbox(); });
  }
})();