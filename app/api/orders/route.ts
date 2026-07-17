import { NextResponse } from "next/server";

type OrderPayload = {
  customerName?: string;
  customerPhone?: string;
  productId?: string;
  productName?: string;
  planId?: string;
  planName?: string;
  durationMonths?: number;
  durationLabel?: string;
  price?: number;
  notes?: string;
};

const requiredStringFields: Array<keyof OrderPayload> = [
  "customerName",
  "customerPhone",
  "productId",
  "productName",
  "planId",
  "planName",
];

function normalizePhone(phone: string) {
  return phone.replace(/[^\d]/g, "").replace(/^0/, "62");
}

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function buildMessage(order: Required<Omit<OrderPayload, "notes" | "durationLabel">> & { notes?: string; durationLabel?: string }) {
  return [
    "Halo Bowhze Subs, saya mau pesan:",
    "",
    `Layanan: ${order.productName}`,
    `Paket: ${order.planName}`,
    `Durasi: ${order.durationLabel || `${order.durationMonths} bulan`}`,
    `Harga: ${formatRupiah(order.price)}`,
    "",
    `Nama: ${order.customerName}`,
    `No. WhatsApp: ${order.customerPhone}`,
    order.notes ? `Catatan: ${order.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

async function saveToSupabase(order: OrderPayload) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const table = process.env.SUPABASE_ORDERS_TABLE || "orders";

  if (!supabaseUrl || !serviceKey) {
    return { saved: false, reason: "Supabase env is not configured" };
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      customer_name: order.customerName,
      customer_phone: order.customerPhone,
      product_id: order.productId,
      product_name: order.productName,
      plan_id: order.planId,
      plan_name: order.planName,
      duration_months: order.durationMonths,
      price: order.price,
      notes: order.notes || null,
      status: "new",
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Supabase insert failed: ${message}`);
  }

  return { saved: true };
}

function buildWahaChatId(phone: string) {
  return `${normalizePhone(phone)}@c.us`;
}

async function sendWahaMessage(to: string, message: string) {
  const baseUrl = process.env.WAHA_BASE_URL;
  const apiKey = process.env.WAHA_API_KEY;
  const session = process.env.WAHA_SESSION || "default";

  if (!baseUrl || !apiKey) {
    return { sent: false, reason: "WAHA env is not configured" };
  }

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/sendText`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Api-Key": apiKey,
    },
    body: JSON.stringify({
      session,
      chatId: buildWahaChatId(to),
      text: message,
      linkPreview: false,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`WAHA sendText failed: ${details}`);
  }

  return { sent: true };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderPayload;
    const missingField = requiredStringFields.find((field) => !body[field]);

    if (missingField || body.durationMonths == null || !body.price) {
      return NextResponse.json(
        { error: "Data pesanan belum lengkap." },
        { status: 400 },
      );
    }

    const order = {
      customerName: body.customerName!,
      customerPhone: normalizePhone(body.customerPhone!),
      productId: body.productId!,
      productName: body.productName!,
      planId: body.planId!,
      planName: body.planName!,
      durationMonths: Number(body.durationMonths),
      durationLabel: body.durationLabel?.trim(),
      price: Number(body.price),
      notes: body.notes?.trim(),
    };

    const message = buildMessage(order);
    const sellerPhone = normalizePhone(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890");
    const whatsappUrl = `https://wa.me/${sellerPhone}?text=${encodeURIComponent(message)}`;

    const [supabase, whatsappApi] = await Promise.all([
      saveToSupabase(order),
      sendWahaMessage(sellerPhone, message),
    ]);

    return NextResponse.json({
      ok: true,
      whatsappUrl,
      supabase,
      whatsappApi,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Pesanan gagal diproses. Coba lagi sebentar.",
      },
      { status: 500 },
    );
  }
}
