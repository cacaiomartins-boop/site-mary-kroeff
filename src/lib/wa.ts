import { clinic } from "../data/clinic";

export const linkWhats = (mensagem: string) => `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(mensagem)}`;

/** Registra um evento para o Google (Tag Manager / Ads), quando for instalado. */
export function evento(nome: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: object[] };
  (w.dataLayer = w.dataLayer || []).push({ event: nome });
}
