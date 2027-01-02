/* ============================================================
   Alfatih Organizer — Data Layer (dipakai website publik + admin)
   ------------------------------------------------------------
   SUPABASE AKTIF — project "Alfatih Organizers" region Singapore (ref nehwqcugwbsnjmfaxlgr).
   1. Buat project BARU di supabase.com (jangan pakai project lain).
   2. Jalankan supabase/schema.sql di SQL Editor.
   3. Isi dua baris di bawah ini dari Settings > API:
      - SUPABASE_URL      = Project URL
      - SUPABASE_ANON_KEY = anon public key (AMAN ditampilkan publik,
                            karena akses dibatasi Row Level Security)
      JANGAN PERNAH mengisi service_role key di file ini.
   Selama dua baris ini kosong, website berjalan dalam
   MODE PRATINJAU: data tersimpan di localStorage browser ini saja,
   tidak terhubung ke server mana pun.
   ============================================================ */
const SUPABASE_URL = "https://nehwqcugwbsnjmfaxlgr.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_HTFFDSYlbtMcjf6XIwVZsg_qVux9Et8";

(function () {
  "use strict";

  var CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
  var MODE = CONFIGURED ? "supabase" : "preview";
  var LS_KEY = "alfatih_preview_v1";
  var LS_DEMO_KEY = "alfatih_demo_v1";
  var SESSION_KEY = "alfatih_admin_session";
  var DEMO_SESSION_KEY = "alfatih_demo_session";
  var PROMO_LOCAL_KEY = "alfatih_promo_codes_local";
  var PROMO_BANNER_KEY = "alfatih_promo_banner_local";
  /* URL aman: hanya http/https atau path relatif assets/. Selain itu kosong. */
  function safeUrl(u) {
    var v = String(u || "").trim();
    if (!v) return "";
    if (/^https?:\/\//i.test(v)) return v;
    if (/^assets\/[a-zA-Z0-9._\/-]+$/.test(v)) return v;
    return "";
  }
  function clip(v, n) { return String(v == null ? "" : v).slice(0, n); }
  /* Akun demo KHUSUS mode pratinjau lokal untuk melihat dashboard.
     Ini bukan kredensial asli dan tidak berlaku setelah Supabase aktif. */
  var DEMO_EMAIL = "demo@alfatih.id";
  var DEMO_PASSWORD = "demo123";

  function isAdminPage() {
    return /(^|\/)admin\.html$/.test(window.location.pathname || "");
  }
  function isDemoSession() {
    if (CONFIGURED) return false;
    try { return localStorage.getItem(DEMO_SESSION_KEY) === "1"; }
    catch (e) { return false; }
  }
  function currentKey() {
    /* Data contoh demo hanya dipakai di halaman admin. Website publik
       tetap membaca data pratinjau biasa, jadi contoh tidak tampil
       seolah-olah data asli Alfatih. */
    return (isAdminPage() && isDemoSession()) ? LS_DEMO_KEY : LS_KEY;
  }

  /* ---------- Data awal mode pratinjau (jujur, tanpa karangan) ----------
     Nama paket mengikuti kategori di brief (Hemat/Reguler/Premium),
     harga dikosongkan sampai Alfatih memberi harga resmi.
     Portofolio & testimoni kosong: menunggu foto dan izin klien asli. */
  function seedData() {
    return {
      packages: [
        { id: "seed-friendly", name: "Friendly Package", price: 49000000, price_note: "Mulai dari (500 pax, Gedung 1)",
          description: "Affordable & Practical. Harga Price List 2027, berbeda tiap venue dan pax.",
          facilities: ["Dekorasi pelaminan 8 m", "6 Team Wedding Organizer", "Catering, MUA, dokumentasi, MC"], image_url: "assets/paket-friendly.jpg", is_active: true, sort_order: 1 },
        { id: "seed-regular", name: "Regular Package", price: 57000000, price_note: "Mulai dari (500 pax, Gedung 1)",
          description: "Complete & Comfortable. Harga Price List 2027, berbeda tiap venue dan pax.",
          facilities: ["Dekorasi pelaminan 8 m + lighting", "8 Team Wedding Organizer", "Catering, MUA, dokumentasi, MC"], image_url: "assets/paket-regular.jpg", is_active: true, sort_order: 2 },
        { id: "seed-eksklusif", name: "Eksklusif Package", price: 75000000, price_note: "Mulai dari (500 pax)",
          description: "Luxurious & Exclusive. Harga Price List 2027, berbeda tiap venue dan pax.",
          facilities: ["Dekorasi pelaminan 8 m + pergola akad eksklusif", "8 Team Wedding Organizer + tim konten", "Catering, MUA, dokumentasi, 2 MC, band"], image_url: "assets/paket-eksklusif.jpg", is_active: true, sort_order: 3 }
      ],
      portfolio: [],
      testimonials: [],
      settings: {
        id: 1, whatsapp: "", instagram: "https://www.instagram.com/alfatih_organizer", tiktok: "https://www.tiktok.com/@alfatihwo", facebook: "https://www.facebook.com/Alfatihwo", threads: "https://www.threads.com/@alfatih_organizer",
        maps_url: "", address: "", consultation_hours: ""
      },
      leads: []
    };
  }

  /* Data contoh untuk akun demo. Semua diberi tanda "Contoh" supaya
     tidak dikira paket, harga, portofolio, testimoni, atau calon
     klien asli Alfatih. */
  function demoData(existingLeads) {
    var thumbs = window.AlfatihDemoThumbs || {};
    function thumb(n) { return thumbs["galeri" + n] || ("assets/galeri-" + n + ".jpg"); }
    return {
      demo_seed_version: 1,
      packages: [
        { id: "demo-paket-hemat", name: "Contoh Paket Hemat", price: 15000000,
          price_note: "Contoh harga — mulai dari",
          description: "Data contoh untuk melihat dashboard. Bukan paket dan harga resmi Alfatih Organizer.",
          facilities: ["Contoh fasilitas: tim WO hari-H", "Contoh fasilitas: dekorasi akad", "Contoh fasilitas: MC acara"],
          image_url: thumb(1), is_active: true, sort_order: 1 },
        { id: "demo-paket-reguler", name: "Contoh Paket Reguler", price: 25000000,
          price_note: "Contoh harga — mulai dari",
          description: "Data contoh untuk melihat dashboard. Bukan paket dan harga resmi Alfatih Organizer.",
          facilities: ["Contoh fasilitas: WO dan dekorasi", "Contoh fasilitas: make up pengantin", "Contoh fasilitas: foto dan video"],
          image_url: thumb(2), is_active: true, sort_order: 2 },
        { id: "demo-paket-premium", name: "Contoh Paket Premium", price: 40000000,
          price_note: "Contoh harga — mulai dari",
          description: "Data contoh untuk melihat dashboard. Bukan paket dan harga resmi Alfatih Organizer.",
          facilities: ["Contoh fasilitas: paket lengkap", "Contoh fasilitas: dekorasi premium", "Contoh fasilitas: hiburan acara"],
          image_url: thumb(3), is_active: true, sort_order: 3 }
      ],
      portfolio: [
        { id: "demo-port-1", title: "Contoh — Dekorasi meja resepsi", category: "Dekorasi",
          media_type: "photo", url: thumb(1), is_active: true, sort_order: 1 },
        { id: "demo-port-2", title: "Contoh — Suasana resepsi", category: "Resepsi",
          media_type: "photo", url: thumb(2), is_active: true, sort_order: 2 },
        { id: "demo-port-3", title: "Contoh — Momen pasangan", category: "Akad",
          media_type: "photo", url: thumb(3), is_active: true, sort_order: 3 },
        { id: "demo-port-4", title: "Contoh — Buket pengantin", category: "Intimate",
          media_type: "photo", url: thumb(4), is_active: true, sort_order: 4 }
      ],
      testimonials: [
        { id: "demo-testi-1", name: "Contoh — Rina & Dimas", event_label: "Contoh testimoni",
          quote: "Contoh isi testimoni untuk melihat tampilan dashboard. Ini bukan ulasan klien asli.",
          rating: 5, is_active: true, sort_order: 1 },
        { id: "demo-testi-2", name: "Contoh — Sari & Bima", event_label: "Contoh testimoni",
          quote: "Contoh kedua: nanti diganti testimoni asli yang sudah mendapat izin klien.",
          rating: 5, is_active: true, sort_order: 2 }
      ],
      settings: {
        id: 1, whatsapp: "083113117123", instagram: "https://www.instagram.com/alfatih_organizer",
        tiktok: "https://www.tiktok.com/@alfatihwo", facebook: "https://www.facebook.com/Alfatihwo", threads: "https://www.threads.com/@alfatih_organizer",
        maps_url: "", address: "Labuapi, Lombok Barat — melayani area Lombok",
        consultation_hours: "Contoh: Senin–Sabtu, 09.00–20.00 WITA"
      },
      leads: [
        { id: "demo-lead-1", created_at: "2026-12-23T04:30:00.000Z",
          name: "Contoh — Calon Pengantin A", whatsapp: "081200000001",
          event_date: "2027-06-12", location: "Contoh lokasi: Mataram",
          event_type: "Resepsi", guest_count: 500,
          services: ["Wedding Organizer", "Dekorasi"], budget: "Contoh anggaran: Rp25–35 juta",
          notes: "Data contoh permintaan custom, bukan calon klien asli.",
          package_name: "Contoh Paket Reguler", status: "baru" },
        { id: "demo-lead-2", created_at: "2026-12-22T03:15:00.000Z",
          name: "Contoh — Calon Pengantin B", whatsapp: "081200000002",
          event_date: "2027-08-21", location: "Contoh lokasi: Lombok Barat",
          event_type: "Akad dan resepsi", guest_count: 300,
          services: ["Dekorasi", "Make up"], budget: "Contoh anggaran: Rp15–25 juta",
          notes: "Data contoh untuk melihat status tindak lanjut.",
          package_name: "", status: "dihubungi" }
      ].concat(existingLeads || [])
    };
  }

  function readLocalKey(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return (parsed && parsed.packages && parsed.settings) ? parsed : null;
    } catch (e) { return null; }
  }

  function loadLocal() {
    var key = currentKey();
    var parsed = readLocalKey(key);
    if (parsed) return parsed;
    var seed;
    if (key === LS_DEMO_KEY) {
      var normal = readLocalKey(LS_KEY);
      seed = demoData(normal && Array.isArray(normal.leads) ? normal.leads : []);
    } else {
      seed = seedData();
    }
    saveLocal(seed, key);
    return seed;
  }

  function saveLocal(data, key) {
    try { localStorage.setItem(key || currentKey(), JSON.stringify(data)); }
    catch (e) { throw new Error("Penyimpanan penuh. Foto yang diunggah terlalu besar — gunakan foto yang lebih kecil."); }
  }

  function uid() {
    return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  }

  /* ---------- Sesi admin (Supabase Auth) ---------- */
  function getSession() {
    if (isDemoSession()) return { demo: true, preview: true, email: DEMO_EMAIL };
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.access_token) return null;
      if (s.expires_at && Date.now() / 1000 > s.expires_at) return null;
      return s;
    } catch (e) { return null; }
  }

  function saveSession(s) {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  }

  /* ---------- Helper REST Supabase ---------- */
  function restHeaders(useAuth) {
    var session = useAuth ? getSession() : null;
    return {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": "Bearer " + (session ? session.access_token : SUPABASE_ANON_KEY),
      "Content-Type": "application/json"
    };
  }

  function rest(path, options) {
    options = options || {};
    var headers = restHeaders(options.auth);
    if (options.prefer) headers["Prefer"] = options.prefer;
    return fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/" + path, {
      method: options.method || "GET",
      headers: headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    }).then(function (res) {
      return res.text().then(function (text) {
        var data = null;
        try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
        if (!res.ok) {
          var msg = (data && (data.message || data.hint || data.code)) || ("HTTP " + res.status);
          throw new Error("Data gagal diproses: " + msg);
        }
        return data;
      });
    });
  }

  /* ---------- Normalisasi bentuk data ----------
     facilities & services disimpan sebagai array di kedua mode.
     Di database keduanya kolom jsonb. */
  function asArray(v) {
    if (Array.isArray(v)) return v;
    if (typeof v === "string" && v.trim()) {
      try { var p = JSON.parse(v); if (Array.isArray(p)) return p; } catch (e) { /* bukan JSON */ }
      return v.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    }
    return [];
  }

  function normPackage(p) {
    p = p || {};
    return {
      id: p.id, name: clip(p.name, 200), price: (p.price === "" || p.price == null) ? null : Number(p.price),
      price_note: (p.price_note || "").replace(/Price List 2026/g, "Price List 2027"), description: (p.description || "").replace(/Price List 2026/g, "Price List 2027"),
      facilities: asArray(p.facilities).map(function (x) { return clip(x, 300); }), image_url: safeUrl(p.image_url),
      gallery_urls: asArray(p.gallery_urls).map(safeUrl).filter(Boolean).slice(0, 6),
      slug: p.slug || "", category: p.category || "", venue_name: p.venue_name || "",
      tier: p.tier || "", prices: (p.prices && typeof p.prices === "object") ? p.prices : {},
      freebies: asArray(p.freebies),
      is_active: p.is_active !== false, is_featured: p.is_featured === true,
      sort_order: Number(p.sort_order) || 0
    };
  }
  /* Tanda Paket Unggulan cadangan di HP/komputer ini, dipakai selama
     kolom is_featured belum ada di penyimpanan (lihat
     supabase/paket-unggulan.sql). Begitu kolomnya ada, data resmi
     yang dipakai dan cadangan ini diabaikan. */
  var FEATURED_LOCAL_KEY = "alfatih_featured_local";
  function localFeatured() {
    try { var v = JSON.parse(localStorage.getItem(FEATURED_LOCAL_KEY) || "{}"); return (v && typeof v === "object") ? v : {}; }
    catch (e) { return {}; }
  }
  function saveLocalFeatured(map) {
    try { localStorage.setItem(FEATURED_LOCAL_KEY, JSON.stringify(map)); } catch (e) {}
  }
  function mergeFeatured(rows) {
    var map = localFeatured();
    (rows || []).forEach(function (p) {
      if (p.is_featured === undefined || p.is_featured === null) {
        p.is_featured = Boolean(map[p.slug || p.id]);
      }
    });
    return rows;
  }
  function normPortfolio(p) {
    p = p || {};
    return {
      id: p.id, title: p.title || "", category: p.category || "Dekorasi",
      media_type: p.media_type === "video" ? "video" : "photo", url: safeUrl(p.url),
      is_active: p.is_active !== false, sort_order: Number(p.sort_order) || 0
    };
  }
  function normTestimonial(t) {
    t = t || {};
    return {
      id: t.id, name: t.name || "", event_label: t.event_label || "",
      quote: t.quote || "", rating: t.rating == null ? null : Number(t.rating),
      photo_url: safeUrl(t.photo_url) || (typeof t.photo_url === "string" && t.photo_url.indexOf("assets/") === 0 ? t.photo_url : ""),
      video_url: safeUrl(t.video_url) || (typeof t.video_url === "string" && t.video_url.indexOf("assets/") === 0 ? t.video_url : ""),
      is_active: t.is_active !== false, sort_order: Number(t.sort_order) || 0
    };
  }

  /* shop35: paket WO + testimoni video bawaan website. Dulu hanya ada
     di landing page, tidak kelihatan di dashboard. Sekarang dashboard
     menampilkannya sebagai baris "Bawaan website" yang bisa diedit;
     sekali diedit/disimpan, barisnya masuk database (slug/video sama)
     dan landing mengikuti database. Seed permanen: supabase/shop35-*.sql */
  /* shop49: 3 foto tiap paket (utama + galeri) persis landing page.
     Dashboard menampilkannya walau kolom gallery_urls belum ada;
     sesudah SQL shop49 dijalankan, editan owner tersimpan di
     packages.gallery_urls dan landing mengikuti database. */
  var BUILTIN_PACKAGE_GALLERY = {"paket-0-0":["assets/paket-pdf-ballroom1-friendly.jpg","assets/paket-pdf-ballroom1-friendly-2.jpg","assets/paket-pdf-ballroom1-friendly-3.jpg"],"paket-0-1":["assets/paket-pdf-ballroom1-regular.jpg","assets/paket-pdf-ballroom1-regular-2.jpg","assets/paket-pdf-ballroom1-regular-3.jpg"],"paket-0-2":["assets/paket-pdf-ballroom1-eksklusif.jpg","assets/paket-pdf-ballroom1-eksklusif-2.jpg","assets/paket-pdf-ballroom1-eksklusif-3.jpg"],"paket-1-0":["assets/paket-pdf-ballroom2-friendly.jpg","assets/paket-pdf-ballroom2-friendly-2.jpg","assets/paket-pdf-ballroom2-friendly-3.jpg"],"paket-1-1":["assets/paket-pdf-ballroom2-regular.jpg","assets/paket-pdf-ballroom2-regular-2.jpg","assets/paket-pdf-ballroom2-regular-5.jpg"],"paket-1-2":["assets/paket-pdf-ballroom2-eksklusif.jpg","assets/paket-pdf-ballroom2-eksklusif-2.jpg","assets/paket-pdf-ballroom2-eksklusif-3.jpg"],"paket-2-0":["assets/paket-pdf-madani-friendly.jpg","assets/paket-pdf-madani-friendly-2.jpg","assets/paket-pdf-madani-friendly-3.jpg"],"paket-2-1":["assets/paket-pdf-madani-regular.jpg","assets/paket-pdf-madani-regular-2.jpg","assets/paket-pdf-madani-regular-3.jpg"],"paket-2-2":["assets/paket-pdf-madani-eksklusif.jpg","assets/paket-pdf-madani-eksklusif-2.jpg","assets/paket-pdf-madani-eksklusif-4.jpg"],"paket-3-0":["assets/paket-pdf-gedung1-friendly.jpg","assets/paket-pdf-gedung1-friendly-2.jpg","assets/paket-pdf-gedung1-friendly-3.jpg"],"paket-3-1":["assets/paket-pdf-gedung1-regular.jpg","assets/paket-pdf-gedung1-regular-2.jpg","assets/paket-pdf-gedung1-regular-3.jpg"],"paket-3-2":["assets/paket-pdf-gedung1-eksklusif.jpg","assets/paket-pdf-gedung1-eksklusif-2.jpg","assets/paket-pdf-gedung1-eksklusif-5.jpg"],"paket-4-0":["assets/paket-pdf-gedung2-friendly.jpg","assets/paket-pdf-gedung2-friendly-2.jpg","assets/paket-pdf-gedung2-friendly-3.jpg"],"paket-4-1":["assets/paket-pdf-gedung2-regular.jpg","assets/paket-pdf-gedung2-regular-2.jpg","assets/paket-pdf-gedung2-regular-3.jpg"],"paket-4-2":["assets/paket-pdf-gedung2-eksklusif.jpg","assets/paket-pdf-gedung2-eksklusif-2.jpg","assets/paket-pdf-gedung2-eksklusif-4.jpg"],"engagement-deisy":["assets/paket-pdf-engagement-deisy.jpg","assets/paket-pdf-engagement-deisy-2.jpg","assets/paket-pdf-engagement-deisy-3.jpg"],"engagement-tulip":["assets/paket-pdf-engagement-tulip.jpg","assets/paket-pdf-engagement-tulip-2.jpg","assets/paket-pdf-engagement-tulip-3.jpg"],"engagement-jasmine":["assets/paket-pdf-engagement-jasmine.jpg","assets/paket-pdf-engagement-jasmine-2.jpg","assets/paket-pdf-engagement-jasmine-3.jpg"],"engagement-rose":["assets/paket-pdf-engagement-rose.jpg","assets/paket-pdf-engagement-rose-2.jpg","assets/paket-pdf-engagement-rose-3.jpg"],"engagement-edelweis":["assets/paket-pdf-engagement-edelweis.jpg","assets/paket-pdf-engagement-edelweis-2.jpg","assets/paket-pdf-engagement-edelweis-3.jpg","assets/paket-pdf-engagement-edelweis-4.jpg"],"rumahan-15":["assets/paket-pdf-rumahan-15.jpg","assets/paket-pdf-rumahan-15-2.jpg","assets/paket-pdf-rumahan-15-3.jpg"],"rumahan-19":["assets/paket-pdf-rumahan-19.jpg","assets/paket-pdf-rumahan-19-2.jpg","assets/paket-pdf-rumahan-19-3.jpg"],"rumahan-hemat":["assets/paket-pdf-rumahan-hemat.jpg","assets/paket-pdf-rumahan-hemat-2.jpg","assets/paket-pdf-rumahan-hemat-3.jpg"],"rumahan-standard":["assets/paket-pdf-rumahan-standard.jpg","assets/paket-pdf-rumahan-standard-2.jpg","assets/paket-pdf-rumahan-standard-3.jpg"],"rumahan-standard-catering":["assets/paket-pdf-rumahan-standard-catering.jpg","assets/paket-pdf-rumahan-standard-catering-2.jpg","assets/paket-pdf-rumahan-standard-catering-3.jpg"],"rumahan-medium-catering":["assets/paket-pdf-rumahan-medium-catering.jpg","assets/paket-pdf-rumahan-medium-catering-2.jpg","assets/paket-pdf-rumahan-medium-catering-3.jpg"],"wo-ontheday-silver":["assets/paket-pdf-wo-ontheday-silver.jpg","assets/paket-pdf-wo-ontheday-silver-2.jpg","assets/paket-pdf-wo-ontheday-silver-3.jpg"],"wo-ontheday-gold":["assets/paket-pdf-wo-ontheday-gold.jpg","assets/paket-pdf-wo-ontheday-gold-2.jpg","assets/paket-pdf-wo-ontheday-gold-3.jpg"],"wo-ontheday-platinum":["assets/paket-pdf-wo-ontheday-platinum.jpg","assets/paket-pdf-wo-ontheday-platinum-2.jpg","assets/paket-pdf-wo-ontheday-platinum-3.jpg"],"wo-silver":["assets/paket-pdf-wo-silver.jpg","assets/paket-pdf-wo-silver-2.jpg","assets/paket-pdf-wo-silver-3.jpg"],"wo-gold":["assets/paket-pdf-wo-gold.jpg","assets/paket-pdf-wo-gold-2.jpg","assets/paket-pdf-wo-gold-3.jpg"],"wo-platinum":["assets/paket-pdf-wo-platinum.jpg","assets/paket-pdf-wo-platinum-2.jpg","assets/paket-pdf-wo-platinum-3.jpg"]};
  var BUILTIN_WO = [
    { id:"seed-wo-ontheday-silver", slug:"wo-ontheday-silver", name:"Paket Silver On The Day", category:"WO Only", venue_name:"Wedding Organizer On The Day", tier:"Silver", price:2000000, price_note:"Harga paket", description:"Pendampingan acara H-1 & Hari H. Paket On The Day fokus pada pendampingan dan pengaturan acara di hari pelaksanaan (bukan handling/koordinasi vendor). Layanan berlaku mulai H-1 (gladi) hingga Hari H.", facilities:["Tim WO 5 orang, maks. 500-600 tamu","Pendampingan acara H-1 & Hari H","Gladi acara (H-1)","Pengaturan rangkaian acara di Hari H","Briefing tim WO, keluarga, dan MC","Koordinasi alur tamu & area acara"], freebies:[], image_url:"assets/paket-pdf-wo-ontheday-silver.jpg", is_active:true, sort_order:30, bawaan:true },
    { id:"seed-wo-ontheday-gold", slug:"wo-ontheday-gold", name:"Paket Gold On The Day", category:"WO Only", venue_name:"Wedding Organizer On The Day", tier:"Gold", price:2700000, price_note:"Harga paket", description:"Pendampingan acara H-1 & Hari H. Paket On The Day fokus pada pendampingan dan pengaturan acara di hari pelaksanaan (bukan handling/koordinasi vendor). Layanan berlaku mulai H-1 (gladi) hingga Hari H.", facilities:["Tim WO 6-7 orang, maks. 700-800 tamu, most popular","Pendampingan acara H-1 & Hari H","Gladi acara (H-1)","Pengaturan rangkaian acara di Hari H","Briefing tim WO, keluarga, dan MC","Pengelolaan alur tamu & area acara","Penanganan situasi & koordinasi teknis selama acara berjalan"], freebies:[], image_url:"assets/paket-pdf-wo-ontheday-gold.jpg", is_active:true, sort_order:31, bawaan:true },
    { id:"seed-wo-ontheday-platinum", slug:"wo-ontheday-platinum", name:"Paket Platinum On The Day", category:"WO Only", venue_name:"Wedding Organizer On The Day", tier:"Platinum", price:3800000, price_note:"Harga paket", description:"Pendampingan acara H-1 & Hari H. Paket On The Day fokus pada pendampingan dan pengaturan acara di hari pelaksanaan (bukan handling/koordinasi vendor). Layanan berlaku mulai H-1 (gladi) hingga Hari H.", facilities:["Tim WO 8 orang, maks. 1.000 tamu","Pendampingan acara H-1 & Hari H","Gladi acara (H-1)","Pengaturan rangkaian acara di Hari H","Briefing tim WO, keluarga, dan MC","Pengelolaan alur tamu, area acara, dan area VIP","Penanganan situasi & koordinasi teknis selama acara berjalan"], freebies:[], image_url:"assets/paket-pdf-wo-ontheday-platinum.jpg", is_active:true, sort_order:32, bawaan:true },
    { id:"seed-wo-silver", slug:"wo-silver", name:"Paket Wedding Organizer Silver", category:"WO Only", venue_name:"Wedding Organizer", tier:"Silver", price:2500000, price_note:"Harga paket", description:"Wedding Organizer Silver: pendampingan sejak persiapan hingga Hari H, koordinasi vendor terintegrasi, fokus pada kenyamanan pengantin & keluarga.", facilities:["Tim WO 5 orang, maks. 500-600 tamu","Pendampingan Fitting Busana Pengantin","Pendampingan Test Food Vendor Catering","Konsultasi & Perencanaan Acara","Survey Lokasi Acara","Penyusunan Rundown Acara","Gladi Resik H-1","Full Arrangement Event Hari H","Vendor Handling & Coordination","Pengawalan Prosesi Akad & Resepsi","Koordinasi Keluarga & Pengisi Acara","Handy Talky Communication System","8 Jam Pendampingan Acara"], freebies:["Hand Bouquet Artificial","Bouquet Toss (Lempar Bunga)"], image_url:"assets/paket-pdf-wo-silver.jpg", is_active:true, sort_order:33, bawaan:true },
    { id:"seed-wo-gold", slug:"wo-gold", name:"Paket Wedding Organizer Gold", category:"WO Only", venue_name:"Wedding Organizer", tier:"Gold", price:3500000, price_note:"Harga paket", description:"Wedding Organizer Gold: pendampingan sejak persiapan hingga Hari H, koordinasi vendor terintegrasi, fokus pada kenyamanan pengantin & keluarga.", facilities:["Tim WO 6-7 orang, maks. 700-800 tamu, most popular","Pendampingan Fitting Busana Pengantin","Pendampingan Test Food Vendor Catering","Konsultasi & Perencanaan Acara","Survey Lokasi Acara","Penyusunan Rundown Acara","Gladi Resik H-1","Technical Meeting Bersama Vendor","Full Arrangement Event Hari H","Vendor Handling & Coordination","Pengawalan Prosesi Akad & Resepsi","Koordinasi Keluarga & Pengisi Acara","Koordinator Penerima Tamu","Koordinator Keluarga Pengantin","Handy Talky Communication System","10 Jam Pendampingan Acara"], freebies:["Hand Bouquet Artificial","Bouquet Toss (Lempar Bunga)","Emergency Kit Pengantin"], image_url:"assets/paket-pdf-wo-gold.jpg", is_active:true, sort_order:34, bawaan:true },
    { id:"seed-wo-platinum", slug:"wo-platinum", name:"Paket Wedding Organizer Platinum", category:"WO Only", venue_name:"Wedding Organizer", tier:"Platinum", price:5000000, price_note:"Harga paket", description:"Wedding Organizer Platinum: pendampingan sejak persiapan hingga Hari H, koordinasi vendor terintegrasi, fokus pada kenyamanan pengantin & keluarga.", facilities:["Tim WO 8 orang, maks. 1.000 tamu","Pendampingan Fitting Busana Pengantin","Pendampingan Test Food Vendor Catering","Konsultasi & Perencanaan Acara","Survey Lokasi Acara","Penyusunan Rundown Acara","Gladi Resik H-1","Technical Meeting Bersama Vendor","Perencanaan Konsep & Alur Acara Menyeluruh","Full Wedding Management","Vendor Handling & Coordination","Pengawalan Prosesi Akad & Resepsi","Koordinasi Keluarga & Pengisi Acara","Koordinator Penerima Tamu","Koordinator Keluarga Pengantin","Floor Director","VIP Family Assistant","Handy Talky Communication System","Full Day Service (Sampai Acara Selesai)"], freebies:["Hand Bouquet Artificial","Bouquet Toss (Lempar Bunga)","Emergency Kit Pengantin","VIP Hospitality for Family"], image_url:"assets/paket-pdf-wo-platinum.jpg", is_active:true, sort_order:35, bawaan:true }
  ];
  var BUILTIN_TESTI = [
    { id:"seed-testi-1", name:"Pasangan pengantin Alfatih Organizer", event_label:"Video testimoni asli dari hari bahagia mereka", quote:"Terima kasih Alfatih Organizer sudah mendampingi hari bahagia kami.", rating:null, photo_url:"assets/testi-1.jpg", video_url:"assets/testi-1.mp4", is_active:true, sort_order:1, bawaan:true },
    { id:"seed-testi-2", name:"Pasangan pengantin Alfatih Organizer", event_label:"Video testimoni asli dari hari bahagia mereka", quote:"Pokoknya Al Fatih dan krunya semuanya itu... makasih Al Fatih.", rating:null, photo_url:"assets/testi-2.jpg", video_url:"assets/testi-2.mp4", is_active:true, sort_order:2, bawaan:true },
    { id:"seed-testi-3", name:"Pasangan pengantin Alfatih Organizer", event_label:"Video testimoni asli dari hari bahagia mereka", quote:"Terima kasih Alfatih Organizer, acara kami berjalan lancar dan berkesan.", rating:null, photo_url:"assets/testi-3.jpg", video_url:"assets/testi-3.mp4", is_active:true, sort_order:3, bawaan:true },
    { id:"seed-testi-4", name:"Pasangan pengantin Alfatih Organizer", event_label:"Video testimoni asli dari hari bahagia mereka", quote:"Semuanya keren. Al Fatih, terima kasih telah membantu.", rating:null, photo_url:"assets/testi-4.jpg", video_url:"assets/testi-4.mp4", is_active:true, sort_order:4, bawaan:true }
  ];

  function normSettings(s) {
    s = s || {};
    return {
      id: 1, whatsapp: clip(s.whatsapp, 30), instagram: safeUrl(s.instagram) || "https://www.instagram.com/alfatih_organizer",
      tiktok: safeUrl(s.tiktok) || "https://www.tiktok.com/@alfatihwo", facebook: safeUrl(s.facebook) || "https://www.facebook.com/Alfatihwo",
      threads: safeUrl(s.threads) || "https://www.threads.com/@alfatih_organizer",
      maps_url: safeUrl(s.maps_url), address: clip(s.address, 300),
      consultation_hours: clip(s.consultation_hours, 200),
      promo_active: s.promo_active === true,
      promo_title: clip(s.promo_title, 120), promo_desc: clip(s.promo_desc, 600),
      promo_code: clip(s.promo_code, 40).toUpperCase().replace(/\s+/g, ""),
      promo_end: s.promo_end || "",
      wo_only_active: s.wo_only_active !== false,
      wo_only_title: clip(s.wo_only_title, 120), wo_only_desc: clip(s.wo_only_desc, 600),
      wo_only_price: clip(s.wo_only_price, 80),
      decor_only_active: s.decor_only_active !== false,
      decor_only_title: clip(s.decor_only_title, 120), decor_only_desc: clip(s.decor_only_desc, 600),
      decor_only_price: clip(s.decor_only_price, 80),
      /* shop35: true sesudah testimoni bawaan di-seed/dihapus dari
         dashboard; landing lalu hanya menampilkan testimoni bawaan
         yang masih ada & aktif di database (hapus = hilang). */
      testi_bawaan_diatur: s.testi_bawaan_diatur === true
    };
  }
  function localBanner() {
    try { return JSON.parse(localStorage.getItem(PROMO_BANNER_KEY) || "null"); } catch (e) { return null; }
  }
  function saveLocalBanner(s) {
    try { localStorage.setItem(PROMO_BANNER_KEY, JSON.stringify({
      promo_active: !!s.promo_active, promo_title: s.promo_title || "", promo_desc: s.promo_desc || "",
      promo_code: s.promo_code || "", promo_end: s.promo_end || "",
      wo_only_active: s.wo_only_active !== false, wo_only_title: s.wo_only_title || "",
      wo_only_desc: s.wo_only_desc || "", wo_only_price: s.wo_only_price || "",
      decor_only_active: s.decor_only_active !== false,
      decor_only_title: s.decor_only_title || "", decor_only_desc: s.decor_only_desc || "",
      decor_only_price: s.decor_only_price || "",
      testi_bawaan_diatur: s.testi_bawaan_diatur === true })); } catch (e) {}
  }
  function mergeBanner(settings, row) {
    /* Bila kolom promo belum ada di database, pakai simpanan lokal browser ini. */
    if (!row || row.promo_active === undefined) {
      var b = localBanner();
      if (b) { settings.promo_active = !!b.promo_active; settings.promo_title = b.promo_title || "";
        settings.promo_desc = b.promo_desc || ""; settings.promo_code = b.promo_code || "";
        settings.promo_end = b.promo_end || "";
        settings.wo_only_active = b.wo_only_active !== false; settings.wo_only_title = b.wo_only_title || "";
        settings.wo_only_desc = b.wo_only_desc || ""; settings.wo_only_price = b.wo_only_price || "";
        settings.decor_only_active = b.decor_only_active !== false;
        settings.decor_only_title = b.decor_only_title || ""; settings.decor_only_desc = b.decor_only_desc || "";
        settings.decor_only_price = b.decor_only_price || "";
        settings.testi_bawaan_diatur = b.testi_bawaan_diatur === true; }
    }
    /* shop34: TIDAK ada fallback promo statis/contoh. Promo Terbaru
       mengikuti dashboard sepenuhnya: banner kosong/nonaktif atau
       kode dihapus = section tidak tampil di landing page. */
    return settings;
  }
  function normLead(l) {
    l = l || {};
    return {
      id: l.id, created_at: l.created_at || new Date().toISOString(),
      name: l.name || "", whatsapp: l.whatsapp || "",
      event_date: l.event_date || null, location: l.location || "",
      event_type: l.event_type || "", guest_count: l.guest_count == null || l.guest_count === "" ? null : Number(l.guest_count),
      services: asArray(l.services), budget: l.budget || "", notes: l.notes || "",
      package_name: l.package_name || "", status: l.status || "baru",
      order_no: l.order_no || null, request_type: l.request_type || "checkout",
      partner_name: l.partner_name || "", email: l.email || "",
      akad_time: l.akad_time || "", resepsi_time: l.resepsi_time || "",
      items: Array.isArray(l.items) ? l.items : [],
      estimated_total: l.estimated_total == null || l.estimated_total === "" ? null : Number(l.estimated_total)
    };
  }

  function bySort(a, b) { return (a.sort_order - b.sort_order) || String(a.id).localeCompare(String(b.id)); }

  /* ============================================================
     API PUBLIK (website)
     ============================================================ */
  function getPackages() {
    if (!CONFIGURED) {
      return Promise.resolve(loadLocal().packages.map(normPackage).filter(function (p) { return p.is_active; }).sort(bySort));
    }
    return rest("packages?select=*&is_active=eq.true&order=sort_order.asc,created_at.asc")
      .then(function (rows) {
        var raw = mergeFeatured(rows || []);
        return raw.map(function (r, i) { var p = normPackage(r); p.is_featured = raw[i].is_featured === true; return p; });
      })
      .catch(function (err) { console.error(err); return []; });
  }

  function getPortfolio() {
    if (!CONFIGURED) {
      return Promise.resolve(loadLocal().portfolio.map(normPortfolio).filter(function (p) { return p.is_active && p.category !== SITE_PHOTO_CATEGORY; }).sort(bySort));
    }
    return rest("portfolio?select=*&is_active=eq.true&order=sort_order.asc,created_at.asc")
      .then(function (rows) { return (rows || []).map(normPortfolio).filter(function (r) { return r.category !== SITE_PHOTO_CATEGORY; }); })
      .catch(function (err) { console.error(err); return []; });
  }

  function getTestimonials() {
    if (!CONFIGURED) {
      return Promise.resolve(loadLocal().testimonials.map(normTestimonial).filter(function (t) { return t.is_active; }).sort(bySort));
    }
    return rest("testimonials?select=*&is_active=eq.true&order=sort_order.asc,created_at.asc")
      .then(function (rows) { return (rows || []).map(normTestimonial); })
      .catch(function (err) { console.error(err); return []; });
  }

  /* shop66: foto website (hero/kategori/banner/logo/tentang/dll) disimpan
     sebagai baris khusus portfolio kategori __foto_website__, title=kunci
     slot, url=foto. Tanpa kolom SQL baru; baris ini disembunyikan dari
     galeri portofolio publik & daftar portofolio dashboard. */
  var SITE_PHOTO_CATEGORY = "__foto_website__";
  function getSitePhotos() {
    function toMap(rows) {
      var map = {};
      (rows || []).forEach(function (r) {
        var n = normPortfolio(r);
        if (n.category === SITE_PHOTO_CATEGORY && n.is_active && n.title && n.url) map[n.title] = n.url;
      });
      return map;
    }
    if (!CONFIGURED) return Promise.resolve(toMap(loadLocal().portfolio));
    return rest("portfolio?select=*&category=eq." + encodeURIComponent(SITE_PHOTO_CATEGORY) + "&is_active=eq.true")
      .then(toMap).catch(function (err) { console.error(err); return {}; });
  }
  function adminSaveSitePhotos(map) {
    map = map || {};
    return adminList("portfolio").then(function (rows) {
      var existing = {};
      rows.forEach(function (r) { if (r.category === SITE_PHOTO_CATEGORY) existing[r.title] = r; });
      var jobs = [];
      Object.keys(map).forEach(function (key, i) {
        var url = safeUrl(map[key]);
        var cur = existing[key];
        if (url && (!cur || cur.url !== url)) {
          jobs.push(adminSave("portfolio", { id: cur ? cur.id : undefined, title: key,
            category: SITE_PHOTO_CATEGORY, media_type: "photo", url: url,
            is_active: true, sort_order: 900 + i }));
        } else if (!url && cur) {
          jobs.push(adminDelete("portfolio", cur.id));
        }
      });
      return Promise.all(jobs).then(function () { return getSitePhotos(); });
    });
  }

  function getSettings() {
    if (!CONFIGURED) return Promise.resolve(normSettings(loadLocal().settings));
    return rest("site_settings?select=*&id=eq.1")
      .then(function (rows) { return mergeBanner(normSettings(rows && rows[0]), rows && rows[0]); })
      .catch(function (err) { console.error(err); return mergeBanner(normSettings(null), null); });
  }

  /* shop36: permintaan klien langsung ke WA owner pakai form lengkap,
     tidak disimpan ke dashboard. API leads/client_requests dicabut. */

  /* ============================================================
     API ADMIN (dashboard) — di mode Supabase butuh login admin
     ============================================================ */
  function signIn(email, password) {
    if (!CONFIGURED) {
      /* Mode pratinjau hanya menerima akun demo yang ditampilkan di
         halaman login. Ini bukan keamanan asli dan tidak terhubung
         ke server; tujuannya hanya melihat isi dashboard. */
      var cleanEmail = String(email || "").trim().toLowerCase();
      if (cleanEmail !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
        return Promise.reject(new Error(
          "Akun contoh tidak cocok. Gunakan email dan password contoh yang tertera di halaman login."));
      }
      try { localStorage.setItem(DEMO_SESSION_KEY, "1"); } catch (e) { /* sesi tidak tersimpan */ }
      loadLocal(); /* siapkan data contoh demo */
      return Promise.resolve({ demo: true, preview: true, email: DEMO_EMAIL });
    }
    return fetch(SUPABASE_URL.replace(/\/$/, "") + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { "apikey": SUPABASE_ANON_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok || !data.access_token) {
          throw new Error(data.error_description || data.msg || "Login gagal. Periksa email dan password.");
        }
        var session = {
          access_token: data.access_token, refresh_token: data.refresh_token,
          expires_at: data.expires_at, email: (data.user && data.user.email) || email
        };
        saveSession(session);
        return session;
      });
    });
  }

  /* signUp(email, password) — daftar akun admin SEKALI PAKAI.
     Hanya bekerja saat "Allow new users to sign up" dinyalakan
     sementara di dashboard Supabase (Authentication > Sign In /
     Providers). Sesudah akun owner jadi, pendaftaran WAJIB
     dimatikan lagi supaya orang lain tidak bisa daftar jadi admin.
     Mengembalikan { session } bila langsung login (konfirmasi email
     mati), atau { needsConfirmation: true } bila harus klik tautan
     konfirmasi di email dulu. */
  function signUp(email, password) {
    /* Pendaftaran admin DITUTUP: akun owner sudah dibuat dan signup
       server dimatikan. Fungsi ini sengaja menolak semua pendaftaran. */
    return Promise.reject(new Error("Pendaftaran admin sudah ditutup. Gunakan akun admin yang sudah ada."));
    if (!CONFIGURED) {
      return Promise.reject(new Error("Pendaftaran admin sudah ditutup."));
    }
    return fetch(SUPABASE_URL.replace(/\/$/, "") + "/auth/v1/signup", {
      method: "POST",
      headers: { "apikey": SUPABASE_ANON_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) {
          var raw = data.msg || data.message || data.error_description || data.error || "";
          if (/signup.*not allowed|signups? (are )?disabled|not allowed/i.test(raw)) {
            throw new Error("Pendaftaran admin belum dibuka. Minta pengelola website membukanya sementara, lalu coba lagi.");
          }
          if (/already registered|already exists|user already/i.test(raw)) {
            throw new Error("Email ini sudah terdaftar. Silakan masuk lewat form Login Admin.");
          }
          if (/password/i.test(raw) && /least|short|weak|characters/i.test(raw)) {
            throw new Error("Password terlalu pendek/lemah. Gunakan minimal 8 karakter, campur huruf dan angka.");
          }
          throw new Error(raw || "Pendaftaran gagal. Coba lagi.");
        }
        if (data.access_token) {
          var session = {
            access_token: data.access_token, refresh_token: data.refresh_token,
            expires_at: data.expires_at, email: (data.user && data.user.email) || email
          };
          saveSession(session);
          return { session: session, needsConfirmation: false };
        }
        return { session: null, needsConfirmation: true };
      });
    });
  }

  function signOut() {
    var session = getSession();
    try { localStorage.removeItem(DEMO_SESSION_KEY); } catch (e) { /* abaikan */ }
    saveSession(null);
    if (!CONFIGURED || !session) return Promise.resolve();
    return fetch(SUPABASE_URL.replace(/\/$/, "") + "/auth/v1/logout", {
      method: "POST",
      headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": "Bearer " + session.access_token }
    }).catch(function () { /* sesi lokal sudah dibersihkan */ });
  }

  /* CRUD generik untuk packages / portfolio / testimonials */
  var TABLES = { packages: normPackage, portfolio: normPortfolio, testimonials: normTestimonial };

  function adminList(table) {
    if (!CONFIGURED) {
      return Promise.resolve(loadLocal()[table].map(TABLES[table]).sort(bySort));
    }
    return rest(table + "?select=*&order=sort_order.asc,created_at.asc", { auth: true })
      .then(function (rows) {
        if (table !== "packages") return (rows || []).map(TABLES[table]);
        var raw = mergeFeatured(rows || []);
        return raw.map(function (r, i) { var p = normPackage(r); p.is_featured = raw[i].is_featured === true; return p; });
      });
  }

  function adminSave(table, item) {
    var clean = TABLES[table](item);
    if (!CONFIGURED) {
      var db = loadLocal();
      if (clean.id) {
        var idx = db[table].findIndex(function (r) { return r.id === clean.id; });
        if (idx >= 0) db[table][idx] = clean; else db[table].push(clean);
      } else {
        clean.id = uid();
        db[table].push(clean);
      }
      saveLocal(db);
      return Promise.resolve(clean);
    }
    if (table === "packages") {
      ["slug","category","venue_name","tier"].forEach(function (k) { if (!clean[k]) delete clean[k]; });
      if (!clean.prices || !Object.keys(clean.prices).length) delete clean.prices;
      if (!clean.freebies || !clean.freebies.length) delete clean.freebies;
      if (!clean.slug && !(clean.id && String(clean.id).indexOf("seed-") !== 0)) {
        clean.slug = "paket-" + Date.now().toString(36);
      }
    }
    var featuredWanted = table === "packages" ? clean.is_featured === true : null;
    function rememberFeatured(saved) {
      if (featuredWanted === null) return saved;
      var key = (saved && saved.slug) || clean.slug || (saved && saved.id) || clean.id;
      if (key) { var map = localFeatured(); map[key] = featuredWanted; saveLocalFeatured(map); }
      if (saved) saved.is_featured = featuredWanted;
      return saved;
    }
    function send(body) {
      if (body.id && String(body.id).indexOf("seed-") !== 0 && String(body.id).indexOf("id-") !== 0) {
        var id = body.id; var payload = Object.assign({}, body); delete payload.id;
        return rest(table + "?id=eq." + encodeURIComponent(id),
          { method: "PATCH", body: payload, auth: true, prefer: "return=representation" });
      }
      var insert = Object.assign({}, body); delete insert.id;
      return rest(table, { method: "POST", body: insert, auth: true, prefer: "return=representation" });
    }
    return send(clean)
      .then(function (rows) { return rememberFeatured(TABLES[table](rows && rows[0])); })
      .catch(function (err) {
        if (table === "packages" && /is_featured|gallery_urls/.test(String(err && err.message || err))) {
          var retry = Object.assign({}, clean); delete retry.is_featured; delete retry.gallery_urls;
          return send(retry).then(function (rows) {
            return rememberFeatured(TABLES[table](rows && rows[0]));
          });
        }
        throw err;
      });
  }

  function adminDelete(table, id) {
    if (!CONFIGURED) {
      var db = loadLocal();
      db[table] = db[table].filter(function (r) { return r.id !== id; });
      saveLocal(db);
      return Promise.resolve(true);
    }
    return rest(table + "?id=eq." + encodeURIComponent(id), { method: "DELETE", auth: true })
      .then(function () { return true; });
  }

  function adminSaveSettings(settings) {
    var clean = normSettings(settings);
    saveLocalBanner(clean);
    if (!CONFIGURED) {
      var db = loadLocal();
      db.settings = clean;
      saveLocal(db);
      return Promise.resolve(clean);
    }
    var full = Object.assign({}, clean);
    if (!full.promo_end) full.promo_end = null;
    function stripOptional(o) {
      var c = Object.assign({}, o);
      delete c.threads; delete c.promo_active; delete c.promo_title;
      delete c.promo_desc; delete c.promo_code; delete c.promo_end;
      delete c.wo_only_active; delete c.wo_only_title; delete c.wo_only_desc; delete c.wo_only_price;
      delete c.decor_only_active; delete c.decor_only_title; delete c.decor_only_desc; delete c.decor_only_price;
      delete c.testi_bawaan_diatur;
      return c;
    }
    function patch(body) {
      return rest("site_settings?id=eq.1",
        { method: "PATCH", body: body, auth: true, prefer: "return=representation" });
    }
    return patch(full).catch(function () { return patch(stripOptional(full)); })
      .then(function (rows) {
        if (rows && rows[0]) return mergeBanner(normSettings(rows[0]), rows[0]);
        return rest("site_settings", { method: "POST", body: stripOptional(full), auth: true, prefer: "return=representation" })
          .then(function (r2) { return mergeBanner(normSettings(r2 && r2[0]), r2 && r2[0]); });
      });
  }

  /* ============================================================
     KODE PROMO — tabel promo_codes (lihat supabase/promo.sql).
     Bila tabel belum dibuat, fallback simpanan lokal browser ini
     supaya dashboard tetap bisa dipakai; kode lokal hanya berlaku
     di browser yang sama sampai SQL dijalankan.
     ============================================================ */
  function normPromo(p) {
    p = p || {};
    var type = p.discount_type === "nominal" ? "nominal" : "persen";
    return {
      id: p.id || null,
      code: clip(p.code, 40).toUpperCase().replace(/\s+/g, ""),
      discount_type: type,
      discount_value: Math.max(0, Number(p.discount_value) || 0),
      min_spend: Math.max(0, Number(p.min_spend) || 0),
      is_active: p.is_active !== false,
      ends_at: p.ends_at || ""
    };
  }
  function localPromos() {
    try { var v = JSON.parse(localStorage.getItem(PROMO_LOCAL_KEY) || "[]"); return Array.isArray(v) ? v.map(normPromo) : []; }
    catch (e) { return []; }
  }
  function saveLocalPromos(list) {
    try { localStorage.setItem(PROMO_LOCAL_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function promoTableMissing(err) {
    return /promo_codes|PGRST|does not exist|schema cache/i.test(String(err && err.message || err));
  }
  function listPromos() {
    if (!CONFIGURED) return Promise.resolve(localPromos());
    return rest("promo_codes?select=*&order=created_at.desc", { auth: true })
      .then(function (rows) { return (rows || []).map(normPromo); })
      .catch(function (err) { if (promoTableMissing(err)) return localPromos(); throw err; });
  }
  function savePromo(item) {
    var clean = normPromo(item);
    if (!/^[A-Z0-9_-]{3,40}$/.test(clean.code)) {
      return Promise.reject(new Error("Kode promo 3-40 karakter, huruf besar/angka/strip, tanpa spasi."));
    }
    if (clean.discount_type === "persen" && (clean.discount_value < 1 || clean.discount_value > 90)) {
      return Promise.reject(new Error("Diskon persen harus 1 sampai 90."));
    }
    if (clean.discount_type === "nominal" && clean.discount_value < 1000) {
      return Promise.reject(new Error("Diskon nominal minimal Rp1.000."));
    }
    function localSave() {
      var list = localPromos();
      var dup = list.find(function (x) { return x.code === clean.code && String(x.id) !== String(clean.id); });
      if (dup) throw new Error("Kode " + clean.code + " sudah ada.");
      if (clean.id) {
        var i = list.findIndex(function (x) { return String(x.id) === String(clean.id); });
        if (i >= 0) list[i] = clean; else list.unshift(clean);
      } else { clean.id = uid(); list.unshift(clean); }
      saveLocalPromos(list);
      return clean;
    }
    if (!CONFIGURED) { try { return Promise.resolve(localSave()); } catch (e) { return Promise.reject(e); } }
    var body = Object.assign({}, clean); delete body.id;
    if (!body.ends_at) body.ends_at = null;
    var req = clean.id && String(clean.id).indexOf("id-") !== 0
      ? rest("promo_codes?id=eq." + encodeURIComponent(clean.id), { method: "PATCH", body: body, auth: true, prefer: "return=representation" })
      : rest("promo_codes", { method: "POST", body: body, auth: true, prefer: "return=representation" });
    return req.then(function (rows) { return normPromo(rows && rows[0]); })
      .catch(function (err) {
        if (/duplicate|unique/i.test(String(err.message || ""))) throw new Error("Kode " + clean.code + " sudah ada.");
        if (promoTableMissing(err)) return localSave();
        throw err;
      });
  }
  function deletePromo(id) {
    function localDel() { saveLocalPromos(localPromos().filter(function (x) { return String(x.id) !== String(id); })); return true; }
    if (!CONFIGURED || String(id).indexOf("id-") === 0) return Promise.resolve(localDel());
    return rest("promo_codes?id=eq." + encodeURIComponent(id), { method: "DELETE", auth: true })
      .then(function () { return true; })
      .catch(function (err) { if (promoTableMissing(err)) return localDel(); throw err; });
  }
  /* validatePromo(code, totalRupiah) -> {ok, promo, discount, message} */
  function validatePromo(code, totalRupiah) {
    var c = clip(code, 40).toUpperCase().replace(/\s+/g, "");
    if (!c) return Promise.resolve({ ok: false, message: "Isi kode promo dulu." });
    function judge(p) {
      if (!p) return { ok: false, message: "Kode promo tidak ditemukan." };
      if (!p.is_active) return { ok: false, message: "Kode promo sedang tidak aktif." };
      if (p.ends_at && new Date(p.ends_at + "T23:59:59") < new Date()) {
        return { ok: false, message: "Kode promo sudah berakhir." };
      }
      if (p.min_spend && totalRupiah < p.min_spend) {
        return { ok: false, message: "Kode ini berlaku untuk belanja minimal " + formatRupiah(p.min_spend) + "." };
      }
      var d = p.discount_type === "persen"
        ? Math.round(totalRupiah * p.discount_value / 100)
        : Math.min(p.discount_value, totalRupiah);
      return { ok: true, promo: p, discount: d,
        message: "Kode " + p.code + " dipakai, potongan " + formatRupiah(d) + "." };
    }
    /* shop34: kode hanya valid bila benar-benar ada & aktif di
       dashboard. Kode yang dihapus/nonaktif tidak dihidupkan lagi
       oleh fallback contoh/lokal. */
    if (!CONFIGURED) return Promise.resolve(judge(localPromos().find(function (x) { return x.code === c; })));
    return rest("promo_codes?select=*&code=eq." + encodeURIComponent(c) + "&is_active=eq.true")
      .then(function (rows) {
        return judge(rows && rows[0] ? normPromo(rows[0]) : null);
      })
      .catch(function () { return judge(null); });
  }




  /* uploadImage(file) — foto paket/portofolio.
     Supabase: unggah ke Storage bucket "portfolio", kembalikan URL publik.
     Pratinjau: baca sebagai data URL (tersimpan di browser ini saja,
     foto besar bisa membuat penyimpanan browser penuh). */
  function uploadImage(file) {
    if (!file) return Promise.reject(new Error("Tidak ada file dipilih."));
    var okTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (okTypes.indexOf(file.type) < 0) {
      return Promise.reject(new Error("File harus foto JPG, PNG, WebP, atau GIF."));
    }
    if (file.size > 5 * 1024 * 1024) {
      return Promise.reject(new Error("Foto maksimal 5 MB. Kompres dulu fotonya, lalu unggah lagi."));
    }
    if (!CONFIGURED) {
      return new Promise(function (resolve, reject) {
        var reader = new FileReader();
        reader.onload = function () { resolve(reader.result); };
        reader.onerror = function () { reject(new Error("Gagal membaca file foto.")); };
        reader.readAsDataURL(file);
      });
    }
    var session = getSession();
    if (!session) return Promise.reject(new Error("Sesi admin berakhir. Silakan login ulang."));
    var safeName = Date.now() + "-" + String(file.name || "foto").replace(/[^a-zA-Z0-9._-]/g, "-");
    return fetch(SUPABASE_URL.replace(/\/$/, "") + "/storage/v1/object/portfolio/" + safeName, {
      method: "POST",
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": "Bearer " + session.access_token,
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "false"
      },
      body: file
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (t) { throw new Error("Upload gagal: " + t); });
      }
      return SUPABASE_URL.replace(/\/$/, "") + "/storage/v1/object/public/portfolio/" + safeName;
    });
  }

  /* Nomor WA apa pun formatnya -> tautan wa.me (Indonesia: 08xx -> 628xx) */
  function waLink(number, text) {
    var digits = String(number || "").replace(/\D/g, "");
    if (digits.indexOf("0") === 0) digits = "62" + digits.slice(1);
    if (!digits) return "";
    return "https://wa.me/" + digits + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  function formatRupiah(value) {
    if (value == null || value === "") return "";
    return "Rp" + Number(value).toLocaleString("id-ID");
  }

  window.AlfatihDB = {
    mode: MODE,
    isConfigured: CONFIGURED,
    demoAccount: CONFIGURED ? null : { email: DEMO_EMAIL, password: DEMO_PASSWORD },
    isDemoSession: isDemoSession,
    /* publik */
    getPackages: getPackages,
    getPortfolio: getPortfolio,
    getTestimonials: getTestimonials,
    getSettings: getSettings,
    getSitePhotos: getSitePhotos, adminSaveSitePhotos: adminSaveSitePhotos,
    /* admin */
    signIn: signIn,
    signUp: signUp,
    signOut: signOut,
    getSession: getSession,
    adminList: adminList,
    adminSave: adminSave,
    adminDelete: adminDelete,
    adminSaveSettings: adminSaveSettings,
    uploadImage: uploadImage,
    listPromos: listPromos, savePromo: savePromo, deletePromo: deletePromo,
    validatePromo: validatePromo, safeUrl: safeUrl,
    builtinWoPackages: BUILTIN_WO, builtinPackageGallery: BUILTIN_PACKAGE_GALLERY, builtinTestimonials: BUILTIN_TESTI,
    /* helper */
    waLink: waLink,
    formatRupiah: formatRupiah
  };
})();
