/**
 * Planes cobrables por mensualidad (Onvo).
 * Los montos van en unidad menor: CRC ₡15.000 → 1_500_000; USD $130 → 13000.
 * Misma tabla que mi-portafolio / Onvision Digital.
 */
export type CheckoutCurrency = "CRC" | "USD";

export type MonthlyCheckoutPlan = {
  id: string;
  description: string;
  currency: CheckoutCurrency;
  /** Unidad menor de la moneda (céntimos / centavos). */
  unitAmount: number;
  /** Cómo se llama el cobro en Onvo. Sin esto, "Mensualidad". */
  concept?: "Mensualidad" | "Pago único";
};

export const MONTHLY_CHECKOUT_PLANS: Record<string, MonthlyCheckoutPlan> = {
  "web-standard": {
    id: "web-standard",
    description: "Mensualidad · Página estándar — Onvision Digital",
    currency: "CRC",
    unitAmount: 1_500_000,
  },
  "web-pro": {
    id: "web-pro",
    description: "Mensualidad · Página Pro — Onvision Digital",
    currency: "CRC",
    unitAmount: 2_500_000,
  },
  "shop-standard": {
    id: "shop-standard",
    description: "Mensualidad · Tienda estándar — Onvision Digital",
    currency: "CRC",
    unitAmount: 2_200_000,
  },
  "shop-pro": {
    id: "shop-pro",
    description: "Mensualidad · Tienda Pro — Onvision Digital",
    currency: "CRC",
    unitAmount: 3_000_000,
  },
  "software-saas": {
    id: "software-saas",
    description: "Mensualidad · Software a medida — Onvision Digital",
    currency: "USD",
    unitAmount: 13_000,
  },
  "mobile-app": {
    id: "mobile-app",
    description: "Mensualidad · App móvil — Onvision Digital",
    currency: "USD",
    unitAmount: 15_000,
  },
  // Marketing digital: las campañas son un solo pago; las redes, mensualidad.
  "ads-google": {
    id: "ads-google",
    description: "Pago único · Google Ads — Onvision Digital",
    currency: "CRC",
    unitAmount: 3_500_000,
    concept: "Pago único",
  },
  "ads-meta": {
    id: "ads-meta",
    description: "Pago único · Meta Ads — Onvision Digital",
    currency: "CRC",
    unitAmount: 3_000_000,
    concept: "Pago único",
  },
  "social-standard": {
    id: "social-standard",
    description: "Mensualidad · Redes estándar — Onvision Digital",
    currency: "CRC",
    unitAmount: 6_700_000,
  },
  "social-pro": {
    id: "social-pro",
    description: "Mensualidad · Redes Pro — Onvision Digital",
    currency: "CRC",
    unitAmount: 11_200_000,
  },
  // Packs.
  "pack-presencia": {
    id: "pack-presencia",
    description: "Mensualidad · Pack Presencia — Onvision Digital",
    currency: "CRC",
    unitAmount: 7_200_000,
  },
  "pack-ventas": {
    id: "pack-ventas",
    description: "Mensualidad · Pack Ventas — Onvision Digital",
    currency: "CRC",
    unitAmount: 10_300_000,
  },
  "pack-crecimiento": {
    id: "pack-crecimiento",
    description: "Mensualidad · Pack Crecimiento — Onvision Digital",
    currency: "CRC",
    unitAmount: 15_300_000,
  },
};

/** Orden de checkoutId por pestaña de Planes. */
export const CHECKOUT_IDS_BY_GROUP = {
  web: ["web-standard", "web-pro"],
  shop: ["shop-standard", "shop-pro"],
  software: ["software-saas"],
  mobile: ["mobile-app"],
  marketing: ["ads-google", "ads-meta", "social-standard", "social-pro"],
  packs: ["pack-presencia", "pack-ventas", "pack-crecimiento"],
} as const;

export type CheckoutGroupKey = keyof typeof CHECKOUT_IDS_BY_GROUP;

export function getMonthlyCheckoutPlan(
  id: string,
): MonthlyCheckoutPlan | null {
  return MONTHLY_CHECKOUT_PLANS[id] ?? null;
}
