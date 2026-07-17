"use client";

import { FormEvent, useMemo, useState } from "react";

type Plan = {
  id: string;
  name: string;
  durationMonths: number;
  durationLabel: string;
  price: number;
  note: string;
};

type Product = {
  id: string;
  name: string;
  label: string;
  description: string;
  badge: string;
  plans: Plan[];
};

const products: Product[] = [
  {
    id: "netflix",
    name: "Netflix Premium",
    label: "Streaming",
    description: "Akun premium siap nonton untuk film, serial, dan keluarga.",
    badge: "4K",
    plans: [
      {
        id: "netflix-1",
        name: "Shared 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 38000,
        note: "Profil pribadi",
      },
      {
        id: "netflix-3",
        name: "Shared 3 Bulan",
        durationMonths: 3,
        durationLabel: "3 bln",
        price: 105000,
        note: "Lebih hemat",
      },
      {
        id: "netflix-private",
        name: "Private 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 145000,
        note: "Akun khusus",
      },
    ],
  },
  {
    id: "youtube",
    name: "YouTube Premium",
    label: "Video",
    description: "Nonton tanpa iklan, background play, plus YouTube Music.",
    badge: "Ads-free",
    plans: [
      {
        id: "yt-1",
        name: "Individual 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 18000,
        note: "Invite family",
      },
      {
        id: "yt-3",
        name: "Individual 3 Bulan",
        durationMonths: 3,
        durationLabel: "3 bln",
        price: 50000,
        note: "Paling populer",
      },
      {
        id: "yt-family",
        name: "Family Slot 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 25000,
        note: "Slot keluarga",
      },
    ],
  },
  {
    id: "spotify",
    name: "Spotify Premium",
    label: "Music",
    description: "Musik bebas iklan dengan mode offline dan skip unlimited.",
    badge: "Offline",
    plans: [
      {
        id: "spotify-1",
        name: "Premium 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 16000,
        note: "Invite cepat",
      },
      {
        id: "spotify-3",
        name: "Premium 3 Bulan",
        durationMonths: 3,
        durationLabel: "3 bln",
        price: 45000,
        note: "Harga hemat",
      },
    ],
  },
  {
    id: "meitu",
    name: "Meitu",
    label: "Photo",
    description:
      "Edit foto premium dengan fitur beauty, filter, dan AI retouch.",
    badge: "Pro",
    plans: [
      {
        id: "meitu-7",
        name: "Sharing 7 Hari",
        durationMonths: 0,
        durationLabel: "7 hari",
        price: 10000,
        note: "Slot sharing",
      },
      {
        id: "meitu-14",
        name: "Sharing 14 Hari",
        durationMonths: 0,
        durationLabel: "14 hari",
        price: 13000,
        note: "Lebih hemat",
      },
    ],
  },
  {
    id: "canva",
    name: "Canva Pro",
    label: "Design",
    description:
      "Akses template premium, brand kit, background remover, dan AI tools.",
    badge: "Pro",
    plans: [
      {
        id: "canva-1d",
        name: "1 Hari",
        durationMonths: 0,
        durationLabel: "1 hari",
        price: 2000,
        note: "Coba dulu",
      },
      {
        id: "canva-2d",
        name: "2 Hari",
        durationMonths: 0,
        durationLabel: "2 hari",
        price: 4000,
        note: "Singkat",
      },
      {
        id: "canva-5d",
        name: "5 Hari",
        durationMonths: 0,
        durationLabel: "5 hari",
        price: 6000,
        note: "Project pendek",
      },
      {
        id: "canva-1",
        name: "1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 5000,
        note: "Team invite",
      },
      {
        id: "canva-3",
        name: "3 Bulan",
        durationMonths: 3,
        durationLabel: "3 bln",
        price: 8000,
        note: "Lebih hemat",
      },
      {
        id: "canva-12",
        name: "1 Tahun",
        durationMonths: 12,
        durationLabel: "1 tahun",
        price: 15000,
        note: "Best value",
      },
      {
        id: "canva-lifetime",
        name: "1 Tahun Lifetime",
        durationMonths: 12,
        durationLabel: "lifetime",
        price: 19000,
        note: "Akses permanen",
      },
    ],
  },
  {
    id: "disney",
    name: "Disney+ Hotstar",
    label: "Family",
    description: "Film Disney, Marvel, Pixar, Star Wars, dan konten lokal.",
    badge: "HD",
    plans: [
      {
        id: "disney-1",
        name: "Sharing 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 25000,
        note: "Slot sharing",
      },
    ],
  },
  {
    id: "hbo",
    name: "HBO Max",
    label: "Streaming",
    description: "Serial HBO, Warner Bros, dan film blockbuster premium.",
    badge: "4K",
    plans: [
      {
        id: "hbo-sharing",
        name: "Sharing 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 14000,
        note: "Slot sharing",
      },
      {
        id: "hbo-private",
        name: "Private 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 52000,
        note: "Akun pribadi",
      },
    ],
  },
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    label: "AI",
    description:
      "Paket bantuan aktivasi premium untuk kebutuhan produktivitas AI.",
    badge: "Plus",
    plans: [
      {
        id: "chatgpt-1",
        name: "Plus 1 Bulan",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 285000,
        note: "Private account",
      },
      {
        id: "chatgpt-help",
        name: "Bantuan Aktivasi",
        durationMonths: 1,
        durationLabel: "1 bln",
        price: 25000,
        note: "Konsultasi",
      },
    ],
  },
];

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function getProductIcon(productId: string): string {
  const iconMap: Record<string, string> = {
    netflix: "/icons/netflix.svg",
    youtube: "/icons/youtube.svg",
    spotify: "/icons/spotify.svg",
    meitu: "/icons/meituan.svg",
    canva: "/icons/canva.svg",
    disney: "/icons/disney-plus.svg",
    hbo: "/icons/hbo-max.svg",
    chatgpt: "/icons/openai-chatgpt.svg",
  };
  return iconMap[productId] || "/logo.png";
}

