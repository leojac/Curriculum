// @vitest-environment jsdom
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { initializeProjectDialogs } from './project-dialogs';

// jsdom no implementa <dialog> modal ni el scroll: se simulan lo justo para estas pruebas.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.open = false;
  };
  initializeProjectDialogs(document);
});

const ANCHO = 300;

function pintar(): HTMLElement {
  document.body.innerHTML = `
    <button type="button" data-project-open="proyecto-1">Abrir</button>
    <dialog id="proyecto-1" data-project-dialog>
      <button type="button" data-project-close>Cerrar</button>
      <div data-carousel>
        <div data-carousel-track>
          <img src="/a.png" alt="Imagen A" />
          <img src="/b.png" alt="Imagen B" />
          <img src="/c.png" alt="Imagen C" />
        </div>
        <button type="button" data-carousel-step="-1">Anterior</button>
        <button type="button" data-carousel-step="1">Siguiente</button>
        <button type="button" data-carousel-goto="0">1</button>
        <button type="button" data-carousel-goto="1">2</button>
        <button type="button" data-carousel-goto="2">3</button>
        <span data-carousel-counter></span>
        <button type="button" data-carousel-zoom>Ampliar</button>
      </div>
    </dialog>
    <dialog id="lightbox" data-lightbox>
      <img data-lightbox-image alt="" />
      <span data-lightbox-counter></span>
      <button type="button" data-lightbox-step="-1">Anterior</button>
      <button type="button" data-lightbox-step="1">Siguiente</button>
      <button type="button" data-lightbox-close>Cerrar</button>
    </dialog>`;
  const track = document.querySelector<HTMLElement>('[data-carousel-track]')!;
  Object.defineProperty(track, 'clientWidth', { configurable: true, value: ANCHO });
  track.scrollTo = vi.fn((opciones: ScrollToOptions) => {
    track.scrollLeft = opciones.left ?? 0;
  }) as unknown as HTMLElement['scrollTo'];
  return track;
}

const $ = <T extends HTMLElement>(selector: string): T => document.querySelector<T>(selector)!;
const lightbox = (): HTMLDialogElement => $<HTMLDialogElement>('#lightbox');
const imagenGrande = (): HTMLImageElement => $<HTMLImageElement>('[data-lightbox-image]');

beforeEach(() => {
  vi.unstubAllGlobals();
});

describe('diálogos de proyecto', () => {
  it('abre con su botón, cierra con el de cerrar y con un clic en el fondo', () => {
    pintar();
    const dialogo = $<HTMLDialogElement>('#proyecto-1');

    $('[data-project-open]').click();
    expect(dialogo.open).toBe(true);
    $('[data-project-close]').click();
    expect(dialogo.open).toBe(false);

    dialogo.showModal();
    dialogo.click();
    expect(dialogo.open).toBe(false);
  });

  it('ignora un botón que apunta a un diálogo inexistente', () => {
    pintar();
    $('[data-project-open]').dataset.projectOpen = 'no-existe';
    expect(() => $('[data-project-open]').click()).not.toThrow();
  });
});

describe('carrusel', () => {
  it('las flechas avanzan sin salirse del rango, con desplazamiento suave', () => {
    const track = pintar();

    $('[data-carousel-step="1"]').click();
    expect(track.scrollTo).toHaveBeenLastCalledWith({ left: ANCHO, behavior: 'smooth' });

    track.scrollLeft = 2 * ANCHO;
    $('[data-carousel-step="1"]').click();
    expect(track.scrollTo).toHaveBeenLastCalledWith({ left: 2 * ANCHO, behavior: 'smooth' });

    track.scrollLeft = 0;
    $('[data-carousel-step="-1"]').click();
    expect(track.scrollTo).toHaveBeenLastCalledWith({ left: 0, behavior: 'smooth' });
  });

  it('las miniaturas van a su imagen y respetan «reducir movimiento»', () => {
    const track = pintar();
    vi.stubGlobal('matchMedia', () => ({ matches: true }));

    $('[data-carousel-goto="2"]').click();
    expect(track.scrollTo).toHaveBeenLastCalledWith({ left: 2 * ANCHO, behavior: 'auto' });
  });

  it('al desplazarse actualiza el contador y la miniatura activa', () => {
    const track = pintar();
    track.scrollLeft = ANCHO;
    track.dispatchEvent(new Event('scroll'));

    expect($('[data-carousel-counter]').textContent).toBe('2 / 3');
    expect($('[data-carousel-goto="1"]').getAttribute('aria-current')).toBe('true');
    expect($('[data-carousel-goto="0"]').hasAttribute('aria-current')).toBe(false);
  });

  it('sin ancho (oculto) se queda en la primera imagen', () => {
    const track = pintar();
    Object.defineProperty(track, 'clientWidth', { configurable: true, value: 0 });
    track.dispatchEvent(new Event('scroll'));
    expect($('[data-carousel-counter]').textContent).toBe('1 / 3');
  });

  it('ignora el scroll de algo que no es un carrusel', () => {
    pintar();
    expect(() => document.body.dispatchEvent(new Event('scroll'))).not.toThrow();
  });
});

describe('visor en grande', () => {
  it('se abre en la imagen pulsada y recorre con flechas y teclado de forma circular', () => {
    pintar();
    $('[data-carousel-track] img[alt="Imagen B"]').click();

    expect(lightbox().open).toBe(true);
    expect(imagenGrande().getAttribute('src')).toBe('/b.png');
    expect(imagenGrande().alt).toBe('Imagen B');
    expect($('[data-lightbox-counter]').textContent).toBe('2 / 3');

    $('[data-lightbox-step="1"]').click();
    expect(imagenGrande().alt).toBe('Imagen C');
    $('[data-lightbox-step="1"]').click();
    expect(imagenGrande().alt).toBe('Imagen A');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(imagenGrande().alt).toBe('Imagen C');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(imagenGrande().alt).toBe('Imagen A');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(imagenGrande().alt).toBe('Imagen A');

    $('[data-lightbox-close]').click();
    expect(lightbox().open).toBe(false);
  });

  it('el botón de ampliar abre en la imagen actual del carrusel', () => {
    const track = pintar();
    track.scrollLeft = 2 * ANCHO;
    $('[data-carousel-zoom]').click();
    expect(imagenGrande().alt).toBe('Imagen C');
  });

  it('con una sola imagen oculta flechas y contador', () => {
    const track = pintar();
    track.querySelectorAll('img:not(:first-child)').forEach((img) => img.remove());
    $('[data-carousel-zoom]').click();

    expect($('[data-lightbox-counter]').hidden).toBe(true);
    expect($('[data-lightbox-step="1"]').hidden).toBe(true);
  });

  it('las flechas del teclado no hacen nada con el visor cerrado', () => {
    pintar();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(lightbox().open).toBe(false);
  });

  it('un clic en el fondo del visor lo cierra', () => {
    pintar();
    $('[data-carousel-zoom]').click();
    lightbox().click();
    expect(lightbox().open).toBe(false);
  });
});
