import { siteConfig } from "@/config/site";
export function getWhatsAppUrl() {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
}
