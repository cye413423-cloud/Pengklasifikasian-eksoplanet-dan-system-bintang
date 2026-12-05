import { CSSProperties, useMemo, useState } from "react";

type IconName = "arrow" | "orbit" | "planet" | "spark" | "thermo" | "telescope";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    orbit: (
      <>
        <circle cx="12" cy="12" r="2.5" />
        <ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-25 12 12)" />
        <circle cx="20.1" cy="8.2" r="1" />
      </>
    ),
    planet: (
      <>
        <circle cx="12" cy="12" r="5.5" />
        <path d="M3.7 15.5c-1.1-1.6 2.1-4.6 7.2-6.8s10.1-2.7 10.8-.9c.7 1.8-3.1 5.1-8.4 7.2-4.3 1.7-8.4 2-9.6.5Z" />
      </>
    ),
    spark: (
      <path d="m12 3 1.3 4.2L17 9l-3.7 1.8L12 15l-1.3-4.2L7 9l3.7-1.8L12 3Zm6 11 .7 2.3L21 17l-2.3.7L18 20l-.7-2.3L15 17l2.3-.7L18 14Z" />
    ),
    thermo: (
      <>
        <path d="M14 14.8V5a3 3 0 0 0-6 0v9.8a5 5 0 1 0 6 0Z" />
        <path d="M11 11v7" />
      </>
    ),
    telescope: (
      <>
        <path d="m4 14 7-7 5 5-7 7" />
        <path d="m13 5 2-2 6 6-2 2M10 18h8M14 14v7" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const planets = [
  {
    id: "batuan",
    name: "Planet Batuan",
    range: "< 2× Bumi",
    temp: "200–700 K",
    color: "#49c8ff",
    className: "rocky",
    desc: "Dunia padat dengan permukaan berbatu atau logam. Bisa menyerupai Bumi, Mars, atau menjadi planet lava ekstrem.",
    examples: "Kepler-186f · TRAPPIST-1e",
  },
  {
    id: "super",
    name: "Super-Bumi",
    range: "2–10× Bumi",
    temp: "250–1.000 K",
    color: "#b58cff",
    className: "super",
    desc: "Lebih besar dari Bumi namun lebih kecil dari Neptunus. Komposisinya dapat berbatu, berair, atau diselimuti atmosfer tebal.",
    examples: "55 Cancri e · TOI-1452 b",
  },
  {
    id: "neptunus",
    name: "Mini-Neptunus",
    range: "2–4× radius Bumi",
    temp: "300–1.500 K",
    color: "#58e2d1",
    className: "neptune",
    desc: "Planet dengan inti berbatu dan selubung gas hidrogen-helium yang tebal. Jenis ini tidak ada di Tata Surya kita.",
    examples: "K2-18 b · Kepler-11f",
  },
  {
    id: "gas",
    name: "Raksasa Gas",
    range: "> 10× Bumi",
    temp: "100–2.500 K",
    color: "#f3a15f",
    className: "gas",
    desc: "Planet masif yang didominasi hidrogen dan helium. Sebagian mengorbit sangat dekat hingga disebut Jupiter panas.",
    examples: "51 Pegasi b · WASP-12b",
  },
];

const systems = [
  {
    id: "tunggal",
    label: "Bintang Tunggal",
    title: "Satu bintang, banyak kemungkinan",
    body: "Sekitar separuh bintang serupa Matahari hidup sendiri. Planet mengorbit pusat massa bintang dalam lintasan yang relatif stabil.",
    stat: "Contoh: Tata Surya",
    stars: 1,
  },
  {
    id: "ganda",
    label: "Bintang Ganda",
    title: "Dua matahari di cakrawala",
    body: "Planet sirkumbiner mengorbit dua bintang sekaligus. Gravitasi gabungan menciptakan ritme musim dan transit yang kompleks.",
    stat: "Contoh: Kepler-16",
    stars: 2,
  },
  {
    id: "multi",
    label: "Sistem Multi",
    title: "Tarian gravitasi yang rumit",
    body: "Tiga bintang atau lebih terikat gravitasi. Planet dapat mengorbit satu bintang atau keseluruhan pasangan di dalam sistem.",
    stat: "Contoh: 40 Eridani",
    stars: 3,
  },
];

export default function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(0);
  const [system, setSystem] = useState(0);
  const [distance, setDistance] = useState(42);
  const [speed, setSpeed] = useState(48);
  const [playing, setPlaying] = useState(true);

  const sim = useMemo(() => {
    const au = (0.12 + distance * 0.018).toFixed(2);
    const period = Math.round(18 + distance * 3.47);
    const temp = Math.max(110, Math.round(940 - distance * 7.2));
    return {
      au,
      period,
      temp,
      zone: temp > 340 ? "Terlalu panas" : temp >= 220 ? "Zona layak huni" : "Terlalu dingin",
    };
  }, [distance]);

  const orbitStyle = {
    "--orbit-size": `${180 + distance * 2.35}px`,
    "--orbit-duration": `${14 - speed * 0.11}s`,
    "--play-state": playing ? "running" : "paused",
  } as CSSProperties;

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#beranda" aria-label="Exoplanet Atlas">
          <span className="brand-mark">
            <Icon name="orbit" size={22} />
          </span>
          <span>
            EXOPLANET <b>ATLAS</b>
          </span>
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#klasifikasi">Klasifikasi</a>
          <a href="#sistem">Sistem Bintang</a>
          <a href="#simulasi">Simulasi</a>
        </nav>
        <a className="nav-cta" href="#jelajahi">
          Mulai menjelajah <Icon name="arrow" size={16} />
        </a>
      </header>

      <section className="hero" id="beranda">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="eyebrow">
            <span /> Atlas dunia di luar tata surya
          </div>
          <h1>
            Tak semua dunia
            <br />
            tercipta <em>serupa.</em>
          </h1>
          <p>
            Jelajahi keragaman eksoplanet dan sistem bintang—dari planet lava yang membara hingga
            dunia samudra yang mungkin menyimpan kehidupan.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#klasifikasi">
              Jelajahi klasifikasi <Icon name="arrow" size={18} />
            </a>
            <a className="text-link" href="#simulasi">
              <span className="play-icon">▶</span> Coba simulasi orbit
            </a>
          </div>
          <div className="hero-meta">
            <div>
              <strong>5.700+</strong>
              <span>Eksoplanet dikonfirmasi</span>
            </div>
            <div>
              <strong>4.300+</strong>
              <span>Sistem planet</span>
            </div>
            <div>
              <strong>31</strong>
              <span>Tahun penemuan</span>
            </div>
          </div>
        </div>
        <div className="scroll-note">
          <span /> GULIR UNTUK MENJELAJAH
        </div>
      </section>

      <section className="intro section" id="jelajahi">
        <div className="section-tag">01 — Memahami dunia lain</div>
        <div className="intro-copy">
          <h2>
            Bagaimana ilmuwan
            <br />
            <em>membaca sebuah planet?</em>
          </h2>
          <p>
            Eksoplanet terlalu jauh untuk dikunjungi, tetapi cahaya memberi kita petunjuk. Massa,
            radius, suhu, dan orbit membantu astronom mengelompokkan dunia-dunia asing ini.
          </p>
        </div>
        <div className="method-grid">
          <article>
            <span>01</span>
            <Icon name="telescope" />
            <h3>Transit</h3>
            <p>Peredupan cahaya bintang mengungkap ukuran planet dan periode orbitnya.</p>
          </article>
          <article>
            <span>02</span>
            <Icon name="orbit" />
            <h3>Kecepatan radial</h3>
            <p>Goyangan kecil bintang menunjukkan tarikan gravitasi dan massa planet.</p>
          </article>
          <article>
            <span>03</span>
            <Icon name="spark" />
            <h3>Spektroskopi</h3>
            <p>Sidik jari cahaya membantu membaca komposisi atmosfer dari kejauhan.</p>
          </article>
        </div>
      </section>

      <section className="classification section" id="klasifikasi">
        <div className="section-heading">
          <div>
            <div className="section-tag light">02 — Klasifikasi eksoplanet</div>
            <h2>
              Empat keluarga
              <br />
              <em>dunia asing.</em>
            </h2>
          </div>
          <p>
            Klasifikasi bukan sekadar ukuran. Setiap kategori memberi petunjuk tentang asal-usul,
            atmosfer, dan potensi sebuah planet untuk menopang kehidupan.
          </p>
        </div>
        <div className="planet-showcase">
          <div className="planet-tabs" role="tablist">
            {planets.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={selectedPlanet === i}
                onClick={() => setSelectedPlanet(i)}
              >
                <span>0{i + 1}</span>
                {p.name}
              </button>
            ))}
          </div>
          <div className="planet-visual">
            <div className="visual-orbit o1" />
            <div className="visual-orbit o2" />
            <div className={`planet-render ${planets[selectedPlanet].className}`}>
              <div />
            </div>
            <span className="measure-line">R = {planets[selectedPlanet].range}</span>
          </div>
          <div className="planet-detail">
            <div className="detail-kicker">KLASIFIKASI 0{selectedPlanet + 1}</div>
            <h3>{planets[selectedPlanet].name}</h3>
            <p>{planets[selectedPlanet].desc}</p>
            <dl>
              <div>
                <dt>
                  <Icon name="planet" size={17} /> Ukuran / massa
                </dt>
                <dd>{planets[selectedPlanet].range}</dd>
              </div>
              <div>
                <dt>
                  <Icon name="thermo" size={17} /> Rentang suhu
                </dt>
                <dd>{planets[selectedPlanet].temp}</dd>
              </div>
            </dl>
            <div className="examples">
              <span>CONTOH</span>
              {planets[selectedPlanet].examples}
            </div>
          </div>
        </div>
      </section>

      <section className="systems section" id="sistem">
        <div className="section-heading dark">
          <div>
            <div className="section-tag">03 — Arsitektur kosmik</div>
            <h2>
              Satu planet,
              <br />
              <em>beragam sistem.</em>
            </h2>
          </div>
          <p>
            Planet tidak selalu mengorbit sendirian. Bintang induknya membentuk arsitektur sistem
            yang menentukan kestabilan orbit dan peluang kehidupan.
          </p>
        </div>
        <div className="system-panel">
          <div className="system-visual" aria-label={`Visual ${systems[system].label}`}>
            <div className="system-orbit ring-a" />
            <div className="system-orbit ring-b" />
            <div className="system-orbit ring-c" />
            <div className={`star-cluster stars-${systems[system].stars}`}>
              <i />
              <i />
              <i />
            </div>
            <span className="small-planet p1" />
            <span className="small-planet p2" />
          </div>
          <div className="system-info">
            <div className="system-tabs">
              {systems.map((s, i) => (
                <button
                  key={s.id}
                  className={system === i ? "active" : ""}
                  onClick={() => setSystem(i)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="system-number">0{system + 1}</div>
            <h3>{systems[system].title}</h3>
            <p>{systems[system].body}</p>
            <div className="system-example">{systems[system].stat}</div>
          </div>
        </div>
      </section>

      <section className="simulation section" id="simulasi">
        <div className="sim-header">
          <div>
            <div className="section-tag light">04 — Laboratorium orbit</div>
            <h2>
              Bangun sistemmu
              <br />
              <em>sendiri.</em>
            </h2>
          </div>
          <p>
            Ubah jarak dan kecepatan orbit. Amati bagaimana keduanya memengaruhi suhu, periode
            revolusi, dan peluang planet berada di zona layak huni.
          </p>
        </div>
        <div className="sim-console">
          <div className="sim-space" style={orbitStyle}>
            <div className="habitable-zone" />
            <div className="sim-orbit">
              <div className="sim-planet" />
            </div>
            <div className="sim-sun">
              <span />
            </div>
            <div className="zone-label">ZONA LAYAK HUNI</div>
            <div className="distance-label">{sim.au} AU</div>
          </div>
          <aside className="controls">
            <div className="console-title">
              <span>
                <Icon name="orbit" />
              </span>
              <div>
                <small>PANEL KONTROL</small>
                <strong>Parameter orbit</strong>
              </div>
            </div>
            <label>
              Jarak dari bintang <output>{sim.au} AU</output>
            </label>
            <input
              type="range"
              min="1"
              max="100"
              value={distance}
              onChange={(e) => setDistance(+e.target.value)}
              style={{ "--value": `${distance}%` } as CSSProperties}
            />
            <div className="range-labels">
              <span>0,1 AU</span>
              <span>2,0 AU</span>
            </div>
            <label>
              Kecepatan simulasi <output>{speed}%</output>
            </label>
            <input
              type="range"
              min="1"
              max="100"
              value={speed}
              onChange={(e) => setSpeed(+e.target.value)}
              style={{ "--value": `${speed}%` } as CSSProperties}
            />
            <div className="range-labels">
              <span>Lambat</span>
              <span>Cepat</span>
            </div>
            <button className="sim-button" onClick={() => setPlaying(!playing)}>
              <span>{playing ? "Ⅱ" : "▶"}</span>
              {playing ? "Jeda simulasi" : "Mulai simulasi"}
            </button>
            <div className="readouts">
              <div>
                <small>PERIODE ORBIT</small>
                <strong>
                  {sim.period} <span>hari</span>
                </strong>
              </div>
              <div>
                <small>SUHU ESTIMASI</small>
                <strong>
                  {sim.temp} <span>K</span>
                </strong>
              </div>
            </div>
            <div className={`zone-status ${sim.zone === "Zona layak huni" ? "good" : ""}`}>
              <i />
              {sim.zone}
            </div>
          </aside>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">
            <Icon name="orbit" size={22} />
          </span>
          <div>
            <strong>EXOPLANET ATLAS</strong>
            <small>Membaca semesta, satu dunia pada satu waktu.</small>
          </div>
        </div>
        <div className="footer-note">
          Data terinspirasi dari NASA Exoplanet Archive · Dibuat untuk eksplorasi edukatif
        </div>
      </footer>
    </main>
  );
}
