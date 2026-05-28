// Category 1 — Fibras de Acero Inoxidable

const FIBRA_COLOR = '#1B4F72';
const FIBRA_FEATURES = [
  'Limpieza profunda',
  'Remueve residuos de grasa pegada',
  'No se oxida',
  'Máxima duración',
  'Resistente a la corrosión',
  'Ideal para: ollas, parrillas, asadores y utensilios de cocina',
];

// Category separator page
const SepFibras = () => (
  <div className="page">
    <div className="cat-sep cat-fibras">
      <div className="watermark"><CrownOutline size={420} color="#ffffff" opacity={0.07} /></div>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.8 }}>Sección 01 — Categoría</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
            <Crown size={20} color="#F5C518" />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.18em', fontSize: 12 }}>ZIROBA</span>
          </div>
        </div>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 14, letterSpacing: '0.08em' }}>04</div>
      </div>

      <div>
        <h1 className="f-display" style={{ fontSize: 96, lineHeight: 0.92, color: 'white', margin: 0, letterSpacing: '-0.025em' }}>
          Fibras<br/>
          <span style={{ color: '#F5C518' }}>de Acero.</span>
        </h1>
        <div style={{ height: 18 }}></div>
        <div style={{ width: 80, height: 2, background: '#F5C518' }}></div>
        <div style={{ height: 18 }}></div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, lineHeight: 1.55, color: 'rgba(255,255,255,0.9)', maxWidth: 520, margin: 0 }}>
          Acero inoxidable de alta resistencia. Tres líneas — Bolsa, Mega y Blister — pensadas para cubrir desde la tiendita de barrio hasta el cliente industrial.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, alignItems: 'end' }}>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1 }}>08</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>Presentaciones</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1 }}>03</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>Líneas</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1 }}>0%</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>Oxidación</div>
        </div>
      </div>
    </div>
  </div>
);

// Hero product page — Fibra Bolsa
const FibraBolsa = () => (
  <PageFrame footerNum="05" category={FIBRA_COLOR}>
    <div className="cat-fibras" style={{ display: 'grid', gridTemplateColumns: '40fr 60fr', gap: 36, height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Photo label="Fibra Bolsa — empaque" aspect="3 / 4" style={{ flex: 1 }} />
        <Photo label="Detalle producto" aspect="3 / 2" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <Eyebrow color={FIBRA_COLOR}>Línea 01 · Bolsa</Eyebrow>
        <h2 className="f-display" style={{ fontSize: 44, lineHeight: 0.98, color: 'var(--ink)', margin: '10px 0 4px' }}>
          Fibra ZIROBA<br/>Bolsa.
        </h2>
        <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.55, marginTop: 8, marginBottom: 20 }}>
          La presentación tradicional. Bolsa sellada con fibras individuales, ideal para mostrador y reventa por unidad.
        </p>

        <div className="cat-line" style={{ background: FIBRA_COLOR, marginBottom: 18 }}></div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 22 }}>
          <div>
            <CodeBadge code="FB-2" color={FIBRA_COLOR} />
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 13, marginTop: 12, color: 'var(--ink)' }}>Contenido Caja Máster</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink)', marginTop: 4 }}>
              <strong>350 bolsas</strong> con <strong>2 fibras</strong> c/u
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
              700 fibras por caja máster
            </div>
          </div>
          <div>
            <CodeBadge code="FB-3" color={FIBRA_COLOR} />
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 13, marginTop: 12, color: 'var(--ink)' }}>Contenido Caja Máster</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink)', marginTop: 4 }}>
              <strong>180 bolsas</strong> con <strong>3 fibras</strong> c/u
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
              540 fibras por caja máster
            </div>
          </div>
        </div>

        <div className="cat-line" style={{ background: 'var(--hair)', marginBottom: 18 }}></div>

        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 12 }}>
          Características de línea
        </div>
        <FeatureList items={FIBRA_FEATURES} color="#C99F0F" />
      </div>
    </div>
  </PageFrame>
);

