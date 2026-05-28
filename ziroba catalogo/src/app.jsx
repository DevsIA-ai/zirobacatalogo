// Ziroba Catálogo 2026 — Main app with page navigation + Tweaks

const { useState, useEffect, useMemo, useCallback, useRef } = React;

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "view": "single",
  "coverStyle": "solid",
  "showGrid": false,
  "displayFont": "Montserrat",
  "showFolio": true
}/*EDITMODE-END*/;

// Page registry — order matters
const PAGES = [
  { id: 'cover',         label: 'Portada',                       num: '01', section: 'Apertura',   Component: () => <Cover /> },
  { id: 'contact',       label: 'Contraportada / Contacto',      num: '02', section: 'Apertura',   Component: () => <Contact /> },
  { id: 'toc',           label: 'Índice',                        num: '03', section: 'Apertura',   Component: () => <TOC /> },
  { id: 'sep-fibras',    label: 'Separador · Fibras de Acero',   num: '04', section: 'Fibras',     Component: () => <SepFibras /> },
  { id: 'fibra-bolsa',   label: 'Fibra Bolsa',                   num: '05', section: 'Fibras',     Component: () => <FibraBolsa /> },
  { id: 'fibra-mega',    label: 'Fibra Mega',                    num: '06', section: 'Fibras',     Component: () => <FibraMega /> },
  { id: 'fibra-blister-a', label: 'Fibra Blister · FBL-2 / FBL-3', num: '07', section: 'Fibras', Component: () => <FibraBlisterA /> },
  { id: 'fibra-blister-b', label: 'Fibra Blister · FBL-5 / FBL-12', num: '08', section: 'Fibras', Component: () => <FibraBlisterB /> },
  { id: 'sep-zacates',   label: 'Separador · Zacate',            num: '11', section: 'Zacates',    Component: () => <SepZacates /> },
  { id: 'zacate-hero',   label: 'Zacate Caja · TECZ-C',          num: '12', section: 'Zacates',    Component: () => <ZacateHero /> },
  { id: 'zacate-bolsas', label: 'Zacate Bolsa · 3 variantes',    num: '13', section: 'Zacates',    Component: () => <ZacateBolsas /> },
  { id: 'sep-cotonetes', label: 'Separador · Cotonetes Bambú',   num: '16', section: 'Cotonetes',  Component: () => <SepCotonetes /> },
  { id: 'cotonetes',     label: 'Cotonetes · 3 SKUs',            num: '17', section: 'Cotonetes',  Component: () => <CotonetesPage /> },
  { id: 'cotonetes-feat',label: 'Cotonetes · Características',   num: '18', section: 'Cotonetes',  Component: () => <CotonetesFeatures /> },
  { id: 'cierre',        label: 'Cierre · Distribuidores',       num: '19', section: 'Cierre',     Component: () => <Cierre /> },
];

function useFitScale(view) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const compute = () => {
      const pad = 120;
      const headroom = 80;
      const pageW = 816;
      const pageH = 1056;
      const gap = 6;
      const contentW = view === 'spread' ? pageW * 2 + gap : pageW;
      const contentH = pageH;
      const vw = window.innerWidth - pad;
      const vh = window.innerHeight - headroom;
      const s = Math.min(vw / contentW, vh / contentH, 1);
      setScale(s);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, [view]);
  return scale;
}

