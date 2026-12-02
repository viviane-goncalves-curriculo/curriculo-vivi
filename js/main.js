/* ==========================================================================
   Interatividade do Portfólio Editorial
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Ano dinâmico no rodapé
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Menu Mobile
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Animações de Scroll Reveal
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Separadores (Tabs) dos Estudos de Caso (projetos.html)
  document.querySelectorAll('.case-study').forEach((study) => {
    const tabs = study.querySelectorAll('.case-tab-btn');
    const panels = study.querySelectorAll('.case-tab-panel');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-tab');

        tabs.forEach((t) => t.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        tab.classList.add('active');
        const targetPanel = study.querySelector(`#${targetId}`);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
      });
    });
  });

  // 4b. Alternador de Prévia Visual de Projetos (projetos.html)
  document.querySelectorAll('.mockup-browser').forEach((mockup) => {
    const btns = mockup.querySelectorAll('.preview-switch-btn');
    const imgs = mockup.querySelectorAll('.mockup-viewport img');
    const caption = mockup.querySelector('.preview-caption');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-preview');
        btns.forEach((b) => b.classList.remove('active'));
        imgs.forEach((img) => {
          img.classList.toggle('active', img.getAttribute('data-preview-img') === target);
        });
        btn.classList.add('active');
        if (caption && btn.getAttribute('data-caption')) {
          caption.textContent = btn.getAttribute('data-caption');
        }
      });
    });
  });

  // 5. Filtro da Galeria + Lightbox (galeria.html)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      galleryCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxVisual = document.getElementById('lightbox-visual');
  const lightboxTool = document.getElementById('lightbox-tool');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxPdf = document.getElementById('lightbox-pdf');
  const lightboxClose = document.getElementById('lightbox-close');

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (lightbox && galleryCards.length) {
    galleryCards.forEach((card) => {
      card.addEventListener('click', () => {
        const imgEl = card.querySelector('.gallery-visual img');
        const svgEl = card.querySelector('.gallery-visual svg');
        lightboxVisual.innerHTML = '';

        if (imgEl) {
          const bigImg = document.createElement('img');
          bigImg.src = imgEl.src;
          bigImg.alt = imgEl.alt;
          lightboxVisual.appendChild(bigImg);
        } else if (svgEl) {
          lightboxVisual.appendChild(svgEl.cloneNode(true));
        }

        lightboxTool.textContent = card.getAttribute('data-tool') || '';
        lightboxTitle.textContent = card.getAttribute('data-title') || '';
        lightboxDesc.textContent = card.getAttribute('data-desc') || '';

        if (lightboxPdf) {
          const pdfHref = card.getAttribute('data-pdf');
          if (pdfHref) {
            lightboxPdf.href = pdfHref;
            if (pdfHref.includes('figma.com')) {
              lightboxPdf.textContent = 'Abrir projeto no Figma ↗';
            } else if (pdfHref.includes('drive.google.com')) {
              lightboxPdf.textContent = 'Abrir caderno completo em PDF ↗';
            } else if (pdfHref.startsWith('http')) {
              lightboxPdf.textContent = 'Visitar site online ↗';
            } else {
              lightboxPdf.textContent = 'Abrir caderno completo em PDF ↗';
            }
            lightboxPdf.style.display = 'inline-flex';
          } else {
            lightboxPdf.style.display = 'none';
          }
        }

        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });
  }

  // 6. Envio seguro do formulário de contacto (sem expor e-mail nem telemóvel)
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const assunto = document.getElementById('assunto').value;
      const mensagem = document.getElementById('mensagem').value.trim();
      const honey = contactForm.querySelector('input[name="_honey"]')?.value;
      if (honey) return;

      const originalBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'A enviar...';
      }

      try {
        // Endpoint FormSubmit: após a primeira ativação no seu e-mail, pode substituir
        // o destinatário pelo código anónimo fornecido pelo FormSubmit para ocultá-lo também no código.
        const dest = atob('dmlhcGl6YUBnbWFpbC5jb20=');
        const response = await fetch(`https://formsubmit.co/ajax/${dest}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: nome,
            email: email,
            _replyto: email,
            _subject: `[Portfólio] ${assunto}`,
            assunto: assunto,
            message: mensagem,
            _template: 'table',
          }),
        });

        if (response.ok) {
          formFeedback.textContent = `Obrigada, ${nome}! A sua mensagem foi enviada com sucesso. Responderei com a maior brevidade.`;
          formFeedback.classList.add('visible');
          contactForm.reset();
        } else {
          throw new Error('Falha no envio');
        }
      } catch {
        formFeedback.textContent = 'Não foi possível concluir o envio neste momento. Por favor, tente novamente dentro de instantes.';
        formFeedback.classList.add('visible');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
});
