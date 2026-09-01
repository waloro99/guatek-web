import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
  ecommerceCase,
  ecommerceFeatures,
  type EcommerceFeatureIcon,
} from "@/constants/ecommerce";
import { getServiceWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Sección dedicada a tiendas en línea desarrolladas por GuaTek.
 */
export function EcommerceSection() {
  const whatsappUrl = getServiceWhatsAppUrl("Tiendas en línea / E-commerce");

  return (
    <section
      id="ecommerce"
      className="relative overflow-hidden bg-gradient-to-b from-[#DDEBFF] via-[#EAF2FF] to-[#F2F7FF] py-28 text-slate-950"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.055)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="absolute right-0 top-24 h-[420px] w-[420px] rounded-full bg-emerald-200/35 blur-[120px]" />
      <div className="absolute left-0 bottom-16 h-[420px] w-[420px] rounded-full bg-blue-200/45 blur-[120px]" />

      <Container className="relative z-10">
        <SectionTitle
          theme="light"
          label="E-commerce"
          title="Tiendas en línea que sí venden, no solo catálogos bonitos."
          description="Construimos tiendas donde el cliente encuentra el producto, arma su pedido y lo envía en segundos. Sin comisiones por venta y con el control del catálogo en manos del negocio."
        />

        {/* Beneficios de la línea de e-commerce */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {ecommerceFeatures.map((feature) => (
            <article
              key={feature.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm shadow-slate-200/60 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/70"
            >
              <div className="absolute left-6 right-6 top-0 h-[3px] scale-x-0 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition duration-500 group-hover:scale-x-100" />

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                <EcommerceIcon icon={feature.icon} />
              </div>

              <h3 className="text-lg font-bold tracking-tight text-slate-950">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        {/* Caso publicado */}
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Mockup navegable */}
          <a
            href={ecommerceCase.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir el proyecto ${ecommerceCase.client} en una pestaña nueva`}
            className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/90 p-5 shadow-sm shadow-slate-200/60 transition duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-200/40"
          >
            <div className="flex flex-1 flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50">
              {/* Barra del navegador */}
              <div className="flex h-11 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />

                <div className="ml-2 flex-1 truncate rounded-full bg-slate-100 px-4 py-1 text-center text-xs font-semibold tracking-[0.12em] text-slate-400">
                  {ecommerceCase.previewDomain}
                </div>
              </div>

              <StorePreview />
            </div>

            {/* Overlay interactivo */}
            <span className="pointer-events-none absolute inset-5 flex items-center justify-center rounded-[1.5rem] bg-slate-950/0 opacity-0 transition duration-500 group-hover:bg-slate-950/30 group-hover:opacity-100">
              <span className="rounded-full bg-white px-5 py-2 text-sm font-bold text-slate-950 shadow-xl">
                Abrir tienda ↗
              </span>
            </span>
          </a>

          {/* Detalle del caso */}
          <div className="flex flex-col rounded-[2rem] border border-slate-200/80 bg-white/90 p-7 shadow-sm shadow-slate-200/60 lg:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                Proyecto publicado
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                {ecommerceCase.year} · {ecommerceCase.type}
              </span>
            </div>

            <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-950">
              {ecommerceCase.client}
            </h3>

            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
              {ecommerceCase.title}
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              {ecommerceCase.description}
            </p>

            {/* Categorías del catálogo */}
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Categorías del catálogo
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {ecommerceCase.categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>

            {/* Marcas */}
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Marcas integradas
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {ecommerceCase.brands.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Resultados */}
            <dl className="mt-7 grid gap-3 sm:grid-cols-3">
              {ecommerceCase.results.map((result) => (
                <div
                  key={result.label}
                  className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3"
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {result.label}
                  </dt>
                  <dd className="mt-1 text-xl font-bold text-blue-600">
                    {result.value}
                  </dd>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {result.detail}
                  </p>
                </div>
              ))}
            </dl>

            {/* Acciones */}
            <div className="mt-auto flex flex-wrap gap-3 border-t border-slate-100 pt-6">
              <a
                href={ecommerceCase.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Ver el proyecto
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600"
              >
                Quiero mi tienda en línea
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Vista previa ilustrativa de una tienda en línea.
 */
function StorePreview() {
  const products = [
    { name: "Bornera de paso", brand: "KLEMSAN", price: "Q 18.00" },
    { name: "Guardamotor", brand: "Schneider", price: "Q 615.00" },
    { name: "Contactor 3P", brand: "LS Electric", price: "Q 340.00" },
    { name: "Riel DIN 35mm", brand: "Genérico", price: "Q 45.00" },
  ];

  return (
    <div className="relative flex min-h-[420px] flex-1 flex-col overflow-hidden bg-[#F8FAFC] p-5">
      {/* Fondo sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.10),_transparent_45%)]" />

      {/* Encabezado de la tienda */}
      <div className="relative flex shrink-0 items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
            Tienda en línea
          </p>
          <p className="text-sm font-bold text-slate-800">
            Material eléctrico industrial
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-blue-600 px-3 py-1.5 text-[10px] font-bold text-white">
          <span aria-hidden="true">🛒</span>
          Cotización · 4
        </div>
      </div>

      {/* Filtros de categoría */}
      <div className="relative mt-4 flex shrink-0 flex-wrap gap-2">
        {["Eléctrico", "Plomería", "Herramientas", "Ferretería"].map(
          (category, index) => (
            <span
              key={category}
              className={`rounded-full px-3 py-1 text-[10px] font-semibold transition duration-500 ${
                index === 0
                  ? "bg-slate-950 text-white"
                  : "bg-white text-slate-500 ring-1 ring-slate-200"
              }`}
            >
              {category}
            </span>
          )
        )}
      </div>

      {/* Grid de productos */}
      <div className="relative mt-4 grid flex-1 auto-rows-min grid-cols-2 content-start gap-3">
        {products.map((product) => (
          <div
            key={product.name}
            className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition duration-500 group-hover:border-blue-100 group-hover:shadow-md group-hover:shadow-blue-100/60"
          >
            <div className="h-14 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200" />

            <p className="mt-2 truncate text-[11px] font-bold text-slate-700">
              {product.name}
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              {product.brand}
            </p>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-[11px] font-bold text-blue-600">
                {product.price}
              </span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-bold text-blue-600">
                Agregar
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Barra de envío por WhatsApp */}
      <div className="relative mt-4 flex shrink-0 items-center justify-between rounded-2xl bg-[#25D366] px-4 py-3 text-white shadow-lg transition duration-500 group-hover:-translate-y-1">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em]">
          Enviar cotización
        </span>
        <span className="text-sm font-bold">WhatsApp →</span>
      </div>
    </div>
  );
}

/**
 * Renderiza el ícono de cada beneficio del e-commerce.
 */
function EcommerceIcon({ icon }: { icon: EcommerceFeatureIcon }) {
  const className = "h-5 w-5";

  if (icon === "catalog") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M4 5h7v6H4V5Zm9 0h7v6h-7V5ZM4 13h7v6H4v-6Zm9 0h7v6h-7v-6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "cart") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M6 7h14l-1.5 8h-11L6 7Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M6 7 5.5 4H3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 20h.01M17 20h.01" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    );
  }

  if (icon === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M20 11.5a8 8 0 0 1-11.9 6.9L4 19.5l1.2-3.9A8 8 0 1 1 20 11.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9 9.5c0 3 2.5 5.5 5.5 5.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10 1.4 1.4m0-12.8-1.4 1.4m-10 10-1.4 1.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
