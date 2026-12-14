export function track(event: string) {
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', event);
}
