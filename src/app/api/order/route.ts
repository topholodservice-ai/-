import { NextResponse } from "next/server";

// Rate limiting
const requestCounts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = requestCounts.get(ip);

  if (!entry || now > entry.resetAt) {
    requestCounts.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }

  if (entry.count >= 3) {
    return false;
  }

  entry.count += 1;
  return true;
}

// Validate order data
function validateOrder(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;

  const obj = data as Record<string, unknown>;

  // Items must be non-empty array
  if (!Array.isArray(obj.items) || obj.items.length === 0) return false;
  if (obj.items.length > 50) return false; // prevent huge orders

  // Validate each item
  for (const item of obj.items) {
    if (!item || typeof item !== "object") return false;
    const it = item as Record<string, unknown>;

    if (typeof it.productId !== "string" || it.productId.length > 100) return false;
    if (typeof it.name !== "string" || it.name.length > 200) return false;
    if (typeof it.price !== "number" || it.price < 0 || it.price > 10000000) return false;
    if (typeof it.quantity !== "number" || !Number.isInteger(it.quantity) || it.quantity < 1 || it.quantity > 100) return false;
    if (typeof it.image !== "string" || it.image.length > 500) return false;
  }

  // Required fields
  if (typeof obj.name !== "string" || obj.name.trim().length < 2 || obj.name.length > 100) return false;
  if (typeof obj.phone !== "string" || !/^[+\d\s()-]{7,18}$/.test(obj.phone.trim())) return false;
  if (typeof obj.address !== "string" || obj.address.trim().length < 5 || obj.address.length > 500) return false;

  // Optional
  if (obj.email !== undefined && typeof obj.email !== "string") return false;
  if (obj.email !== undefined && typeof obj.email === "string" && obj.email.length > 200) return false;
  if (obj.comment !== undefined && typeof obj.comment !== "string") return false;
  if (typeof obj.comment === "string" && obj.comment.length > 2000) return false;

  // Total must be positive number
  if (typeof obj.total !== "number" || obj.total < 0 || obj.total > 100000000) return false;

  return true;
}

function sanitize(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

export async function POST(request: Request) {
  try {
    // 1. Check Origin
    const origin = request.headers.get("origin") || "";
    const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "https://xn--80aaqqg.xn--p1ai";
    if (origin && origin !== ALLOWED_ORIGIN && !origin.startsWith("http://localhost")) {
      return NextResponse.json(
        { ok: false, error: "Запрещённый источник" },
        { status: 403 }
      );
    }

    // 2. Rate limit by IP
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { ok: false, error: "Слишком много запросов. Попробуйте позже." },
        { status: 429 }
      );
    }

    // 3. Parse and validate
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Неверный формат данных" },
        { status: 400 }
      );
    }

    if (!validateOrder(body)) {
      return NextResponse.json(
        { ok: false, error: "Проверьте правильность заказа" },
        { status: 400 }
      );
    }

    const order = body as Record<string, unknown>;

    console.log("=== NEW ORDER ===");
    console.log("Имя:", sanitize((order.name as string) || ""));
    console.log("Телефон:", sanitize((order.phone as string) || ""));
    console.log("Адрес:", sanitize((order.address as string) || ""));
    console.log("Итого:", order.total, "₽");
    console.log("=================");

    // TODO: Send to Telegram/email
    // TODO: Save to database

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Не удалось оформить заказ" },
      { status: 500 }
    );
  }
}
