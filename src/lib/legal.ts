export const LEGAL_OWNER = {
  name: "Lucas Emanuel Domínguez Guridi",
  brand: "Lucas Dominguez Studio",
  taxId: "Z1324973V",
  location: "Arroyo de la Miel, Benalmádena (Málaga), España",
  /** Public address of the studio (Cloudflare Email Routing forwards it to `inbox`). */
  email: "lucas@lucasdominguezstudio.es",
  /** Lucas's own mailbox: notifications from the forms go straight here. */
  inbox: "lucase.dominguezguridi@gmail.com",
  phone: "+34 622 688 942",
  site: "https://lucasdominguezstudio.es",
};

export const LEGAL_UPDATED = "30 de noviembre de 2026";

export function legalHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title: `${title} · Lucas Domínguez Studio` },
      { name: "description", content: description },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: `${LEGAL_OWNER.site}${path}` }],
  };
}
