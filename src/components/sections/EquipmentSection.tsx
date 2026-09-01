import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { equipmentItems } from "@/constants/equipment";
import { getProductWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Sección de venta de equipos de cómputo.
 */
export function EquipmentSection() {
  return (
    <section
      id="equipos"
      className="relative overflow-hidden bg-gradient-to-b from-[#F2F7FF] via-[#E6F0FF] to-[#BFD8FA] py-28 text-slate-950"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.055)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="absolute left-0 top-24 h-[420px] w-[420px] rounded-full bg-blue-200/45 blur-[120px]" />
      <div className="absolute right-0 bottom-16 h-[420px] w-[420px] rounded-full bg-cyan-200/40 blur-[120px]" />

      <Container className="relative z-10">
        <SectionTitle
          theme="light"
          label="Equipos"
          title="También vendemos equipo de cómputo listo para trabajar."
          description="Laptops nuevas, con garantía de fábrica y entrega rápida en Guatemala. Te asesoramos para que compres el equipo que realmente necesita tu negocio."
        />

        <div className="mt-16 space-y-10">
          {equipmentItems.map((item) => {
            const whatsappUrl = getProductWhatsAppUrl(item.name, item.price);

            return (
              <article
                key={item.slug}
                className="group grid gap-8 rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm shadow-slate-200/60 transition duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-200/40 lg:grid-cols-[0.9fr_1.1fr] lg:p-8"
              >
                {/* Imagen del equipo */}
                <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    width={1024}
                    height={1536}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="h-auto w-full object-contain"
                  />
                </div>

                {/* Detalle del equipo */}
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      {item.badge}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      {item.brand}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-600">
                      {item.condition}
                    </span>
                  </div>

                  <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.summary}
                  </p>

                  {/* Especificaciones */}
                  <dl className="mt-7 grid gap-3 sm:grid-cols-2">
                    {item.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 transition duration-300 group-hover:border-blue-100"
                      >
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                          {spec.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-slate-800">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Beneficios */}
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Precio y acciones */}
                  <div className="mt-auto flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Precio especial
                      </p>
                      <p className="text-4xl font-bold tracking-tight text-blue-600">
                        {item.price}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition duration-300 hover:-translate-y-1 hover:bg-[#1EBE5D]"
                      >
                        Reservar por WhatsApp
                      </a>

                      <a
                        href="#contacto"
                        className="inline-flex rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600"
                      >
                        Consultar por correo
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Disponibilidad sujeta a existencias. Escríbenos para confirmar stock y
          coordinar la entrega.
        </p>
      </Container>
    </section>
  );
}