// Variants page — 2 productos por página (Mega)
const FibraMega = () => {
  const Row = ({ code, content, weight }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '40fr 60fr', gap: 26, alignItems: 'center', padding: '8px 0' }}>
      <Photo label={`Fibra Mega — ${code}`} aspect="4 / 3" />
      <div>
        <CodeBadge code={code} color={FIBRA_COLOR} />
        <h3 className="f-display-bold" style={{ fontSize: 24, color: 'var(--ink)', margin: '12px 0 0' }}>
          Fibra ZIROBA Mega
        </h3>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
          Presentación reforzada · {weight}
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 24 }}>
          <div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>Caja Máster</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: 'var(--ink)', marginTop: 3 }}>{content}</div>
          </div>
          <div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>Aplicación</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: 'var(--ink)', marginTop: 3 }}>Cocina pesada</div>
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <PageFrame footerNum="06" category={FIBRA_COLOR}>
      <div className="cat-fibras" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Eyebrow color={FIBRA_COLOR}>Línea 02 · Mega</Eyebrow>
        <h2 className="f-display" style={{ fontSize: 38, color: 'var(--ink)', margin: '8px 0 4px', lineHeight: 1 }}>
          Fibra ZIROBA Mega.
        </h2>
        <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55, maxWidth: 540, marginTop: 6 }}>
          Más acero, más rendimiento. Para cocinas con uso intensivo, comedores y clientes industriales.
        </p>

        <div className="cat-line" style={{ background: FIBRA_COLOR, margin: '22px 0 8px' }}></div>
        <Row code="FBMG-1" content="190 bolsas con 1 fibra c/u" weight="1 fibra por bolsa" />
        <div className="cat-line" style={{ background: FIBRA_COLOR, margin: '8px 0' }}></div>
        <Row code="FBMG-2" content="130 bolsas con 2 fibras c/u" weight="2 fibras por bolsa" />
        <div className="cat-line" style={{ background: FIBRA_COLOR, margin: '8px 0 22px' }}></div>

        <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, padding: '18px 0', borderTop: '1px solid var(--hair)' }}>
          {FIBRA_FEATURES.slice(0, 6).map((f, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '16px 1fr', gap: 10, alignItems: 'start', fontSize: 12, color: 'var(--ink)', lineHeight: 1.4 }}>
              <CrownBullet color="#C99F0F" /><span>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </PageFrame>
  );
};

// Blister page A — FBL-2 / FBL-3
const FibraBlisterA = () => {
  const Section = ({ code, content, sub }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '40fr 60fr', gap: 26, alignItems: 'center', flex: 1 }}>
      <Photo label={`Blister ${code}`} aspect="4 / 3" />
      <div>
        <CodeBadge code={code} color={FIBRA_COLOR} />
        <h3 className="f-display-bold" style={{ fontSize: 22, color: 'var(--ink)', margin: '12px 0 2px' }}>
          Fibra ZIROBA Blister
        </h3>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--muted)' }}>{sub}</div>
        <div style={{ marginTop: 12 }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>Caja Máster</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: 'var(--ink)', marginTop: 3 }}>{content}</div>
        </div>
      </div>
    </div>
  );
  return (
    <PageFrame footerNum="07" category={FIBRA_COLOR}>
      <div className="cat-fibras" style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 0 }}>
        <Eyebrow color={FIBRA_COLOR}>Línea 03 · Blister</Eyebrow>
        <h2 className="f-display" style={{ fontSize: 38, color: 'var(--ink)', margin: '8px 0 4px', lineHeight: 1 }}>
          Fibra ZIROBA Blister.
        </h2>
        <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55, maxWidth: 540, marginTop: 6, marginBottom: 18 }}>
          Empaque tipo blister: exhibe mejor en anaquel, protege la fibra y comunica calidad al consumidor final.
        </p>

        <div className="cat-line" style={{ background: FIBRA_COLOR }}></div>
        <div style={{ padding: '18px 0' }}><Section code="FBL-2" content="160 blisters con 2 fibras c/u" sub="Pack económico · 2 piezas" /></div>
        <div className="cat-line" style={{ background: FIBRA_COLOR }}></div>
        <div style={{ padding: '18px 0' }}><Section code="FBL-3" content="115 blisters con 3 fibras c/u" sub="Pack familiar · 3 piezas" /></div>
        <div className="cat-line" style={{ background: FIBRA_COLOR }}></div>

        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0 0 0' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--muted)', fontSize: 12 }}>
            <Crown size={16} color="#C99F0F" />
            <span>Disponibilidad inmediata para distribuidores</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <QualitySeal size={64} />
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

