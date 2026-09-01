/**
 * Información de la línea de tiendas en línea (e-commerce) de GuaTek.
 */

export const ecommerceFeatures = [
  {
    title: "Catálogo por categorías",
    description:
      "Productos ordenados por categoría, marca y disponibilidad, fáciles de navegar desde el celular.",
    icon: "catalog",
  },
  {
    title: "Carrito y cotización",
    description:
      "El cliente arma su lista y la envía como pedido o solicitud de cotización formal.",
    icon: "cart",
  },
  {
    title: "Pedidos por WhatsApp",
    description:
      "El pedido llega directo al WhatsApp del negocio, con el detalle listo para responder.",
    icon: "whatsapp",
  },
  {
    title: "Administrable y escalable",
    description:
      "Se agregan productos, precios y marcas sin depender de nosotros para cada cambio.",
    icon: "settings",
  },
] as const;

export type EcommerceFeatureIcon = (typeof ecommerceFeatures)[number]["icon"];

export const ecommerceCase = {
  client: "TABESA",
  title: "Tienda en línea para distribuidora industrial",
  url: "https://tabesa-ecommerce.vercel.app/",
  previewDomain: "tabesa-ecommerce.vercel.app",
  year: "2026",
  type: "E-commerce",
  description:
    "Tienda en línea para una distribuidora de material eléctrico industrial en Guatemala. Catálogo dividido en Eléctrico, Plomería, Herramientas y Ferretería General, con filtro por marca y solicitud de cotización que llega directo al negocio por WhatsApp.",
  tags: ["E-commerce", "Catálogo", "Cotización", "WhatsApp"],
  categories: ["Eléctrico", "Plomería", "Herramientas", "Ferretería General"],
  brands: ["Schneider Electric", "LS Electric", "KLEMSAN"],
  results: [
    {
      label: "Catálogo en línea",
      value: "24/7",
      detail: "Los clientes consultan productos sin llamar ni escribir.",
    },
    {
      label: "Cotizaciones",
      value: "Automáticas",
      detail: "El pedido llega armado y sin errores de transcripción.",
    },
    {
      label: "Adaptado a móvil",
      value: "100%",
      detail: "Pensado para consultar producto desde obra o bodega.",
    },
  ],
} as const;
