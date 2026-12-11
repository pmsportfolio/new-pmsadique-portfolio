export interface WhatsAppTarget {
  whatsappNumber: string;
  whatsappPrefill: string;
}

export function buildWhatsAppUrlFromConfig(
  siteInfo: WhatsAppTarget,
  customMessage?: string,
): string {
  const digits = siteInfo.whatsappNumber.replace(/[^\d]/g, "");
  const text = encodeURIComponent(customMessage || siteInfo.whatsappPrefill);
  return `https://wa.me/${digits}?text=${text}`;
}
