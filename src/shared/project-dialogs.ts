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

    if (target instanceof HTMLDialogElement && target.matches('[data-project-dialog]')) {
      target.close();
    }
  });
}
