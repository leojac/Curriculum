import { afterEach, describe, expect, it, vi } from 'vitest';
import { initializeProjectDialogs } from './project-dialogs';

class FakeElement extends EventTarget {
  closestTargets = new Map<string, FakeElement | null>();
  matchingSelectors = new Set<string>();

  closest(selector: string): FakeElement | null {
    return this.closestTargets.get(selector) ?? null;
  }

  matches(selector: string): boolean {
    return this.matchingSelectors.has(selector);
  }
}

class FakeButton extends FakeElement {
  dataset: { projectOpen?: string } = {};
}

class FakeDialog extends FakeElement {
  showModal = vi.fn();
  close = vi.fn();
}

class FakeDocument {
  private clickListener?: EventListener;
  dialogs = new Map<string, FakeElement>();

  addEventListener(type: string, listener: EventListenerOrEventListenerObject): void {
    if (type === 'click' && typeof listener === 'function') this.clickListener = listener;
  }

  getElementById = vi.fn((id: string): HTMLElement | null => {
    return (this.dialogs.get(id) as unknown as HTMLElement | undefined) ?? null;
  });

  click(target: unknown): void {
    this.clickListener?.({ target } as unknown as Event);
  }
}

function useFakeDom(): void {
  vi.stubGlobal('Element', FakeElement);
  vi.stubGlobal('HTMLDialogElement', FakeDialog);
}

function initialize(root: FakeDocument): void {
  initializeProjectDialogs(root as unknown as Document);
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('initializeProjectDialogs', () => {
  it('ignores click targets that are not elements', () => {
    useFakeDom();
    const root = new FakeDocument();
    initialize(root);

    root.click({});

    expect(root.dialogs.size).toBe(0);
  });

  it('opens the dialog referenced by a project button', () => {
    useFakeDom();
    const root = new FakeDocument();
    const dialog = new FakeDialog();
    const button = new FakeButton();
    button.dataset.projectOpen = 'project-1';
    const icon = new FakeElement();
    icon.closestTargets.set('[data-project-open]', button);
    root.dialogs.set('project-1', dialog);
    initialize(root);

    root.click(icon);

    expect(dialog.showModal).toHaveBeenCalledOnce();
  });

  it('does nothing when the open button has no dialog id', () => {
    useFakeDom();
    const root = new FakeDocument();
    const button = new FakeButton();
    const icon = new FakeElement();
    icon.closestTargets.set('[data-project-open]', button);
    initialize(root);

    root.click(icon);

    expect(root.getElementById).not.toHaveBeenCalled();
  });

  it('does nothing when the referenced element is not a dialog', () => {
    useFakeDom();
    const root = new FakeDocument();
    const button = new FakeButton();
    button.dataset.projectOpen = 'project-1';
    const icon = new FakeElement();
    icon.closestTargets.set('[data-project-open]', button);
    const notDialog = new FakeElement();
    const showModal = vi.fn();
    Object.assign(notDialog, { showModal });
    root.dialogs.set('project-1', notDialog);
    initialize(root);

    root.click(icon);

    expect(showModal).not.toHaveBeenCalled();
  });

  it('closes the dialog when its close button is clicked', () => {
    useFakeDom();
    const root = new FakeDocument();
    const dialog = new FakeDialog();
    const button = new FakeButton();
    button.closestTargets.set('dialog', dialog);
    button.closestTargets.set('[data-project-close]', button);
    initialize(root);

    root.click(button);

    expect(dialog.close).toHaveBeenCalledOnce();
  });

  it('handles a close button without a dialog parent', () => {
    useFakeDom();
    const root = new FakeDocument();
    const button = new FakeButton();
    button.closestTargets.set('[data-project-close]', button);
    initialize(root);

    expect(() => root.click(button)).not.toThrow();
  });

  it('closes when the dialog backdrop is clicked', () => {
    useFakeDom();
    const root = new FakeDocument();
    const dialog = new FakeDialog();
    dialog.matchingSelectors.add('[data-project-dialog]');
    initialize(root);

    root.click(dialog);

    expect(dialog.close).toHaveBeenCalledOnce();
  });

  it('does not close a dialog when its content is clicked', () => {
    useFakeDom();
    const root = new FakeDocument();
    const dialog = new FakeDialog();
    initialize(root);

    root.click(dialog);

    expect(dialog.close).not.toHaveBeenCalled();
  });

  it('does not close when an unrelated element is clicked', () => {
    useFakeDom();
    const root = new FakeDocument();
    initialize(root);

    expect(() => root.click(new FakeElement())).not.toThrow();
  });

  it('uses the document as the default event root', () => {
    useFakeDom();
    const root = new FakeDocument();
    vi.stubGlobal('document', root);

    expect(() => initializeProjectDialogs()).not.toThrow();
  });
});
