// Shared catalog page primitives

const PageFrame = ({ children, footerNum, category, showFooter = true, style }) => (
  <div className="page" style={style}>
    <div className="page-inner">{children}</div>
    {showFooter && (
      <div className="page-footer" style={{ borderTopColor: category || 'var(--teal)' }}>
        <span className="footer-logo">ZIROBA</span>
        <span style={{ opacity: 0.6 }}>·</span>
        <span>800 19-ZIROBA · 800 94 76 22</span>
        <span className="spacer"></span>
        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: 'var(--ink)' }}>{footerNum}</span>
      </div>
    )}
  </div>
);

const CodeBadge = ({ code, color }) => (
  <span className="code-badge" style={{ background: color }}>{code}</span>
);

const Photo = ({ label, aspect = '1 / 1', style }) => (
  <div className="product-photo" style={{ aspectRatio: aspect, width: '100%', ...style }}>
    <span className="photo-label">{label}</span>
  </div>
);

const FeatureList = ({ items, color }) => (
  <ul className="kfeatures">
    {items.map((it, i) => (
      <li key={i}>
        <CrownBullet color={color || '#C99F0F'} />
        <span>{it}</span>
      </li>
    ))}
  </ul>
);

const Eyebrow = ({ children, color }) => (
  <div className="eyebrow" style={{ color }}>{children}</div>
);

// ============================================================
// PAGE 1 — PORTADA
// ============================================================
const Cover = () => (
  <div className="page">
    <div className="cover">
      <div className="cover-pattern"></div>
      <div className="cover-watermark">
        <CrownOutline size={520} color="#F5C518" opacity={0.07} />
      </div>

      {/* top eyebrow */}
      <div style={{
        position: 'absolute', top: 64, left: 0, right: 0,
        textAlign: 'center', color: 'rgba(249,247,242,0.7)',
        fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.4em',
        textTransform: 'uppercase',
      }}>
        Productos de uso diario · Hecho en México
      </div>

      {/* center logo */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column',
      }}>
        <ZirobaLogo size="xl" color="#F9F7F2" crownColor="#F5C518" />
        <div style={{ height: 36 }}></div>
        <div style={{
          width: 64, height: 2, background: '#F5C518', opacity: 0.9,
        }}></div>
        <div style={{ height: 26 }}></div>
        <div style={{
          fontFamily: 'Montserrat, sans-serif', fontWeight: 300,
          fontStyle: 'italic', fontSize: 26, color: '#F9F7F2',
          letterSpacing: '0.02em',
        }}>La Reina del Hogar</div>
      </div>

      {/* bottom block */}
      <div style={{
        position: 'absolute', bottom: 64, left: 0, right: 0,
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-end', padding: '0 56px',
      }}>
        <div style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: 11, letterSpacing: '0.32em',
          textTransform: 'uppercase', color: 'rgba(249,247,242,0.7)',
        }}>zirobamexico.com</div>
        <div style={{
          fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
          color: '#F5C518', fontSize: 22, letterSpacing: '0.1em',
        }}>
          Catálogo<br/>
          <span style={{ fontWeight: 900, fontSize: 56, color: '#F9F7F2', letterSpacing: '-0.01em' }}>2026</span>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================
