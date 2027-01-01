import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import type { FormData } from "@/app/types";

// Rate limiting: in-memory store (use Redis in production)
const requestCounts = new Map<string, { count: number; resetAt: number }>();

const RATE_LIMIT_MAX = 5; // max requests per window
const RATE_LIMIT_WINDOW = 10 * 60 * 1000; // 10 minutes in ms

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = requestCounts.get(ip);

  if (!entry || now > entry.resetAt) {
    requestCounts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count += 1;
  return true;
}

// Validate form data shape and content
function validateForm(data: unknown): data is FormData {
  if (!data || typeof data !== "object") return false;

  const obj = data as Record<string, unknown>;

  // Required fields
  if (typeof obj.name !== "string" || obj.name.trim().length < 2 || obj.name.trim().length > 100) return false;
  if (typeof obj.phone !== "string" || !/^[+\d\s()-]{7,18}$/.test(obj.phone.trim())) return false;

  // Optional email
  if (obj.email !== undefined && obj.email !== "" && typeof obj.email !== "string") return false;
  if (typeof obj.email === "string" && obj.email.length > 200) return false;

  // Service
  if (obj.service !== undefined && typeof obj.service !== "string") return false;
  if (typeof obj.service === "string" && obj.service.length > 100) return false;

  // Comment
  if (obj.comment !== undefined && typeof obj.comment !== "string") return false;
  if (typeof obj.comment === "string" && obj.comment.length > 2000) return false;

  return true;
}

// Sanitize input to prevent XSS in email templates
function sanitize(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = parseInt(process.env.SMTP_PORT || "587");
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const EMAIL_FROM = process.env.EMAIL_FROM || "topholodservice@gmail.com";
const EMAIL_TO = process.env.EMAIL_TO || "topholodservice@gmail.com";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "https://xn--80aaqqg.xn--p1ai";

const serviceOptions = [
  { value: "", label: "Выберите услугу" },
  { value: "repair", label: "Ремонт рефконтейнера" },
  { value: "maintenance", label: "Плановое ТО" },
  { value: "diagnostics", label: "Диагностика" },
  { value: "refrigerant", label: "Заправка хладагентом" },
  { value: "compressor", label: "Ремонт компрессора" },
  { value: "electronics", label: "Ремонт электроники" },
  { value: "emergency", label: "Аварийный выезд" },
  { value: "other", label: "Другое" },
];

async function sendEmail(data: FormData): Promise<void> {
  if (!SMTP_USER || !SMTP_PASS) {
    console.warn("Email: SMTP_USER или SMTP_PASS не заданы");
    return;
  }

  const serviceLabel =
    serviceOptions.find((s) => s.value === data.service)?.label || data.service || "Не указана";

  const html = `
    <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; color: #1e293b;">
      <div style="background: linear-gradient(135deg, #0ea5e9, #0284c7); padding: 24px; border-radius: 12px 12px 0 0; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 22px;">🔔 Новая заявка с сайта</h1>
      </div>
      <div style="background: #f8fafc; padding: 24px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; border-top: none;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 120px;">👤 Имя:</td>
            <td style="padding: 8px 0;">${sanitize(data.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">📞 Телефон:</td>
            <td style="padding: 8px 0;">
              <a href="tel:${sanitize(data.phone.replace(/\s/g, ""))}" style="color: #0ea5e9; text-decoration: none; font-weight: 600;">${sanitize(data.phone)}</a>
            </td>
          </tr>
          ${data.email ? `
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">📧 Email:</td>
            <td style="padding: 8px 0;"><a href="mailto:${sanitize(data.email)}" style="color: #0ea5e9; text-decoration: none;">${sanitize(data.email)}</a></td>
          </tr>
          ` : ""}
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">🔧 Услуга:</td>
            <td style="padding: 8px 0;">${sanitize(serviceLabel)}</td>
          </tr>
          ${data.comment ? `
          <tr>
            <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">💬 Комментарий:</td>
            <td style="padding: 8px 0; white-space: pre-line;">${sanitize(data.comment)}</td>
          </tr>
          ` : ""}
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #94a3b8;">⏰ Время:</td>
            <td style="padding: 8px 0; color: #94a3b8;">${new Date().toLocaleString("ru-RU")}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  const text = `
Новая заявка с сайта ТопХолодСервис

Имя: ${sanitize(data.name)}
Телефон: ${sanitize(data.phone)}
Email: ${data.email || "Не указан"}
Услуга: ${serviceLabel}
Комментарий: ${sanitize(data.comment || "Не указан")}
Время: ${new Date().toLocaleString("ru-RU")}
  `.trim();

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"ТопХолодСервис" <${EMAIL_FROM}>`,
      to: EMAIL_TO,
      subject: `🔔 Новая заявка — ${sanitize(data.name)} (${serviceLabel})`,
      text,
      html,
    });
    console.log("Email отправлен успешно");
  } catch (err) {
    console.error("Ошибка отправки email:", err);
  }
}

export async function POST(request: Request) {
  try {
    // 1. Check Origin header
    const origin = request.headers.get("origin") || "";
    if (origin && origin !== ALLOWED_ORIGIN && !origin.startsWith("http://localhost")) {
      return NextResponse.json(
        { ok: false, error: "Запрещённый источник" },
        { status: 403 }
      );
    }

    // 2. Get client IP for rate limiting
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    // 3. Rate limiting
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { ok: false, error: "Слишком много запросов. Попробуйте позже." },
        { status: 429 }
      );
    }

    // 4. Parse and validate body
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Неверный формат данных" },
        { status: 400 }
      );
    }

    if (!validateForm(body)) {
      return NextResponse.json(
        { ok: false, error: "Проверьте правильность заполнения формы" },
        { status: 400 }
      );
    }

    const formData: FormData = body;

    // 5. Send email async (don't block response)
    sendEmail(formData).catch(() => {});

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Не удалось обработать заявку" },
      { status: 500 }
    );
  }
}
