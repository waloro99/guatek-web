import { Container } from "@/components/ui/Container";
import { giftrank, type GiftrankGuaranteeIcon } from "@/constants/giftrank";
import { getServiceWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Sección de lanzamiento de GiftRank, la aplicación propia de GuaTek.
 */
export function GiftrankSection() {
  const whatsappUrl = getServiceWhatsAppUrl("una aplicación propia como GiftRank");

  return (
    <section
      id="giftrank"
      className="relative overflow-hidden bg-gradient-to-b from-[#06142B] via-[#0B2347] to-[#06142B] py-28 text-white"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="absolute left-0 top-10 h-[460px] w-[460px] rounded-full bg-blue-500/20 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-[460px] w-[460px] rounded-full bg-emerald-400/15 blur-[150px]" />

      <Container className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Mensaje de lanzamiento */}
          <div className="lg:col-start-1 lg:row-start-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75 radar-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              Lanzamiento · Aplicación propia
            </div>

            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              Presentamos{" "}
              <span className="text-emerald-300">{giftrank.name}</span>, la
              primera app creada por GuaTek.
            </h2>

            <p className="mt-5 text-lg font-medium leading-8 text-white/90">
              {giftrank.claim}
            </p>

            <p className="mt-4 text-base leading-8 text-slate-300">
              {giftrank.description}
            </p>
          </div>

          {/* Vista previa de la app */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <AppPreview />
          </div>

          {/* Garantías y acciones */}
          <div className="lg:col-start-1 lg:row-start-2">
            {/* Garantías comprobables */}
            <div className="grid gap-4 sm:grid-cols-2">
              {giftrank.guarantees.map((guarantee) => (
                <div
                  key={guarantee.title}
                  className="rounded-2xl border border-white/12 bg-white/5 p-5 backdrop-blur transition duration-300 hover:border-emerald-300/40 hover:bg-white/10"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <GuaranteeIcon icon={guarantee.icon} />
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-white">
                    {guarantee.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {guarantee.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Acciones */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={giftrank.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-bold text-[#06142B] shadow-xl shadow-emerald-500/25 transition duration-300 hover:-translate-y-1 hover:bg-emerald-300"
              >
                Abrir {giftrank.name}
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/15"
              >
                Quiero una app así para mi negocio
              </a>
            </div>

            <p className="mt-5 text-sm leading-6 text-white/55">
              Desarrollada, publicada y mantenida por GuaTek. Corre en{" "}
              <span className="font-semibold text-white/80">
                {giftrank.domain}
              </span>
              , subdominio oficial de este mismo sitio.
            </p>
          </div>
        </div>

        {/* Cómo funciona */}
        <div className="mt-20 border-t border-white/10 pt-12">
          <h3 className="text-center text-sm font-bold uppercase tracking-[0.25em] text-emerald-300">
            Cómo funciona
          </h3>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {giftrank.steps.map((step) => (
              <article
                key={step.number}
                className="group relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/5 p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-emerald-300/35 hover:bg-white/10"
              >
                <div className="absolute left-7 right-7 top-0 h-[3px] scale-x-0 rounded-full bg-gradient-to-r from-emerald-400 to-blue-400 transition duration-500 group-hover:scale-x-100" />

                <span className="text-5xl font-bold text-emerald-300/35 transition duration-300 group-hover:text-emerald-300/60">
                  {step.number}
                </span>

                <h4 className="mt-3 text-xl font-bold text-white">
                  {step.title}
                </h4>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Tarjeta que reproduce el resultado de afinidad de la aplicación.
 */
function AppPreview() {
  const { demo, name, domain, price } = giftrank;

  // Longitud del semicírculo del medidor: PI * radio (70).
  const arcLength = Math.PI * 70;
  const filled = (arcLength * demo.score) / 100;

  return (
    <div className="relative">
      {/* Resplandor de fondo */}
      <div className="absolute -inset-6 rounded-[3rem] bg-emerald-400/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-[#E4D9C6] bg-[#F6EFE4] p-7 text-[#1B2A20] shadow-2xl shadow-blue-950/40">
        {/* Encabezado de la app */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F4D3A] text-sm font-bold text-[#F6EFE4]">
              G
            </span>
            <span className="text-lg font-bold tracking-tight">{name}</span>
          </div>

          <span className="rounded-full bg-[#1F4D3A] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F6EFE4]">
            {price}
          </span>
        </div>

        {/* Consulta de regalo */}
        <div className="mt-7 rounded-2xl border border-[#E4D9C6] bg-white/70 p-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B2A20]/50">
            Regalo para {demo.recipient} · {demo.occasion}
          </p>

          <p className="mt-3 text-xl font-bold">“{demo.gift}”</p>

          {/* Medidor de afinidad */}
          <div className="relative mx-auto mt-6 h-[104px] w-[180px]">
            <svg viewBox="0 0 180 104" className="h-full w-full">
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                fill="none"
                stroke="#E0D5C0"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                fill="none"
                stroke="#1F4D3A"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${filled} ${arcLength}`}
              />
            </svg>

            <div className="absolute inset-x-0 bottom-0 text-center">
              <span className="text-4xl font-bold text-[#1F4D3A]">
                {demo.score}
              </span>
            </div>
          </div>

          <p className="mt-2 text-sm font-bold text-[#1F4D3A]">{demo.label}</p>

          <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-[#1B2A20]/40">
            Ejemplo ilustrativo
          </p>
        </div>

        {/* Pie de la tarjeta */}
        <div className="mt-6 flex items-center justify-between border-t border-[#E4D9C6] pt-5 text-xs">
          <span className="font-semibold text-[#1B2A20]/60">{domain}</span>
          <span className="rounded-full bg-[#1F4D3A]/10 px-3 py-1 font-bold text-[#1F4D3A]">
            Sin spoilers
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Renderiza el ícono de cada garantía de la aplicación.
 */
function GuaranteeIcon({ icon }: { icon: GiftrankGuaranteeIcon }) {
  const className = "h-5 w-5";

  if (icon === "free") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M4 9h16v10H4V9Zm0 0 1-4h14l1 4M12 9v10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 9c-2.5 0-4-1-4-2.5S9 4 10 4.5 12 7 12 9Zm0 0c2.5 0 4-1 4-2.5S15 4 14 4.5 12 7 12 9Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "lock") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <rect
          x="5"
          y="10"
          width="14"
          height="10"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (icon === "shield") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path
          d="M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m9 11.8 2.1 2.1L15 10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
