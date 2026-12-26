(function () {
    const STORAGE_KEY = "PINJAM_IMIP_DEMO_DB_V1";
    window.PINJAM_DEMO_MODE = true;
    window.PINJAM_DEMO_STORAGE_KEY = STORAGE_KEY;

    function addDaysISO(days) {
        const d = new Date();
        d.setDate(d.getDate() + days);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
    }

    function nowFormatted() {
        const d = new Date();
        const pad = (n) => String(n).padStart(2, "0");
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    }

    const demoBarang = [
        {
            id_barang: "BRG-001",
            nama_barang: "Proyektor Epson EB-E500",
            kategori: "Elektronik",
            deskripsi: "Proyektor HDMI/VGA 3300 Lumens untuk kajian, seminar, dan presentasi besar.",
            foto_url: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600",
            stok_total: 2,
            stok_tersedia: 2,
            kondisi: "Bagus / Prima",
            status: "Tersedia"
        },
        {
            id_barang: "BRG-002",
            nama_barang: "Wireless Mic Clip-On (2 Transmitter)",
            kategori: "Audio & Sound",
            deskripsi: "Mic wireless clip-on jack 3.5mm dan Type-C untuk kajian dan live streaming.",
            foto_url: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
            stok_total: 3,
            stok_tersedia: 2,
            kondisi: "Bagus / Prima",
            status: "Tersedia"
        },
        {
            id_barang: "BRG-003",
            nama_barang: "Kabel Rol 15 Meter (4 Stop Kontak)",
            kategori: "Kelistrikan",
            deskripsi: "Kabel sambung tebal kualitas SNI aman untuk beban audio dan proyektor.",
            foto_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600",
            stok_total: 4,
            stok_tersedia: 3,
            kondisi: "Bagus / Prima",
            status: "Tersedia"
        },
        {
            id_barang: "BRG-004",
            nama_barang: "Standing Banner Aluminium Portable",
            kategori: "Dekorasi & Logistik",
            deskripsi: "Roll-up standing banner kokoh untuk penunjuk arah dan backdrop mini.",
            foto_url: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=600",
            stok_total: 2,
            stok_tersedia: 2,
            kondisi: "Bagus / Prima",
            status: "Tersedia"
        },
        {
            id_barang: "BRG-005",
            nama_barang: "Speaker Portable Bluetooth",
            kategori: "Audio & Sound",
            deskripsi: "Speaker aktif portable dengan baterai tahan lama untuk acara indoor/outdoor.",
            foto_url: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600",
            stok_total: 2,
            stok_tersedia: 2,
            kondisi: "Bagus / Prima",
            status: "Tersedia"
        },
        {
            id_barang: "BRG-006",
            nama_barang: "Tripod Kamera & Ring Light",
            kategori: "Dokumentasi",
            deskripsi: "Paket tripod tinggi 160cm dengan holder HP/kamera dan lampu ring LED.",
            foto_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
            stok_total: 3,
            stok_tersedia: 3,
            kondisi: "Bagus / Prima",
            status: "Tersedia"
        }
    ];

    const demoPeminjaman = [
        {
            id_pinjam: "PJM-DEMO-001",
            no_surat: "",
            nama_peminjam: "Ahmad Fauzi",
            kontak_wa: "081234567890",
            asal_organisasi: "Himpunan Mahasiswa Demo",
            kategori_peminjam: "Internal Kampus",
            nama_penanggung_jawab: "Budi Santoso",
            items_json: JSON.stringify([
                { id_barang: "BRG-001", nama_barang: "Proyektor Epson EB-E500", jumlah: 1, kondisi: "Bagus / Prima" },
                { id_barang: "BRG-003", nama_barang: "Kabel Rol 15 Meter (4 Stop Kontak)", jumlah: 1, kondisi: "Bagus / Prima" }
            ]),
            tgl_pengambilan: addDaysISO(4),
            tgl_pengembalian: addDaysISO(5),
            tujuan: "Kajian & Seminar Teknologi Kampus (Data Simulasi)",
            tempat_kegiatan: "Aula Utama Lantai 2",
            catatan_tambahan: "Ini adalah data contoh untuk simulasi fitur verifikasi admin.",
            dokumen_identitas: "",
            status: "MENUNGGU VERIFIKASI",
            catatan_admin: "",
            created_at: nowFormatted()
        },
        {
            id_pinjam: "PJM-DEMO-002",
            no_surat: "001/SPB/PINJAM-DEMO/2026",
            nama_peminjam: "Siti Rahma",
            kontak_wa: "089876543210",
            asal_organisasi: "UKM Media Kreatif",
            kategori_peminjam: "Internal Kampus",
            nama_penanggung_jawab: "Dina Kartika",
            items_json: JSON.stringify([
                { id_barang: "BRG-002", nama_barang: "Wireless Mic Clip-On (2 Transmitter)", jumlah: 1, kondisi: "Bagus / Prima" }
            ]),
            tgl_pengambilan: addDaysISO(6),
            tgl_pengembalian: addDaysISO(7),
            tujuan: "Rekaman Podcast Edukasi Mahasiswa (Data Simulasi)",
            tempat_kegiatan: "Studio Multimedia",
            catatan_tambahan: "Contoh pengajuan yang sudah disetujui pengurus.",
            dokumen_identitas: "",
            status: "DIKONFIRMASI",
            catatan_admin: "Silakan ambil barang di ruang sekretariat sesuai jadwal.",
            created_at: nowFormatted()
        }
    ];

    window.PINJAM_DEMO_SEED = {
        barang: demoBarang,
        peminjaman: demoPeminjaman
    };

    window.getPinjamDemoDB = function () {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.barang) && parsed.barang.length > 0 && Array.isArray(parsed.peminjaman)) {
                    return parsed;
                }
            }
        } catch (e) {}
        const fresh = JSON.parse(JSON.stringify(window.PINJAM_DEMO_SEED));
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        } catch (e) {}
        return fresh;
    };

    window.resetPinjamDemo = function () {
        const fresh = JSON.parse(JSON.stringify(window.PINJAM_DEMO_SEED));
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
            localStorage.removeItem("PINJAM_IMIP_CART");
            localStorage.removeItem("PINJAM_IMIP_PENDING_SYNC");
            localStorage.removeItem("PINJAM_IMIP_API_URL");
        } catch (e) {}
        window.location.reload();
    };

    function injectDemoBanner() {
        if (document.getElementById("pinjam-demo-banner")) return;
        const page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
        const bar = document.createElement("div");
        bar.id = "pinjam-demo-banner";
        bar.className = "no-print";
        bar.setAttribute("role", "region");
        bar.setAttribute("aria-label", "Mode Demo Portofolio");
        bar.style.cssText = [
            "background: #1E293B",
            "color: #F8FAFC",
            "font-size: 11px",
            "line-height: 1.4",
            "padding: 7px 12px",
            "display: flex",
            "flex-wrap: wrap",
            "align-items: center",
            "justify-content: space-between",
            "gap: 8px",
            "border-bottom: 2px solid #FF7300",
            "font-family: 'Plus Jakarta Sans', system-ui, sans-serif",
            "position: relative",
            "z-index: 60"
        ].join(";");

        const linkStyle = (target) => {
            const active = page === target || (target === "index.html" && page === "");
            return `color:${active ? "#FF9A44" : "#E2E8F0"};text-decoration:${active ? "underline" : "none"};font-weight:700;padding:2px 6px;border-radius:6px;white-space:nowrap;`;
        };

        bar.innerHTML = `
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="background:#FF7300;color:#fff;font-weight:800;font-size:10px;letter-spacing:.04em;padding:2px 7px;border-radius:999px;white-space:nowrap;">MODE DEMO</span>
                <span style="color:#CBD5E1;">Data simulasi lokal di browser - tidak terhubung ke database organisasi asli.</span>
            </div>
            <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
                <a href="index.html" style="${linkStyle("index.html")}">Katalog</a>
                <a href="status.html" style="${linkStyle("status.html")}">Cek Status</a>
                <a href="panduan.html" style="${linkStyle("panduan.html")}">Panduan</a>
                <a href="admin.html" style="${linkStyle("admin.html")}">Admin Demo</a>
                <button type="button" onclick="window.resetPinjamDemo()" style="margin-left:4px;background:rgba(255,255,255,0.12);color:#F8FAFC;border:1px solid rgba(255,255,255,0.22);border-radius:6px;padding:2px 8px;font-size:10.5px;font-weight:700;cursor:pointer;white-space:nowrap;">Reset Demo</button>
            </div>
        `;
        document.body.insertBefore(bar, document.body.firstChild);
    }

    // Clear any leftover live API URL in browser storage
    try {
        localStorage.removeItem("PINJAM_IMIP_API_URL");
    } catch (e) {}

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", injectDemoBanner);
    } else {
        injectDemoBanner();
    }
})();
