import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { z } from "zod";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100).regex(/^[^\u0000-\u001f\u007f]+$/, "Name contains invalid characters."),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(200).optional(),
});

const requestBuckets = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const REQUEST_LIMIT = 5;
let distributedLimiter: Ratelimit | undefined;

function getClientIp(request: NextRequest) {
  return request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function checkLocalRateLimit(ip: string, now: number) {
  const bucket = requestBuckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    requestBuckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  return bucket.count > REQUEST_LIMIT;
}

async function checkRateLimit(ip: string): Promise<"limited" | "allowed" | "unavailable"> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!redisUrl || !redisToken) {
    if (process.env.NODE_ENV === "production") return "unavailable";
    return checkLocalRateLimit(ip, Date.now()) ? "limited" : "allowed";
  }

  try {
    distributedLimiter ??= new Ratelimit({
      redis: new Redis({ url: redisUrl, token: redisToken }),
      limiter: Ratelimit.slidingWindow(5, "15 m"),
      prefix: "portfolio:contact",
    });
    const result = await distributedLimiter.limit(ip);
    return result.success ? "allowed" : "limited";
  } catch {
    return "unavailable";
  }
}

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { code: "invalid_json", error: "Invalid request." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return NextResponse.json(
      { code: "validation_error", error: "Please check the form fields.", fieldErrors },
      { status: 422 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json(
      { code: "spam_rejected", error: "Your message could not be processed." },
      { status: 400 },
    );
  }

  const rateLimit = await checkRateLimit(getClientIp(request));
  if (rateLimit === "limited") {
    return NextResponse.json(
      { code: "rate_limited", error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }
  if (rateLimit === "unavailable") {
    return NextResponse.json(
      { code: "config_missing", error: "Shared rate limiting is not configured." },
      { status: 503 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "Vishwast259@gmail.com";

  if (!resendApiKey || !fromEmail) {
    return NextResponse.json(
      { code: "config_missing", error: "Email delivery is not configured." },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New portfolio enquiry from ${parsed.data.name}`,
      replyTo: parsed.data.email,
      text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\nMessage:\n${parsed.data.message}`,
      html: `
        <h2>New portfolio enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(parsed.data.message).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      return NextResponse.json(
        { code: "provider_rejected", error: "The email provider rejected the request." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { code: "provider_error", error: "Could not contact the email provider." },
      { status: 502 },
    );
  }
}