// PAGE 2 — CONTRAPORTADA / CONTACTO
// ============================================================
const Contact = () => {
  const Row = ({ Icon, label, lines }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '36px 1fr', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--hair)' }}>
      <div style={{ width: 32, height: 32, borderRadius: 999, border: '1px solid var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={15} color="#2E8B7A" />
      </div>
      <div>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>{label}</div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.5, marginTop: 4 }}>
          {lines.map((l, i) => <div key={i}>{l}</div>)}
        </div>
      </div>
    </div>
  );
  return (
    <PageFrame footerNum="02">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Crown size={36} color="#C99F0F" />
          <div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 22, letterSpacing: '0.14em', color: 'var(--ink)' }}>ZIROBA</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontStyle: 'italic', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.04em' }}>La Reina del Hogar</div>
          </div>
        </div>

        <div style={{ marginTop: 56 }}>
          <Eyebrow color="var(--teal)">Contacto · Atención a distribuidores</Eyebrow>
          <h1 className="f-display" style={{ fontSize: 44, lineHeight: 1.02, color: 'var(--ink)', margin: '14px 0 6px' }}>
            Habla con un<br/>asesor Ziroba.
          </h1>
          <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--muted)', maxWidth: 460, marginTop: 8 }}>
            Estamos a tu disposición de lunes a viernes para levantar tu pedido, resolver dudas técnicas o coordinar envíos a tu zona.
          </p>
        </div>

        <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 36 }}>
          <div>
            <Row Icon={IconPhone} label="Lada sin costo" lines={['800 19-ZIROBA', '800 94 76 22']} />
            <Row Icon={IconPhone} label="Oficina (+52 55)" lines={['7678 9035 · 9036', '7678 9037 · 9038']} />
            <Row Icon={IconWhats} label="WhatsApp" lines={['55 4342 7293', '55 5076 6741', '55 4494 0275']} />
          </div>
          <div>
            <Row Icon={IconMail} label="Email" lines={['ventas@zirobamexico.com']} />
            <Row Icon={IconWeb} label="Web" lines={['www.zirobamexico.com']} />
            <Row Icon={IconFb} label="Facebook" lines={['ZirobaMexico']} />
            <Row Icon={IconPin} label="Dirección" lines={['Vicente Guerrero 58', 'Urbana Ixhuatepec', 'Ecatepec de Morelos 55349, MX']} />
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <QualitySeal />
          <div style={{ textAlign: 'right' }}>
            <div className="eyebrow" style={{ color: 'var(--teal)' }}>Catálogo comercial</div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 32, color: 'var(--ink)', letterSpacing: '-0.01em' }}>2026</div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

// ============================================================
// PAGE 3 — ÍNDICE
// ============================================================
const TOC = () => (
  <PageFrame footerNum="03">
    <Eyebrow color="var(--teal)">Índice</Eyebrow>
    <h1 className="f-display" style={{ fontSize: 56, lineHeight: 1.0, margin: '8px 0 36px', color: 'var(--ink)' }}>
      Contenidos<br/>del catálogo.
    </h1>

    <div style={{ display: 'grid', gap: 0 }}>
      <div className="toc-row cat-fibras">
        <div className="toc-thumb"><span className="photo-label" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', color: 'white', fontFamily: 'DM Mono, monospace', fontSize: 9, padding: '3px 6px', background: 'rgba(0,0,0,0.25)', borderRadius: 3 }}>FIBRA</span></div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.01em' }}>Fibras de Acero Inoxidable</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>Bolsa · Mega · Blister — 8 presentaciones</div>
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'var(--cat-fibras)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Sección 01</div>
        <div className="toc-num">04</div>
      </div>

      <div className="toc-row cat-zacates">
        <div className="toc-thumb"><span className="photo-label" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', color: 'white', fontFamily: 'DM Mono, monospace', fontSize: 9, padding: '3px 6px', background: 'rgba(0,0,0,0.25)', borderRadius: 3 }}>ZACATE</span></div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.01em' }}>Zacate Exfoliante Corporal</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>4 presentaciones · 4 colores</div>
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'var(--cat-zacates)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Sección 02</div>
        <div className="toc-num">11</div>
      </div>

      <div className="toc-row cat-cotonetes">
        <div className="toc-thumb"><span className="photo-label" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', color: 'white', fontFamily: 'DM Mono, monospace', fontSize: 9, padding: '3px 6px', background: 'rgba(0,0,0,0.25)', borderRadius: 3 }}>BAMBÚ</span></div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.01em' }}>Cotonetes de Bambú</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>3 presentaciones · biodegradables</div>
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'var(--cat-cotonetes)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Sección 03</div>
        <div className="toc-num">16</div>
      </div>

      <div className="toc-row">
        <div className="toc-thumb" style={{ background: 'var(--teal)' }}></div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--ink)' }}>Distribuidores en todo México</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>Cobertura nacional · Cierre y contacto</div>
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'var(--teal)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Cierre</div>
        <div className="toc-num" style={{ color: 'var(--teal)' }}>19</div>
      </div>
    </div>

    <div style={{ position: 'absolute', bottom: 16, right: 0, display: 'flex', gap: 10, alignItems: 'center', color: 'var(--muted)', fontFamily: 'DM Sans, sans-serif', fontSize: 11 }}>
      <Crown size={18} color="#C99F0F" />
      <span>Cada sección abre con su color de identidad.</span>
    </div>
  </PageFrame>
);

Object.assign(window, {
  PageFrame, CodeBadge, Photo, FeatureList, Eyebrow,
  Cover, Contact, TOC,
});
