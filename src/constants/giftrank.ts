/**
 * Información de GiftRank, la aplicación propia desarrollada por GuaTek.
 */

export const giftrank = {
  name: "GiftRank",
  url: "https://giftrank.guatekgt.com/",
  domain: "giftrank.guatekgt.com",
  tagline: "El regalo perfecto, sin arruinar la sorpresa.",
  claim: "¿Le va a gustar? Descúbrelo sin preguntarle.",
  description:
    "La persona responde un test corto y arma su GiftDNA. Quien quiera regalarle algo escribe qué tiene pensado y recibe un índice de afinidad, sin ver las respuestas y sin arruinar la sorpresa.",
  price: "Gratis",
  steps: [
    {
      number: "1",
      title: "Responde el test",
      description:
        "Colores, estilo, planes de sábado, lo que te encanta y lo que no quieres recibir. Toques rápidos, nada de formularios eternos.",
    },
    {
      number: "2",
      title: "Comparte tu @",
      description:
        "Ponlo en tu bio, en tu estado de WhatsApp o en un QR. Tus respuestas se quedan privadas.",
    },
    {
      number: "3",
      title: "Te regalan bien",
      description:
        "Quien te busca describe un regalo y recibe un índice de afinidad. Tú no ves la consulta; la sorpresa sigue intacta.",
    },
  ],
  guarantees: [
    {
      title: "Gratis para las personas",
      description: "Sin cuentas de pago, sin prueba limitada y sin anuncios.",
      icon: "free",
    },
    {
      title: "Tus respuestas son privadas",
      description:
        "Nadie ve lo que contestaste. Quien consulta solo recibe un índice redondeado.",
      icon: "lock",
    },
    {
      title: "Pedimos lo mínimo",
      description:
        "Sin dirección, sin teléfono y sin documentos. Borras tu cuenta y todo se va.",
      icon: "shield",
    },
    {
      title: "Dominio oficial de GuaTek",
      description:
        "Corre en giftrank.guatekgt.com, un subdominio de este mismo sitio, sobre HTTPS.",
      icon: "verified",
    },
  ],
  demo: {
    recipient: "@sofi.gt",
    occasion: "Navidad",
    gift: "Sudadero Nike negro",
    score: 80,
    label: "Afinidad muy alta",
  },
} as const;

export type GiftrankGuaranteeIcon =
  (typeof giftrank.guarantees)[number]["icon"];
