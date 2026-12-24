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
    catch (e) { throw new Error("Penyimpanan browser penuh. Foto yang diunggah di mode pratinjau terlalu besar — gunakan URL foto, atau aktifkan Supabase."); }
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
          throw new Error("Supabase: " + msg);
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
      id: p.id, name: p.name || "", price: (p.price === "" || p.price == null) ? null : Number(p.price),
      price_note: (p.price_note || "").replace(/Price List 2026/g, "Price List 2027"), description: (p.description || "").replace(/Price List 2026/g, "Price List 2027"),
      facilities: asArray(p.facilities), image_url: p.image_url || "",
      slug: p.slug || "", category: p.category || "", venue_name: p.venue_name || "",
      tier: p.tier || "", prices: (p.prices && typeof p.prices === "object") ? p.prices : {},
      freebies: asArray(p.freebies),
      is_active: p.is_active !== false, sort_order: Number(p.sort_order) || 0
    };
  }
  function normPortfolio(p) {
    p = p || {};
    return {
      id: p.id, title: p.title || "", category: p.category || "Dekorasi",
      media_type: p.media_type === "video" ? "video" : "photo", url: p.url || "",
      is_active: p.is_active !== false, sort_order: Number(p.sort_order) || 0
    };
  }
  function normTestimonial(t) {
    t = t || {};
    return {
      id: t.id, name: t.name || "", event_label: t.event_label || "",
      quote: t.quote || "", rating: t.rating == null ? null : Number(t.rating),
      is_active: t.is_active !== false, sort_order: Number(t.sort_order) || 0
    };
  }
  function normSettings(s) {
    s = s || {};
    return {
      id: 1, whatsapp: s.whatsapp || "", instagram: s.instagram || "https://www.instagram.com/alfatih_organizer",
      tiktok: s.tiktok || "https://www.tiktok.com/@alfatihwo", facebook: s.facebook || "https://www.facebook.com/Alfatihwo",
      threads: s.threads || "https://www.threads.com/@alfatih_organizer",
      maps_url: s.maps_url || "", address: s.address || "",
      consultation_hours: s.consultation_hours || ""
    };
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
      .then(function (rows) { return (rows || []).map(normPackage); })
      .catch(function (err) { console.error(err); return []; });
  }

  function getPortfolio() {
    if (!CONFIGURED) {
      return Promise.resolve(loadLocal().portfolio.map(normPortfolio).filter(function (p) { return p.is_active; }).sort(bySort));
    }
    return rest("portfolio?select=*&is_active=eq.true&order=sort_order.asc,created_at.asc")
      .then(function (rows) { return (rows || []).map(normPortfolio); })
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

  function getSettings() {
    if (!CONFIGURED) return Promise.resolve(normSettings(loadLocal().settings));
    return rest("site_settings?select=*&id=eq.1")
      .then(function (rows) { return normSettings(rows && rows[0]); })
      .catch(function (err) { console.error(err); return normSettings(null); });
  }

  /* saveLead(data) — dipanggil form Custom Paket.
     data: { name, whatsapp, event_date, location, event_type,
             guest_count, services[], budget, notes, package_name }
     Status selalu mulai "baru". Mengembalikan lead tersimpan. */
  function saveLead(data) {
    var lead = normLead(data || {});
    delete lead.id; delete lead.created_at;
    lead.status = "baru";
    if (!lead.name) {
      return Promise.reject(new Error("Nama wajib diisi."));
    }
    if (!lead.event_date) lead.event_date = null;
    if (lead.guest_count != null && isNaN(lead.guest_count)) lead.guest_count = null;
    if (!CONFIGURED) {
      var db = loadLocal();
      lead.id = uid();
      lead.created_at = new Date().toISOString();
      db.leads.unshift(lead);
      saveLocal(db);
      return Promise.resolve(lead);
    }
    return rest("client_requests", { method: "POST", body: lead, prefer: "return=representation" })
      .then(function (rows) { return normLead(rows && rows[0]); });
  }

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
          "Akun demo tidak cocok. Gunakan email " + DEMO_EMAIL +
          " dan password " + DEMO_PASSWORD + " yang tertera di halaman login."));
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
    if (!CONFIGURED) {
      return Promise.reject(new Error("Pendaftaran hanya tersedia setelah Supabase terhubung."));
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
            throw new Error("Pendaftaran admin belum dinyalakan. Minta pengelola website menyalakan pendaftaran sementara di dashboard Supabase, lalu coba lagi.");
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
      .then(function (rows) { return (rows || []).map(TABLES[table]); });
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
    if (clean.id && String(clean.id).indexOf("seed-") !== 0 && String(clean.id).indexOf("id-") !== 0) {
      var id = clean.id; delete clean.id;
      return rest(table + "?id=eq." + encodeURIComponent(id),
        { method: "PATCH", body: clean, auth: true, prefer: "return=representation" })
        .then(function (rows) { return TABLES[table](rows && rows[0]); });
    }
    delete clean.id;
    return rest(table, { method: "POST", body: clean, auth: true, prefer: "return=representation" })
      .then(function (rows) { return TABLES[table](rows && rows[0]); });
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
    var threadsVal = clean.threads; delete clean.threads; // kolom threads belum ada di site_settings, lihat supabase/update-sosmed.sql
    if (!CONFIGURED) {
      var db = loadLocal();
      db.settings = clean;
      saveLocal(db);
      return Promise.resolve(clean);
    }
    return rest("site_settings?id=eq.1",
      { method: "PATCH", body: clean, auth: true, prefer: "return=representation" })
      .then(function (rows) {
        if (rows && rows[0]) return normSettings(rows[0]);
        return rest("site_settings", { method: "POST", body: clean, auth: true, prefer: "return=representation" })
          .then(function (r2) { return normSettings(r2 && r2[0]); });
      });
  }

  function getLeads() {
    if (!CONFIGURED) {
      return Promise.resolve(loadLocal().leads.map(normLead)
        .sort(function (a, b) { return String(b.created_at).localeCompare(String(a.created_at)); }));
    }
    return rest("client_requests?select=*&order=created_at.desc", { auth: true })
      .then(function (rows) { return (rows || []).map(normLead); });
  }

  function updateLeadStatus(id, status) {
    if (["baru", "dihubungi", "deal", "batal"].indexOf(status) < 0) {
      return Promise.reject(new Error("Status tidak dikenal: " + status));
    }
    if (!CONFIGURED) {
      var db = loadLocal();
      var lead = db.leads.find(function (l) { return l.id === id; });
      if (!lead) return Promise.reject(new Error("Lead tidak ditemukan."));
      lead.status = status;
      saveLocal(db);
      return Promise.resolve(normLead(lead));
    }
    return rest("client_requests?id=eq." + encodeURIComponent(id),
      { method: "PATCH", body: { status: status }, auth: true, prefer: "return=representation" })
      .then(function (rows) { return normLead(rows && rows[0]); });
  }

  function deleteLead(id) {
    if (!CONFIGURED) {
      var db = loadLocal();
      db.leads = db.leads.filter(function (l) { return l.id !== id; });
      saveLocal(db);
      return Promise.resolve(true);
    }
    return rest("client_requests?id=eq." + encodeURIComponent(id), { method: "DELETE", auth: true })
      .then(function () { return true; });
  }

  /* uploadImage(file) — foto paket/portofolio.
     Supabase: unggah ke Storage bucket "portfolio", kembalikan URL publik.
     Pratinjau: baca sebagai data URL (tersimpan di browser ini saja,
     foto besar bisa membuat penyimpanan browser penuh). */
  function uploadImage(file) {
    if (!file) return Promise.reject(new Error("Tidak ada file dipilih."));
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
    saveLead: saveLead,
    /* admin */
    signIn: signIn,
    signUp: signUp,
    signOut: signOut,
    getSession: getSession,
    adminList: adminList,
    adminSave: adminSave,
    adminDelete: adminDelete,
    adminSaveSettings: adminSaveSettings,
    getLeads: getLeads,
    updateLeadStatus: updateLeadStatus,
    deleteLead: deleteLead,
    uploadImage: uploadImage,
    /* helper */
    waLink: waLink,
    formatRupiah: formatRupiah
  };
})();
