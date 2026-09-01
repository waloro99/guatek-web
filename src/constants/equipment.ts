/**
 * Catálogo de equipos de cómputo en venta.
 */

export type EquipmentSpec = {
  label: string;
  value: string;
};

export type EquipmentItem = {
  slug: string;
  name: string;
  brand: string;
  badge: string;
  condition: string;
  price: string;
  currency: string;
  image: string;
  imageAlt: string;
  summary: string;
  specs: EquipmentSpec[];
  highlights: string[];
};

export const equipmentItems: EquipmentItem[] = [
  {
    slug: "dell-vostro-14-3400",
    name: "Laptop Dell Vostro 14",
    brand: "Dell",
    badge: "Precio especial",
    condition: "Nueva, sellada y lista para usar",
    price: "Q2,200",
    currency: "GTQ",
    image: "/images/laptop-venta-guatek.jpg",
    imageAlt:
      "Laptop Dell Vostro 14 nueva con sus accesorios y caja original, oferta de GuaTek a Q2,200",
    summary:
      "Equipo confiable para tareas diarias, oficina y multitarea. Ideal para negocios que necesitan renovar equipo sin sobrepasar el presupuesto.",
    specs: [
      { label: "Pantalla", value: '14.0" HD Display' },
      { label: "Procesador", value: "Intel® Core™ i3-1115G4 de 11ª generación" },
      { label: "Memoria", value: "4GB DDR4" },
      { label: "Almacenamiento", value: "1TB HDD" },
      { label: "Gráficos", value: "Intel® UHD Graphics integrados" },
      { label: "Sistema operativo", value: "Windows® 10" },
      {
        label: "Conectividad",
        value: "Wireless-AC + Bluetooth® · Batería integrada de 3 celdas",
      },
    ],
    highlights: [
      "Rápida y eficiente para tareas diarias",
      "Componentes de calidad para uso continuo",
      "Batería integrada para trabajar sin interrupciones",
      "Entrega rápida y segura en Guatemala",
    ],
  },
];
