import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Define la estructura esperada del formulario de contacto.
 */
type ContactRequestBody = {
  name: string;
  email: string;
  service: string;
  message: string;
};

/**
 * Longitud máxima permitida por campo del formulario.
 */
const MAX_LENGTHS = {
  name: 120,
  email: 160,
  service: 80,
  message: 4000,
} as const;

/**
 * Valida que el texto recibido tenga contenido real y una longitud razonable.
 */
function isValidText(value: unknown, maxLength: number) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.trim().length <= maxLength
  );
}

/**
 * Valida el formato general de una dirección de correo.
 */
function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/**
 * Escapa caracteres especiales para evitar inyección de HTML en el correo.
 */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Elimina saltos de línea para que no se puedan inyectar cabeceras de correo.
 */
function sanitizeHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/**
 * Endpoint para enviar solicitudes de contacto desde el sitio web.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody;

    if (
      !isValidText(body.name, MAX_LENGTHS.name) ||
      !isValidText(body.email, MAX_LENGTHS.email) ||
      !isValidText(body.service, MAX_LENGTHS.service) ||
      !isValidText(body.message, MAX_LENGTHS.message)
    ) {
      return NextResponse.json(
        { message: "Revisa los campos del formulario." },
        { status: 400 }
      );
    }

    if (!isValidEmail(body.email)) {
      return NextResponse.json(
        { message: "El correo indicado no es válido." },
        { status: 400 }
      );
    }

    const name = sanitizeHeader(body.name);
    const email = sanitizeHeader(body.email);
    const service = sanitizeHeader(body.service);
    const message = body.message.trim();

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT);
    const smtpSecure = process.env.SMTP_SECURE === "true";
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const contactToEmail = process.env.CONTACT_TO_EMAIL;

    if (
      !smtpHost ||
      !Number.isFinite(smtpPort) ||
      smtpPort <= 0 ||
      !smtpUser ||
      !smtpPass ||
      !contactToEmail
    ) {
      return NextResponse.json(
        { message: "Configuración SMTP incompleta." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"GuaTek Web" <${smtpUser}>`,
      to: contactToEmail,
      replyTo: email,
      subject: `Nueva consulta web - ${service}`,
      text: `
Nueva consulta desde guatekgt.com

Nombre:
${name}

Correo:
${email}

Servicio de interés:
${service}

Mensaje:
${message}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a;">
          <h2>Nueva consulta desde guatekgt.com</h2>

          <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
          <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
          <p><strong>Servicio de interés:</strong> ${escapeHtml(service)}</p>

          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />

          <p><strong>Mensaje:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
        </div>
      `,
    });

    return NextResponse.json(
      { message: "Mensaje enviado correctamente." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "No se pudo enviar el mensaje." },
      { status: 500 }
    );
  }
}