function App() {
  const [t, setTweak] = window.useTweaks(DEFAULTS);

  const [idx, setIdx] = useState(() => {
    const h = parseInt(window.location.hash.replace('#p', ''), 10);
    return Number.isFinite(h) && h >= 0 && h < PAGES.length ? h : 0;
  });
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    window.history.replaceState(null, '', '#p' + idx);
  }, [idx]);

  const step = useCallback((delta) => {
    setIdx(prev => {
      const stepSize = t.view === 'spread' ? 2 : 1;
      const next = Math.max(0, Math.min(PAGES.length - 1, prev + delta * stepSize));
      return next;
    });
  }, [t.view]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); step(-1); }
      else if (e.key === 'Home') { e.preventDefault(); setIdx(0); }
      else if (e.key === 'End') { e.preventDefault(); setIdx(PAGES.length - 1); }
      else if (e.key === 'Escape') { setTocOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const scale = useFitScale(t.view);

  const cur = PAGES[idx];
  const left = PAGES[idx];
  const right = t.view === 'spread' ? PAGES[idx + 1] : null;

  // Display font swap
  const displayFontFamily = useMemo(() => {
    const map = {
      Montserrat: "'Montserrat', sans-serif",
      Raleway: "'Raleway', sans-serif",
      Archivo: "'Archivo', sans-serif",
    };
    return map[t.displayFont] || map.Montserrat;
  }, [t.displayFont]);

  return (
    <React.Fragment>
      <style>{`.f-display, .f-display-bold { font-family: ${displayFontFamily} !important; }`}</style>
      <CoverStyleEffect value={t.coverStyle} />
      <FolioEffect show={t.showFolio} />

      <div className="page-label">
        ZIROBA · Catálogo 2026 — {cur.label} {right ? '· ' + right.label : ''}
      </div>

      <div className="stage" data-screen-label={cur.num + ' ' + cur.label}>
        <div style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          transition: 'transform 0.2s ease',
        }}>
          {t.view === 'spread' ? (
            <div className="spread-wrap">
              <div style={{ filter: t.showGrid ? 'none' : 'none' }}><left.Component /></div>
              {right ? <div><right.Component /></div> : (
                <div className="page" style={{ background: '#0e0e0e', boxShadow: 'none' }}></div>
              )}
            </div>
          ) : (
            <cur.Component />
          )}
          {t.showGrid && (
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              backgroundImage: 'linear-gradient(rgba(46,139,122,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(46,139,122,0.18) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}></div>
          )}
        </div>
      </div>

      {/* nav rails */}
      <div className={`nav-rail left ${idx === 0 ? 'disabled' : ''}`} onClick={() => step(-1)}>‹</div>
      <div className={`nav-rail right ${idx >= PAGES.length - 1 ? 'disabled' : ''}`} onClick={() => step(1)}>›</div>

      {/* bottom pill */}
      <div className="nav-chrome">
        <div className="nav-pill">
          <button onClick={() => setIdx(0)} title="Inicio">⤒</button>
          <button onClick={() => step(-1)} title="Anterior">‹</button>
          <div className="nav-count">
            <span style={{ color: '#F5C518', fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}>{String(idx + 1).padStart(2, '0')}</span>
            <span style={{ opacity: 0.5 }}> / {PAGES.length}</span>
          </div>
          <button onClick={() => step(1)} title="Siguiente">›</button>
          <button onClick={() => setTocOpen(o => !o)} title="Índice">☰</button>
          <button onClick={() => setIdx(PAGES.length - 1)} title="Fin">⤓</button>
        </div>
      </div>

      {/* TOC overlay */}
      {tocOpen && (
        <div onClick={() => setTocOpen(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(10,10,10,0.7)', backdropFilter: 'blur(6px)',
          zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 40,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: '#F9F7F2', color: '#2C2C2C', borderRadius: 12, padding: 32,
            width: 560, maxHeight: '80vh', overflow: 'auto',
            fontFamily: 'DM Sans, sans-serif',
            boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <Crown size={22} color="#C99F0F" />
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 18, letterSpacing: '0.12em' }}>ÍNDICE · CATÁLOGO 2026</div>
            </div>
            {['Apertura', 'Fibras', 'Zacates', 'Cotonetes', 'Cierre'].map(section => (
              <div key={section} style={{ marginBottom: 14 }}>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#7A7A7A', marginBottom: 8 }}>{section}</div>
                {PAGES.map((p, i) => p.section === section && (
                  <div key={p.id} onClick={() => { setIdx(i); setTocOpen(false); }}
                    style={{
                      padding: '8px 10px', borderRadius: 6, cursor: 'pointer',
                      display: 'grid', gridTemplateColumns: '36px 1fr auto', alignItems: 'center', gap: 12,
                      background: i === idx ? 'rgba(46,139,122,0.10)' : 'transparent',
                      color: i === idx ? '#2E8B7A' : '#2C2C2C',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = i === idx ? 'rgba(46,139,122,0.15)' : 'rgba(0,0,0,0.04)'}
                    onMouseLeave={e => e.currentTarget.style.background = i === idx ? 'rgba(46,139,122,0.10)' : 'transparent'}
                  >
                    <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 13 }}>{p.num}</div>
                    <div style={{ fontSize: 13.5 }}>{p.label}</div>
                    <div style={{ fontSize: 10, color: '#7A7A7A' }}>{i + 1}/{PAGES.length}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tweaks panel */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Visualización">
          <TweakRadio
            label="Vista"
            value={t.view}
            onChange={v => setTweak('view', v)}
            options={[
              { value: 'single', label: 'Una página' },
              { value: 'spread', label: 'Doble página' },
            ]}
          />
          <TweakToggle
            label="Mostrar grilla de diseño"
            value={t.showGrid}
            onChange={v => setTweak('showGrid', v)}
          />
          <TweakToggle
            label="Mostrar folio en footer"
            value={t.showFolio}
            onChange={v => setTweak('showFolio', v)}
          />
        </TweakSection>

        <TweakSection label="Tipografía display">
          <TweakRadio
            label="Familia titulares"
            value={t.displayFont}
            onChange={v => setTweak('displayFont', v)}
            options={[
              { value: 'Montserrat', label: 'Montserrat' },
              { value: 'Raleway', label: 'Raleway' },
              { value: 'Archivo', label: 'Archivo' },
            ]}
          />
        </TweakSection>

        <TweakSection label="Portada">
          <TweakRadio
            label="Tratamiento"
            value={t.coverStyle}
            onChange={v => setTweak('coverStyle', v)}
            options={[
              { value: 'solid', label: 'Sólido' },
              { value: 'pattern', label: 'Trama puntos' },
            ]}
          />
        </TweakSection>

        <TweakSection label="Saltar a sección">
          <div style={{ display: 'grid', gap: 6 }}>
            {[
              ['Portada', 0],
              ['Contacto', 1],
              ['Índice', 2],
              ['Fibras de Acero', 3],
              ['Zacates', 8],
              ['Cotonetes Bambú', 11],
              ['Cierre', 14],
            ].map(([name, i]) => (
              <button key={name} onClick={() => setIdx(i)} style={{
                padding: '8px 12px', textAlign: 'left',
                background: idx === i ? 'rgba(46,139,122,0.15)' : 'transparent',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'inherit', borderRadius: 6, cursor: 'pointer',
                fontFamily: 'DM Sans, sans-serif', fontSize: 12.5,
              }}>{name}</button>
            ))}
          </div>
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

// Apply pattern toggle to cover via CSS variable
function CoverStyleEffect({ value }) {
  useEffect(() => {
    const id = '__cover-style';
    let s = document.getElementById(id);
    if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
    s.textContent = value === 'pattern'
      ? `.cover-pattern { opacity: 0.18 !important; }`
      : `.cover-pattern { opacity: 0 !important; }`;
  }, [value]);
  return null;
}

// Hide footer folio when toggled off
function FolioEffect({ show }) {
  useEffect(() => {
    const id = '__folio-style';
    let s = document.getElementById(id);
    if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
    s.textContent = !show ? `.page-footer span:last-child { visibility: hidden; }` : '';
  }, [show]);
  return null;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
