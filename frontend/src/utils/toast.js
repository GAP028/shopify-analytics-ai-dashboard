export const TOAST_EVENT = "app-toast";

export function showToast(message) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, { detail: { message: String(message) } })
  );
}