// Blister page B — FBL-5 / FBL-12
const FibraBlisterB = () => {
  const Section = ({ code, content, sub, highlight }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '40fr 60fr', gap: 26, alignItems: 'center', flex: 1 }}>
      <Photo label={`Blister ${code}`} aspect="4 / 3" />
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CodeBadge code={code} color={FIBRA_COLOR} />
          {highlight && (
            <span style={{ background: '#F5C518', color: '#2C2C2C', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 10, letterSpacing: '0.14em', padding: '4px 8px', borderRadius: 999 }}>MAYOREO</span>
          )}
        </div>
        <h3 className="f-display-bold" style={{ fontSize: 22, color: 'var(--ink)', margin: '12px 0 2px' }}>
          Fibra ZIROBA Blister
        </h3>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--muted)' }}>{sub}</div>
        <div style={{ marginTop: 12 }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>Caja Máster</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: 'var(--ink)', marginTop: 3 }}>{content}</div>
        </div>
      </div>
    </div>
  );
  return (
    <PageFrame footerNum="08" category={FIBRA_COLOR}>
      <div className="cat-fibras" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Eyebrow color={FIBRA_COLOR}>Línea 03 · Blister — continuación</Eyebrow>
        <h2 className="f-display" style={{ fontSize: 32, color: 'var(--ink)', margin: '8px 0 18px', lineHeight: 1 }}>
          Presentaciones de mayor volumen.
        </h2>

        <div className="cat-line" style={{ background: FIBRA_COLOR }}></div>
        <div style={{ padding: '18px 0' }}><Section code="FBL-5" content="160 blisters con 5 fibras c/u" sub="Pack rendidor · 5 piezas" /></div>
        <div className="cat-line" style={{ background: FIBRA_COLOR }}></div>
        <div style={{ padding: '18px 0' }}><Section code="FBL-12" content="50 blisters con 12 bolsas de 1 fibra c/u" sub="Pack mayoreo · 12 bolsas individuales" highlight /></div>
        <div className="cat-line" style={{ background: FIBRA_COLOR }}></div>

        <div style={{ marginTop: 'auto', padding: '20px 0 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, borderTop: '1px solid var(--hair)' }}>
          <div>
            <Eyebrow color={FIBRA_COLOR}>Tip de venta</Eyebrow>
            <p style={{ fontSize: 12.5, color: 'var(--ink)', lineHeight: 1.55, marginTop: 6 }}>
              El blister FBL-12 funciona como surtido inicial para tienditas que quieren probar la marca: vende por unidad y mantiene mostrador limpio.
            </p>
          </div>
          <div>
            <Eyebrow color={FIBRA_COLOR}>Empaque</Eyebrow>
            <p style={{ fontSize: 12.5, color: 'var(--ink)', lineHeight: 1.55, marginTop: 6 }}>
              Todas las cajas máster cuentan con código de barras, instructivo y datos de contacto para reposición de inventario.
            </p>
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

Object.assign(window, {
  SepFibras, FibraBolsa, FibraMega, FibraBlisterA, FibraBlisterB,
});
