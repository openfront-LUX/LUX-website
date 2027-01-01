let lastPlayerTrigger: HTMLElement | null = null;

export function rememberPlayerTrigger(el: HTMLElement | null): void {
  lastPlayerTrigger = el;
}

export function restorePlayerTriggerFocus(): void {
  if (lastPlayerTrigger && lastPlayerTrigger.isConnected) {
    lastPlayerTrigger.focus();
  }
  lastPlayerTrigger = null;
}
