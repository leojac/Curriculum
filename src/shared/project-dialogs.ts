/** Mueve el carrusel a la imagen `index` (0-based), sin salirse del rango. */
function scrollToSlide(track: HTMLElement, index: number): void {
  const total = track.children.length;
  const target = Math.max(0, Math.min(total - 1, index));
  // Respeta "reducir movimiento" del sistema
  const reducirMovimiento =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  track.scrollTo({
    left: target * track.clientWidth,
    behavior: reducirMovimiento ? 'auto' : 'smooth',
  });
}

function currentSlide(track: HTMLElement): number {
  return track.clientWidth > 0 ? Math.round(track.scrollLeft / track.clientWidth) : 0;
}

/** Actualiza el contador ("2 / 5") y la miniatura activa de un carrusel. */
function syncCarousel(track: HTMLElement): void {
  const carousel = track.closest<HTMLElement>('[data-carousel]');
  if (!carousel) return;
  const index = currentSlide(track);
  const counter = carousel.querySelector<HTMLElement>('[data-carousel-counter]');
  if (counter) counter.textContent = `${index + 1} / ${track.children.length}`;
  carousel.querySelectorAll<HTMLElement>('[data-carousel-goto]').forEach((thumb) => {
    const active = Number(thumb.dataset.carouselGoto) === index;
    if (active) thumb.setAttribute('aria-current', 'true');
    else thumb.removeAttribute('aria-current');
  });
}

interface LightboxImage {
  src: string;
  alt: string;
}

// Estado del visor de imagen en grande (uno solo para toda la página)
let lightboxImages: LightboxImage[] = [];
let lightboxIndex = 0;

function renderLightbox(lightbox: HTMLElement): void {
  const image = lightbox.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const counter = lightbox.querySelector<HTMLElement>('[data-lightbox-counter]');
  const current = lightboxImages[lightboxIndex];
  if (image && current) {
    image.src = current.src;
    image.alt = current.alt;
  }
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
  lightbox
    .querySelectorAll<HTMLElement>('[data-lightbox-step]')
    .forEach((button) => (button.hidden = lightboxImages.length < 2));
  if (counter) counter.hidden = lightboxImages.length < 2;
}

function stepLightbox(lightbox: HTMLElement, step: number): void {
  const total = lightboxImages.length;
  if (total === 0) return;
  lightboxIndex = (lightboxIndex + step + total) % total;
  renderLightbox(lightbox);
}

/** Abre el visor a pantalla completa con las imágenes del carrusel indicado. */
function openLightbox(root: Document, track: HTMLElement, index: number): void {
  const lightbox = root.getElementById('lightbox');
  if (!(lightbox instanceof HTMLDialogElement)) return;
  lightboxImages = Array.from(track.querySelectorAll<HTMLImageElement>('img')).map((img) => ({
    src: img.getAttribute('src') ?? '',
    alt: img.alt,
  }));
  lightboxIndex = Math.max(0, Math.min(lightboxImages.length - 1, index));
  renderLightbox(lightbox);
  lightbox.showModal();
}

export function initializeProjectDialogs(root: Document = document): void {
  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const openButton = target.closest<HTMLButtonElement>('[data-project-open]');
    if (openButton) {
      const dialogId = openButton.dataset.projectOpen;
      const dialog = dialogId ? root.getElementById(dialogId) : null;
      if (dialog instanceof HTMLDialogElement) dialog.showModal();
      return;
    }

    const closeButton = target.closest<HTMLButtonElement>('[data-project-close]');
    if (closeButton) {
      closeButton.closest('dialog')?.close();
      return;
    }

    // Visor en grande: botón de ampliar o clic en la imagen del carrusel
    const zoom = target.closest<HTMLElement>('[data-carousel-zoom]');
    const clickedImage = target.closest<HTMLElement>('[data-carousel-track] img');
    if (zoom || clickedImage) {
      const carousel = (zoom ?? clickedImage)?.closest('[data-carousel]');
      const track = carousel?.querySelector<HTMLElement>('[data-carousel-track]');
      if (track) {
        const index = clickedImage
          ? Array.from(track.children).indexOf(clickedImage)
          : currentSlide(track);
        openLightbox(root, track, Math.max(0, index));
      }
      return;
    }

    const lightboxClose = target.closest<HTMLElement>('[data-lightbox-close]');
    if (lightboxClose) {
      lightboxClose.closest('dialog')?.close();
      return;
    }

    const lightboxStep = target.closest<HTMLElement>('[data-lightbox-step]');
    if (lightboxStep) {
      const lightbox = lightboxStep.closest<HTMLElement>('#lightbox');
      if (lightbox) stepLightbox(lightbox, Number(lightboxStep.dataset.lightboxStep));
      return;
    }

    // Carrusel: flechas (data-carousel-step) y miniaturas (data-carousel-goto)
    const control = target.closest<HTMLElement>('[data-carousel-step], [data-carousel-goto]');
    if (control) {
      const track = control
        .closest('[data-carousel]')
        ?.querySelector<HTMLElement>('[data-carousel-track]');
      if (track) {
        const step = control.dataset.carouselStep;
        const goto = control.dataset.carouselGoto;
        if (step !== undefined) scrollToSlide(track, currentSlide(track) + Number(step));
        else if (goto !== undefined) scrollToSlide(track, Number(goto));
      }
      return;
    }

    if (
      target instanceof HTMLDialogElement &&
      (target.matches('[data-project-dialog]') || target.matches('[data-lightbox]'))
    ) {
      target.close();
    }
  });

  // `scroll` no burbujea: se escucha en captura para actualizar contador y miniaturas
  root.addEventListener(
    'scroll',
    (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.matches('[data-carousel-track]')) {
        syncCarousel(target);
      }
    },
    true,
  );

  // Flechas del teclado en el visor en grande
  root.addEventListener('keydown', (event) => {
    const lightbox = root.getElementById('lightbox');
    if (!(lightbox instanceof HTMLDialogElement) || !lightbox.open) return;
    const key = (event as KeyboardEvent).key;
    if (key === 'ArrowLeft') stepLightbox(lightbox, -1);
    else if (key === 'ArrowRight') stepLightbox(lightbox, 1);
  });
}