export default function Home() {
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);
  const selectedProduct =
    products.find((product) => product.id === selectedProductId) || products[0];
  const [selectedPlanId, setSelectedPlanId] = useState(
    selectedProduct.plans[0].id,
  );
  const selectedPlan = useMemo(() => {
    return (
      selectedProduct.plans.find((plan) => plan.id === selectedPlanId) ||
      selectedProduct.plans[0]
    );
  }, [selectedPlanId, selectedProduct]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  function chooseProduct(product: Product) {
    setSelectedProductId(product.id);
    setSelectedPlanId(product.plans[0].id);
  }

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName,
        customerPhone,
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        durationMonths: selectedPlan.durationMonths,
        durationLabel: selectedPlan.durationLabel,
        price: selectedPlan.price,
        notes,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setStatus("error");
      setError(result.error || "Pesanan belum bisa diproses.");
      return;
    }

    window.location.href = result.whatsappUrl;
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Bowhze Subs">
          <img src="/logo.png" alt="Logo Bowhze Subs" className="brand-logo" />
          <span>Bowhze Subs</span>
        </a>
        <nav className="nav-links" aria-label="Navigasi utama">
          <a href="#layanan">Layanan</a>
          <a href="#pesan">Pesan</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="header-cta" href="#pesan">
          Order
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Premium apps, ready in minutes</p>
          <h1>Langganan digital premium tanpa ribet.</h1>
          <p>
            Pilih Netflix Premium, YouTube Premium, Spotify, Disney+, Canva Pro,
            Meitu, HBO Max, dan layanan digital lain. Harga langsung tampil,
            checkout lanjut via WhatsApp.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#pesan">
              Pilih Paket
            </a>
            <a className="underline-link" href="#layanan">
              Lihat layanan
            </a>
          </div>
        </div>
        <div className="hero-panel" aria-label="Ringkasan layanan">
          <div className="panel-topline">
            <span>Live Price</span>
            <span>{formatRupiah(selectedPlan.price)}</span>
          </div>
          <div className="panel-service">
            <div className="panel-service-header">
              <img
                src={getProductIcon(selectedProduct.id)}
                alt=""
                className="panel-product-icon"
              />
              <span>{selectedProduct.badge}</span>
            </div>
            <h2>{selectedProduct.name}</h2>
            <p>{selectedPlan.name}</p>
          </div>
          <div className="mini-grid">
            <div>
              <span>Durasi</span>
              <strong>{selectedPlan.durationLabel}</strong>
            </div>
            <div>
              <span>Flow</span>
              <strong>WA</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="layanan">
        <div className="section-heading">
          <p className="eyebrow">Pilih layanan</p>
          <h2>Katalog premium yang paling sering dipesan.</h2>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <button
              className={`product-card ${product.id === selectedProduct.id ? "is-selected" : ""}`}
              key={product.id}
              onClick={() => chooseProduct(product)}
              type="button"
            >
              <div className="product-card-top">
                <img
                  src={getProductIcon(product.id)}
                  alt=""
                  className="product-icon"
                />
                <span className="product-badge">{product.badge}</span>
              </div>
              <span className="product-label">{product.label}</span>
              <strong>{product.name}</strong>
              <span>{product.description}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="order-section" id="pesan">
        <div className="order-copy">
          <p className="eyebrow">Checkout WhatsApp</p>
          <h2>Pilih paket, isi kontak, lanjut chat.</h2>
          <p>
            Data order akan dikirim ke server. Jika Supabase sudah
            dikonfigurasi, pesanan otomatis masuk ke tabel orders sebelum
            WhatsApp terbuka.
          </p>
          <div className="price-display">
            <span>Total</span>
            <strong>{formatRupiah(selectedPlan.price)}</strong>
            <small>
              {selectedProduct.name} · {selectedPlan.name}
            </small>
          </div>
        </div>

        <form className="order-form" onSubmit={submitOrder}>
          <div className="field-group">
            <label htmlFor="product">Layanan</label>
            <select
              id="product"
              value={selectedProduct.id}
              onChange={(event) => {
                const product = products.find(
                  (item) => item.id === event.target.value,
                );
                if (product) chooseProduct(product);
              }}
            >
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          <div className="plan-list" aria-label="Paket tersedia">
            {selectedProduct.plans.map((plan) => (
              <label className="plan-option" key={plan.id}>
                <input
                  checked={selectedPlan.id === plan.id}
                  name="plan"
                  onChange={() => setSelectedPlanId(plan.id)}
                  type="radio"
                />
                <span>
                  <strong>{plan.name}</strong>
                  <small>{plan.note}</small>
                </span>
                <b>{formatRupiah(plan.price)}</b>
              </label>
            ))}
          </div>

          <div className="form-grid">
            <div className="field-group">
              <label htmlFor="name">Nama</label>
              <input
                id="name"
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Nama kamu"
                required
                type="text"
                value={customerName}
              />
            </div>
            <div className="field-group">
              <label htmlFor="phone">No. WhatsApp</label>
              <input
                id="phone"
                onChange={(event) => setCustomerPhone(event.target.value)}
                placeholder="08xxxxxxxxxx"
                required
                type="tel"
                value={customerPhone}
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="notes">Catatan</label>
            <textarea
              id="notes"
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Contoh: mau aktif malam ini"
              rows={4}
              value={notes}
            />
          </div>

          {error ? <p className="form-error">{error}</p> : null}

          <button
            className="primary-button form-submit"
            disabled={status === "loading"}
            type="submit"
          >
            {status === "loading" ? "Memproses..." : "Lanjut via WhatsApp"}
          </button>
        </form>
      </section>

      <section className="faq-section" id="faq">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2>Ringkas, jelas, dan siap chat.</h2>
        </div>
        <div className="faq-list">
          <article>
            <h3>Apakah harga bisa berubah?</h3>
            <p>
              Harga di halaman ini jadi acuan awal. Admin akan konfirmasi stok
              dan metode pembayaran di WhatsApp.
            </p>
          </article>
          <article>
            <h3>Apakah perlu login akun pribadi?</h3>
            <p>
              Tergantung layanan dan paket. Detail aktivasi akan dijelaskan
              admin setelah order masuk.
            </p>
          </article>
          <article>
            <h3>Bisa tambah layanan lain?</h3>
            <p>
              Bisa. Tambahkan di catatan atau langsung tulis kebutuhanmu saat
              WhatsApp terbuka.
            </p>
          </article>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <img src="/logo.png" alt="Logo Bowhze Subs" className="footer-logo" />
          <strong>Bowhze Subs</strong>
        </div>
        <span>Premium apps order desk.</span>
        <a href="#pesan">Pesan sekarang</a>
      </footer>
    </main>
  );
}
