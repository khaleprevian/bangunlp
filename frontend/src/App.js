import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, BarChart3, Boxes, BrainCircuit, Check, ChevronDown, CircleCheck, CircleDollarSign, ClipboardList, Clock3, Facebook, Instagram, Linkedin, Menu, MessageCircle, PackageCheck, Plus, ShieldCheck, Sparkles, Store, Truck, X, Zap } from "lucide-react";
import Lenis from "lenis";
import ReactMarkdown from "react-markdown";
import "@/App.css";

const WHATSAPP_NUMBER = "6281234567890";
const imageDashboard = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85";
const imageWarehouse = "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85";
const imagePos = "https://images.unsplash.com/photo-1556742049-0a67d553c2a5?auto=format&fit=crop&w=1000&q=85";

const reveal = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const lineReveal = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } } };

function Logo({ light = false }) {
  return <a href="#home" className={`brand ${light ? "brand-light" : ""}`} data-testid="brand-logo"><img className="brand-icon" src="/images/iconBANGUN.png" alt="" width="32" height="32" /><span>Bangun<span className="brand-orange">POS</span></span></a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [sent, setSent] = useState(false);
  const [policyMarkdown, setPolicyMarkdown] = useState({});
  const [policyError, setPolicyError] = useState({});
  const [policyLoading, setPolicyLoading] = useState({});
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const dashboardY = useTransform(scrollYProgress, [0, 1], [0, 110]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let frame;
    const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const policyFiles = {
      privacy: "kebijakan-privasi-bangunpos.md",
      security: "kebijakan-keamanan-data-bangunpos.md",
    };
    const fileName = policyFiles[modal];
    if (!fileName || policyMarkdown[modal]) return;

    let active = true;
    setPolicyLoading((current) => ({ ...current, [modal]: true }));
    setPolicyError((current) => ({ ...current, [modal]: "" }));

    fetch(`${process.env.PUBLIC_URL}/${fileName}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.text();
      })
      .then((markdown) => {
        if (active) {
          setPolicyMarkdown((current) => ({ ...current, [modal]: markdown }));
        }
      })
      .catch((error) => {
        if (active) {
          setPolicyError((current) => ({
            ...current,
            [modal]: error instanceof Error ? error.message : String(error),
          }));
        }
      })
      .finally(() => {
        if (active) {
          setPolicyLoading((current) => ({ ...current, [modal]: false }));
        }
      });

    return () => {
      active = false;
    };
  }, [modal, policyMarkdown]);

  const scrollTo = (id) => { setMenuOpen(false); document.querySelector(id)?.scrollIntoView({ behavior: "smooth" }); };
  const sendWhatsApp = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = `Halo BangunPOS, saya ingin menjadwalkan demo.\n\nNama: ${data.get("name")}\nToko: ${data.get("store")}\nNomor: ${data.get("phone")}\nWaktu pilihan: ${data.get("slot")}\nCatatan: ${data.get("note") || "-"}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return <div className="site-shell" data-testid="landing-page">
    <nav className="nav-wrap" data-testid="main-navigation">
      <Logo />
      <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        {[["Home", "#home"], ["Fitur", "#fitur"], ["Harga", "#harga"], ["Hubungi", "#hubungi"]].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} data-testid={`nav-${label.toLowerCase()}`}>{label}</a>)}
      </div>
      <div className="nav-actions"><span className="live-dot"><i /> Online untuk bisnis</span><button className="nav-cta" onClick={() => scrollTo("#hubungi")} data-testid="nav-demo-button">Jadwalkan demo <ArrowUpRight size={15} /></button><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu" data-testid="mobile-menu-button">{menuOpen ? <X /> : <Menu />}</button></div>
    </nav>

    <main>
      <section id="home" className="hero" ref={heroRef} data-testid="home-section">
        <div className="hero-grid" />
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="hero-content">
          <motion.div initial="hidden" animate="show" className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> SISTEM OPERASIONAL TOKO BANGUNAN</div>
            <h1 className="hero-title"><span className="clip"><motion.span variants={lineReveal}>Biar toko</motion.span></span><span className="clip"><motion.span variants={lineReveal} transition={{ delay: .08 }}>tumbuh,</motion.span></span><span className="clip title-italic"><motion.span variants={lineReveal} transition={{ delay: .16 }}>bukan</motion.span></span><span className="clip"><motion.span variants={lineReveal} transition={{ delay: .24 }}>ribet.</motion.span></span></h1>
            <p className="hero-description">BangunPOS menyatukan stok, transaksi, dan laporan dalam satu ruang kerja yang terasa ringan. Dibuat khusus untuk toko bangunan yang ingin bergerak lebih cepat.</p>
            <div className="hero-buttons"><button className="button button-primary" onClick={() => scrollTo("#hubungi")} data-testid="hero-demo-button">Lihat BangunPOS beraksi <ArrowUpRight size={17} /></button><a className="text-link" href="#fitur" data-testid="hero-feature-link">Jelajahi fitur <span>↘</span></a></div>
          </motion.div>
          <motion.div className="hero-preview-wrap" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .45, duration: 1 }}>
            <div className="preview-kicker"><span className="pulse" /> Dashboard live <span>01 — 04</span></div>
            <motion.div className="dashboard-frame" style={{ y: dashboardY }} data-testid="hero-dashboard-preview"><img src={imageDashboard} alt="Dashboard analitik BangunPOS" /><div className="dashboard-overlay"><div className="overlay-top"><span>Ringkasan penjualan</span><span className="overlay-date">7 hari terakhir⌄</span></div><div className="chart-bars">{[58, 42, 70, 55, 83, 64, 91, 76, 98, 80].map((height, i) => <span key={i} style={{ height: `${height}%` }} />)}</div><div className="overlay-metrics"><div><small>Pendapatan</small><strong>Rp 84,2 jt</strong><em>+18.4%</em></div><div><small>Pesanan hari ini</small><strong>248</strong><em>+12.8%</em></div></div></div></motion.div>
            <div className="floating-card floating-stock"><Boxes size={18} /><span><b>Stok aman</b><small>94.8% tersedia</small></span><strong>↗</strong></div><div className="floating-card floating-order"><span className="mini-icon"><PackageCheck size={16} /></span><span><b>Pesanan baru</b><small>#STK-0291 · baru saja</small></span></div>
          </motion.div>
        </div>
        <div className="hero-foot"><span>01 / 04</span><div className="progress"><i /></div><span>Geser untuk eksplorasi <span className="down-arrow">↓</span></span></div>
      </section>

      <div className="marquee" aria-label="Kategori produk"><div className="marquee-track">{["SEMEN", "BESI BETON", "CAT TEMBOK", "PIPA PVC", "KERAMIK", "ALAT LISTRIK", "SEMEN", "BESI BETON", "CAT TEMBOK", "PIPA PVC"].map((item, i) => <span key={i}>{item}<b>✳</b></span>)}</div></div>

      <section id="fitur" className="section features-section" data-testid="features-section"><motion.div className="section-heading" initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }} variants={reveal}><div><div className="eyebrow"><span className="eyebrow-line" /> KERJA JADI RAPI</div><h2>Satu sistem.<br /><i>Lebih banyak</i> kendali.</h2></div><p>Dari gudang sampai laporan akhir bulan, BangunPOS membantu Anda melihat bisnis secara utuh—tanpa spreadsheet yang tercecer.</p></motion.div>
        <div className="feature-grid"><motion.article className="feature-card feature-large" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}><div className="card-label">01 — INVENTORI</div><h3>Stok yang selalu<br /><i>akurat.</i></h3><p>Notifikasi otomatis sebelum barang habis. Kapan pun, di mana pun.</p><div className="warehouse-photo"><img src={imageWarehouse} alt="Rak inventori toko bangunan" /><div className="photo-tag"><span className="green-dot" /> Stok terpantau</div></div><div className="card-arrow">↗</div></motion.article>
          <motion.article className="feature-card feature-dark" initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }} variants={reveal}><div className="card-label">02 — KASIR POS</div><h3>Transaksi<br /><i>cepat.</i></h3><p>Scan. Bayar. Selesai. Bahkan saat toko sedang ramai.</p><div className="pos-mini"><img src={imagePos} alt="Kasir toko menggunakan sistem POS" /><div className="pos-status"><CircleCheck size={16} /> Transaksi berhasil</div></div><div className="card-arrow">↗</div></motion.article>
          <motion.article className="feature-card feature-stats" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}><div className="card-label">03 — MONITORING</div><BarChart3 className="feature-icon" /><strong>+24.8%</strong><p>pertumbuhan bisnis<br /> dan penjualan pelanggan</p><div className="stat-wave">⌁⌁⌁⌁⌁⌁⌁⌁⌁</div><div className="card-arrow">↗</div></motion.article>
          <motion.article className="feature-card feature-wide" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}><div className="wide-copy"><div className="card-label">04 — DIBUAT UNTUK ANDA</div><h3>Bangun bisnis,<br /><i>bukan tumpukan tugas.</i></h3><p>Multi-cabang , multi-gudang, piutang tukang, sampai laporan keuangan—semua mengalir dalam satu ritme kerja.</p><button className="inline-button" onClick={() => scrollTo("#harga")} data-testid="features-pricing-link">Lihat semua kemampuan <ArrowUpRight size={15} /></button></div><div className="wide-orbit"><div className="orbit-ring ring-a" /><div className="orbit-ring ring-b" /><div className="orbit-center"><Store size={25} /></div><div className="orbit-chip chip-a">Rp</div><div className="orbit-chip chip-b">▦</div><div className="orbit-chip chip-c">↗</div></div></motion.article>
        </div>
      </section>

      <section className="statement-section"><motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}><div className="eyebrow"><span className="eyebrow-line" /> UNTUK PEMILIK TOKO YANG MAU MAJU</div><h2>Bisnis besar dimulai dari<br /><span className="outline-text">operasional</span> yang kecil tapi <i>rapi.</i></h2></motion.div><div className="statement-note"><span>⌁</span><p>Karena waktu Anda lebih berharga daripada mengejar angka di kertas.</p></div></section>

      <section className="capabilities-section" aria-labelledby="capabilities-title" data-testid="capabilities-section">
        <div className="capabilities-inner">
          <motion.div className="capabilities-heading" initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }} variants={reveal}>
            <div className="eyebrow"><span className="eyebrow-line" /> FITUR UNTUK BISNIS YANG TERUS BERKEMBANG</div>
            <h2 id="capabilities-title">Lebih dari sekadar<br /><i>operasional harian.</i></h2>
            <p>Kontrol bisnis menyeluruh—dari keputusan berbasis data sampai proyek yang sedang berjalan.</p>
          </motion.div>
          <div className="capabilities-grid">
            <motion.article className="capability-card capability-ai" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} data-testid="ai-monitoring-card">
              <div className="capability-icon"><BrainCircuit size={25} /></div>
              <span className="capability-label">INTELIGENSI BISNIS</span>
              <h3>AI untuk memantau<br /><i>bisnis menyeluruh.</i></h3>
              <p>Bantu staf dan owner memahami kondisi toko dengan ringkasan cerdas dari aktivitas dan data bisnis.</p>
              <ul>
                <li><Check size={15} /> Pantau performa penjualan dan stok</li>
                <li><Check size={15} /> Temukan tren dan hal yang perlu perhatian</li>
                <li><Check size={15} /> Dukung keputusan owner dan staf</li>
              </ul>
              <div className="capability-orbit capability-ai-orbit"><span>AI</span><i /><i /><i /></div>
            </motion.article>
            <motion.article className="capability-card capability-project" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: .12 }} data-testid="project-management-card">
              <div className="capability-icon"><ClipboardList size={25} /></div>
              <span className="capability-label">MANAJEMEN PROYEK</span>
              <h3>Proyek terkendali,<br /><i>semua terkoordinasi.</i></h3>
              <p>Atur proyek toko bangunan secara lengkap—dari kebutuhan suplai hingga arus keuangan proyek.</p>
              <ul>
                <li><Check size={15} /> Pantau proyek dan progres pekerjaan</li>
                <li><Check size={15} /> Kelola suplai, material, dan kebutuhan barang</li>
                <li><Check size={15} /> Catat anggaran, biaya, dan keuangan proyek</li>
              </ul>
              <div className="capability-project-art"><span><Boxes size={17} /> Suplai</span><i /><span><CircleDollarSign size={17} /> Keuangan</span></div>
            </motion.article>
          </div>
        </div>
      </section>

      <section id="harga" className="section pricing-section" data-testid="pricing-section"><div className="pricing-top"><div><div className="eyebrow"><span className="eyebrow-line" /> HARGA YANG MASUK AKAL</div><h2>Mulai dari yang<br /><i>Anda butuhkan.</i></h2></div><p>Pilih paket yang sesuai dengan skala dan kebutuhan toko bangunan Anda.</p></div><div className="pricing-grid">{[{name: "Starter", price: "200", desc: "Fitur penting untuk mengelola operasional satu toko.", features: ["Maksimal 3 pengguna", "1 toko", "Manajemen stok", "POS penjualan", "Laporan keuangan", "Integrasi WhatsApp (nota dan tagihan)"]}, {name: "Professional", price: "350", desc: "Kembangkan bisnis dengan fitur lanjutan dan kecerdasan AI.", features: ["Semua fitur Starter", "Pengguna tanpa batas", "Multi cabang/toko", "AI Assistant", "Integrasi WhatsApp Blast"], popular: true}, {name: "Enterprise", price: "450", desc: "Kontrol penuh bisnis toko dan kelola proyek dan pembayaran dalam satu sistem terintegrasi.", features: ["Semua fitur Professional", "Manajemen Proyek", "Integrasi Whatsapp auto reply","Payment terintegrasi perbankan", "Fitur Akuntansi"]}].map((tier, i) => <motion.div className={`price-card ${tier.popular ? "price-featured" : ""}`} key={tier.name} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: i * .1 }} data-testid={`pricing-card-${tier.name.toLowerCase()}`}><div className="price-head"><span>{tier.name}</span>{tier.popular && <b>PALING DIPILIH</b>}</div><p>{tier.desc}</p><div className="price"><small>Rp</small><strong>{tier.price}</strong><small>rb</small><span>/bln</span></div><button className={`price-button ${tier.popular ? "button-primary" : ""}`} onClick={() => scrollTo("#hubungi")} data-testid={`pricing-${tier.name.toLowerCase()}-button`}>Pilih paket <ArrowUpRight size={16} /></button><ul>{tier.features.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul></motion.div>)}</div></section>

      <section id="hubungi" className="contact-section" data-testid="contact-section"><div className="contact-glow" /><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line" /> DEMO 30 MENIT</div><h2>Siap bikin toko<br /><i>berkembang?</i></h2><p>Ceritakan sedikit tentang toko Anda. Kami akan tunjukkan cara BangunPOS bekerja untuk Anda—langsung lewat WhatsApp.</p><div className="contact-meta"><div><Clock3 size={17} /><span>Respon dalam<br /><b>&lt; 10 menit</b></span></div><div><ShieldCheck size={17} /><span>Data Anda<br /><b>aman bersama kami</b></span></div></div></div><form className="demo-form" onSubmit={sendWhatsApp} data-testid="demo-form"><div className="form-head"><span></span><strong>Atur waktu demo</strong></div><label>Nama lengkap<input name="name" placeholder="Contoh: Budi Santoso" required data-testid="contact-name-input" /></label><label>Nama toko<input name="store" placeholder="Contoh: Toko Bangunan Jaya" required data-testid="contact-store-input" /></label><div className="form-row"><label>Nomor WhatsApp<input name="phone" type="tel" placeholder="08xx xxxx xxxx" required data-testid="contact-phone-input" /></label><label>Pilih waktu<select name="slot" defaultValue="Besok, 10.00 WIB" data-testid="contact-slot-input"><option>Besok, 10.00 WIB</option><option>Besok, 14.00 WIB</option><option>Lusa, 10.00 WIB</option></select></label></div><label>Catatan <span className="optional">opsional</span><textarea name="note" placeholder="Apa kebutuhan Anda?" rows="3" data-testid="contact-note-input" /></label><button className="button button-primary form-submit" type="submit" data-testid="contact-submit-button"><MessageCircle size={17} /> {sent ? "WhatsApp siap dibuka" : "Lanjut ke WhatsApp"} <ArrowUpRight size={17} /></button><small className="form-footnote"><ShieldCheck size={13} /> Tidak ada data yang disimpan di halaman ini.</small></form></section>
    </main>

    <footer className="footer"><div className="footer-main"><div><Logo light /><p>Kelola Toko,<br />Kembangkan Bisnis.</p><div className="socials"><a href="#" aria-label="Instagram" data-testid="footer-instagram"><Instagram size={16} /></a><a href="#" aria-label="LinkedIn" data-testid="footer-linkedin"><Linkedin size={16} /></a><a href="#" aria-label="Facebook" data-testid="footer-facebook"><Facebook size={16} /></a></div></div><div className="footer-links"><div><span>Jelajahi</span><a href="#home" data-testid="footer-home-link">Home</a><a href="#fitur" data-testid="footer-features-link">Fitur</a><a href="#harga" data-testid="footer-pricing-link">Harga</a><a href="#hubungi" data-testid="footer-contact-link">Hubungi</a></div><div><span>Bantuan</span><button onClick={() => setModal("privacy")} data-testid="footer-privacy-link">Kebijakan privasi</button><button onClick={() => setModal("security")} data-testid="footer-security-link">Keamanan data</button><a href="#hubungi" data-testid="footer-demo-link">Jadwalkan demo</a></div></div></div><div className="footer-bottom"><span>© 2025 BangunPOS. Dibuat sebagai mitra handal dan tepat untuk bisnis toko bangunan modern.</span><span>Lumajang · Indonesia</span></div></footer>
    {modal && <div className="modal-backdrop" onClick={() => setModal(null)} data-testid="info-modal"><div className={`info-modal ${modal === "privacy" || modal === "security" ? "policy-modal" : ""}`} onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setModal(null)} aria-label="Tutup" data-testid="modal-close-button"><X /></button><div className="eyebrow"><span className="eyebrow-line" /> BANGUNPOS</div><h3>{modal === "privacy" ? "Kebijakan privasi" : "Keamanan data"}</h3>{modal === "privacy" || modal === "security" ? (
        <div className="policy-content" aria-live="polite" data-lenis-prevent>
          {policyLoading[modal] && <p role="status">Memuat dokumen...</p>}
          {policyError[modal] && <p role="alert">{modal === "privacy" ? "Kebijakan privasi" : "Kebijakan keamanan data"} gagal dimuat: {policyError[modal]}</p>}
          {policyMarkdown[modal] && !policyLoading[modal] && !policyError[modal] && <ReactMarkdown>{policyMarkdown[modal]}</ReactMarkdown>}
        </div>
      ) : <p>Dokumen tidak tersedia.</p>}<button className="button button-primary" onClick={() => setModal(null)} data-testid="modal-understood-button">Saya mengerti <Check size={16} /></button></div></div>}
  </div>;
}

export default App;