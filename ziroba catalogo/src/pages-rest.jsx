// Category 2 — Zacate Exfoliante  &  Category 3 — Cotonetes de Bambú  &  Closing page

const ZAC_COLOR = '#E07B6A';
const COT_COLOR = '#5D8A5E';

const ZAC_FEATURES = [
  'Para limpieza corporal diaria',
  'Recomendada para todo tipo de piel',
  'Ideal para áreas difíciles de alcanzar',
  'Remueve exceso de células muertas',
  'Alta calidad de materiales',
];

const COT_FEATURES = [
  'Punta 100% algodón',
  'Mango de bambú · biodegradable y compostable',
  'Amigable con el medio ambiente',
  'Para belleza, bebés y hogar',
  'Recomendados para toda la familia',
  'Ideal para limpiar áreas difíciles de alcanzar',
];

// =============================
// SEPARADOR ZACATES
// =============================
const SepZacates = () => (
  <div className="page">
    <div className="cat-sep cat-zacates">
      <div className="watermark"><CrownOutline size={420} color="#ffffff" opacity={0.08} /></div>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.85 }}>Sección 02 — Categoría</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
            <Crown size={20} color="#F5C518" />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.18em', fontSize: 12 }}>ZIROBA</span>
          </div>
        </div>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 14, letterSpacing: '0.08em' }}>11</div>
      </div>

      <div>
        <h1 className="f-display" style={{ fontSize: 96, lineHeight: 0.92, color: 'white', margin: 0, letterSpacing: '-0.025em' }}>
          Zacate<br/>
          <span style={{ color: '#F5C518' }}>Exfoliante.</span>
        </h1>
        <div style={{ height: 18 }}></div>
        <div style={{ width: 80, height: 2, background: '#F5C518' }}></div>
        <div style={{ height: 18 }}></div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, lineHeight: 1.55, color: 'rgba(255,255,255,0.95)', maxWidth: 520, margin: 0 }}>
          Toallas de baño exfoliantes con mezcla de nailon y poliéster. Para áreas difíciles, células muertas y rutinas de cuidado diario.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, alignItems: 'end' }}>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1 }}>04</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>Presentaciones</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1 }}>04</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>Colores</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1, letterSpacing: '-0.02em' }}>1:1</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>1 toalla / empaque</div>
        </div>
      </div>
    </div>
  </div>
);

// Zacate hero page — TECZ-C + colores disponibles
const ZacateHero = () => {
  const Swatch = ({ name, hex }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 22, height: 22, borderRadius: '50%', background: hex, border: '1px solid rgba(0,0,0,0.08)' }}></div>
      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12.5, color: 'var(--ink)' }}>{name}</span>
    </div>
  );
  return (
    <PageFrame footerNum="12" category={ZAC_COLOR}>
      <div className="cat-zacates" style={{ display: 'grid', gridTemplateColumns: '40fr 60fr', gap: 36, height: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Photo label="Zacate Ziroba — caja" aspect="3 / 4" style={{ flex: 1 }} />
          <Photo label="Detalle textura" aspect="3 / 2" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <Eyebrow color={ZAC_COLOR}>Línea 01 · Caja</Eyebrow>
          <h2 className="f-display" style={{ fontSize: 44, lineHeight: 0.98, color: 'var(--ink)', margin: '10px 0 4px' }}>
            Zacate Ziroba<br/>en caja.
          </h2>
          <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.55, marginTop: 8, marginBottom: 20 }}>
            Toalla exfoliante corporal en caja individual. La presentación premium para farmacias y tienda de cuidado personal.
          </p>

          <div className="cat-line" style={{ background: ZAC_COLOR, marginBottom: 18 }}></div>

          <CodeBadge code="TECZ-C" color={ZAC_COLOR} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginTop: 14, marginBottom: 22 }}>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>Caja Máster</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14.5, lineHeight: 1.5, color: 'var(--ink)', marginTop: 4 }}>
                <strong>224 cajas</strong> con <strong>1 toalla</strong> c/u
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>Composición</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14.5, lineHeight: 1.5, color: 'var(--ink)', marginTop: 4 }}>
                60% Nailon<br/>40% Poliéster
              </div>
            </div>
          </div>

          <div className="cat-line" style={{ background: 'var(--hair)', marginBottom: 18 }}></div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 12 }}>Características</div>
              <FeatureList items={ZAC_FEATURES} color="#C99F0F" />
            </div>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 12 }}>Colores disponibles</div>
              <div style={{ display: 'grid', gap: 10 }}>
                <Swatch name="Amarillo" hex="#F5C518" />
                <Swatch name="Rosa" hex="#E89BB0" />
                <Swatch name="Verde limón" hex="#C2D44B" />
                <Swatch name="Azul" hex="#5DA8D6" />
              </div>
              <div style={{ marginTop: 16, padding: 10, background: 'rgba(224,123,106,0.08)', border: '1px solid rgba(224,123,106,0.25)', borderRadius: 6 }}>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: ZAC_COLOR }}>Surtido</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--ink)', marginTop: 4 }}>Pedir mezcla de colores al asesor.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

// Zacate variantes en bolsa — TECZ-B / TECZ-BEC / TECZ-BEL
const ZacateBolsas = () => {
  const Item = ({ code, content, composition, accent }) => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Photo label={code} aspect="1 / 1" />
      <CodeBadge code={code} color={ZAC_COLOR} />
      <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--ink)', lineHeight: 1.15 }}>
        Zacate Ziroba <span style={{ color: ZAC_COLOR }}>{accent}</span>
      </div>
      <div>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>Caja Máster</div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: 'var(--ink)', marginTop: 2 }}>{content}</div>
      </div>
      <div>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>Composición</div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12.5, color: 'var(--ink)', marginTop: 2 }}>{composition}</div>
      </div>
    </div>
  );
  return (
    <PageFrame footerNum="13" category={ZAC_COLOR}>
      <div className="cat-zacates" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Eyebrow color={ZAC_COLOR}>Línea 02 · Bolsa</Eyebrow>
        <h2 className="f-display" style={{ fontSize: 38, color: 'var(--ink)', margin: '8px 0 4px', lineHeight: 1 }}>
          Zacate Ziroba en bolsa.
        </h2>
        <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55, maxWidth: 540, marginTop: 6, marginBottom: 22 }}>
          Tres presentaciones en bolsa para diferentes precios punta y composiciones. Pensadas para alta rotación en mostrador.
        </p>

        <div className="cat-line" style={{ background: ZAC_COLOR }}></div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26, padding: '22px 0' }}>
          <Item code="TECZ-B" content="288 bolsas con 1 toalla c/u" composition="60% Nailon · 40% Poliéster" accent="Bolsa" />
          <Item code="TECZ-BEC" content="300 bolsas con 1 toalla c/u" composition="100% Poliéster" accent="Económico" />
          <Item code="TECZ-BEL" content="288 bolsas con 1 toalla c/u" composition="60% Nailon · 40% Poliéster" accent="Élite" />
        </div>

        <div className="cat-line" style={{ background: ZAC_COLOR }}></div>

        <div style={{ marginTop: 'auto', padding: '22px 0 0', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32 }}>
          <div>
            <Eyebrow color={ZAC_COLOR}>Características de línea</Eyebrow>
            <div style={{ marginTop: 12 }}><FeatureList items={ZAC_FEATURES} color="#C99F0F" /></div>
          </div>
          <div>
            <Eyebrow color={ZAC_COLOR}>Colores</Eyebrow>
            <div style={{ display: 'flex', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
              {[
                ['Amarillo', '#F5C518'],
                ['Rosa', '#E89BB0'],
                ['Verde limón', '#C2D44B'],
                ['Azul', '#5DA8D6'],
              ].map(([n, h]) => (
                <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: h, border: '1px solid rgba(0,0,0,0.08)' }}></div>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10.5, color: 'var(--ink)' }}>{n}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

// =============================
// SEPARADOR COTONETES
// =============================
const SepCotonetes = () => (
  <div className="page">
    <div className="cat-sep cat-cotonetes">
      <div className="watermark"><CrownOutline size={420} color="#ffffff" opacity={0.08} /></div>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.85 }}>Sección 03 — Categoría</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
            <Crown size={20} color="#F5C518" />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.18em', fontSize: 12 }}>ZIROBA</span>
          </div>
        </div>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 14, letterSpacing: '0.08em' }}>16</div>
      </div>

      <div>
        <h1 className="f-display" style={{ fontSize: 96, lineHeight: 0.92, color: 'white', margin: 0, letterSpacing: '-0.025em' }}>
          Cotonetes<br/>
          <span style={{ color: '#F5C518' }}>de Bambú.</span>
        </h1>
        <div style={{ height: 18 }}></div>
        <div style={{ width: 80, height: 2, background: '#F5C518' }}></div>
        <div style={{ height: 18 }}></div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, lineHeight: 1.55, color: 'rgba(255,255,255,0.95)', maxWidth: 520, margin: 0 }}>
          Mango de bambú biodegradable, punta 100% algodón. Una alternativa amable con el planeta para belleza, bebés y hogar.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, alignItems: 'end' }}>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1 }}>03</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>Presentaciones</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1 }}>100%</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>Algodón en punta</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 40, color: '#F5C518', lineHeight: 1 }}>120</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85, marginTop: 4 }}>Paquetes / caja</div>
        </div>
      </div>
    </div>
  </div>
);

// Cotonetes — los 3 productos en una página
const CotonetesPage = () => {
  const Card = ({ code, count, featured }) => (
    <div style={{
      background: 'white',
      border: `1px solid ${featured ? COT_COLOR : 'var(--hair)'}`,
      borderRadius: 10,
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      position: 'relative',
    }}>
      {featured && (
        <div style={{
          position: 'absolute', top: -10, right: 18,
          background: '#F5C518', color: '#2C2C2C',
          fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
          fontSize: 9, letterSpacing: '0.16em', padding: '4px 10px', borderRadius: 999,
        }}>MÁS VENDIDO</div>
      )}
      <Photo label={`Cotonete ${code}`} aspect="4 / 3" />
      <CodeBadge code={code} color={COT_COLOR} />
      <div>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 18, color: 'var(--ink)' }}>
          Cotonetes ZIROBA
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
          Paquete de {count} cotonetes
        </div>
      </div>
      <div style={{ padding: '12px 0', borderTop: '1px solid var(--hair)', borderBottom: '1px solid var(--hair)' }}>
        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>Caja Máster</div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: 'var(--ink)', marginTop: 3 }}>
          <strong>120 paquetes</strong>
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11.5, color: 'var(--muted)', marginTop: 1 }}>
          {count * 120} cotonetes por caja
        </div>
      </div>
      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11.5, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
        <CrownBullet color="#C99F0F" /> Mango biodegradable
      </div>
    </div>
  );
  return (
    <PageFrame footerNum="17" category={COT_COLOR}>
      <div className="cat-cotonetes" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Eyebrow color={COT_COLOR}>Línea Cotonetes · Bambú</Eyebrow>
        <h2 className="f-display" style={{ fontSize: 38, color: 'var(--ink)', margin: '8px 0 4px', lineHeight: 1 }}>
          Tres tamaños, una sola filosofía.
        </h2>
        <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55, maxWidth: 540, marginTop: 6, marginBottom: 22 }}>
          La diferencia está en la cantidad por paquete. Caja máster idéntica para los tres SKUs — 120 paquetes — facilita logística e inventario.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, flex: 1 }}>
          <Card code="310-Z" count={310} />
          <Card code="410-Z" count={410} featured />
          <Card code="510-Z" count={510} />
        </div>
      </div>
    </PageFrame>
  );
};

// Cotonetes características page
const CotonetesFeatures = () => (
  <PageFrame footerNum="18" category={COT_COLOR}>
    <div className="cat-cotonetes" style={{ display: 'grid', gridTemplateColumns: '55fr 45fr', gap: 36, height: '100%' }}>
      <div>
        <Eyebrow color={COT_COLOR}>Por qué bambú</Eyebrow>
        <h2 className="f-display" style={{ fontSize: 40, color: 'var(--ink)', margin: '8px 0 18px', lineHeight: 0.98 }}>
          Un producto que<br/>cuida a tu familia<br/>
          <span style={{ color: COT_COLOR }}>y al planeta.</span>
        </h2>

        <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 22 }}>
          El bambú crece rápido, no requiere pesticidas y se descompone naturalmente. Al sustituir el plástico tradicional del mango, cada paquete reduce su huella sin sacrificar suavidad ni firmeza.
        </p>

        <div className="cat-line" style={{ background: COT_COLOR, marginBottom: 18 }}></div>

        <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 14 }}>
          Características
        </div>
        <FeatureList items={COT_FEATURES} color="#C99F0F" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Photo label="Mango de bambú — detalle" aspect="3 / 4" style={{ flex: 1 }} />
        <div style={{ background: 'rgba(93,138,94,0.08)', border: `1px solid rgba(93,138,94,0.25)`, borderRadius: 8, padding: 18 }}>
          <Eyebrow color={COT_COLOR}>Datos rápidos</Eyebrow>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 12 }}>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 26, color: COT_COLOR, lineHeight: 1 }}>3</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>SKUs en línea</div>
            </div>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 26, color: COT_COLOR, lineHeight: 1 }}>100%</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Algodón en punta</div>
            </div>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 26, color: COT_COLOR, lineHeight: 1 }}>~60d</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Compostaje del mango</div>
            </div>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 26, color: COT_COLOR, lineHeight: 1 }}>0</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Plástico en el mango</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </PageFrame>
);

// =============================
// CIERRE
// =============================
const Cierre = () => (
  <div className="page">
    <div style={{
      position: 'absolute', inset: 0,
      background: 'var(--teal)',
      color: 'var(--cream)',
      padding: '64px 56px 56px',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', left: -120, top: -100, opacity: 0.07 }}>
        <CrownOutline size={520} color="#ffffff" opacity={1} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Crown size={32} color="#F5C518" />
          <div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 20, letterSpacing: '0.16em', color: '#F9F7F2' }}>ZIROBA</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontStyle: 'italic', fontSize: 11, color: 'rgba(249,247,242,0.7)' }}>La Reina del Hogar</div>
          </div>
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(249,247,242,0.7)', letterSpacing: '0.24em', textTransform: 'uppercase' }}>Catálogo 2026</div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
        <Eyebrow color="#F5C518">Cierre</Eyebrow>
        <h1 className="f-display" style={{ fontSize: 84, lineHeight: 0.95, color: '#F9F7F2', margin: '14px 0 0', letterSpacing: '-0.025em' }}>
          Distribuidores<br/>
          en todo<br/>
          <span style={{ color: '#F5C518' }}>México.</span>
        </h1>
        <div style={{ height: 22 }}></div>
        <div style={{ width: 80, height: 2, background: '#F5C518' }}></div>
        <div style={{ height: 22 }}></div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, lineHeight: 1.6, color: 'rgba(249,247,242,0.9)', maxWidth: 460 }}>
          De Tijuana a Mérida, Ziroba se vende en mostradores, tienditas y comedores. Si tu cliente la pide, nosotros la entregamos.
        </p>
      </div>

      <div style={{ position: 'relative', borderTop: '1px solid rgba(245,197,24,0.35)', paddingTop: 26, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F5C518' }}>Lada sin costo</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#F9F7F2', marginTop: 6, lineHeight: 1.5 }}>800 19-ZIROBA<br/>800 94 76 22</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F5C518' }}>WhatsApp</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#F9F7F2', marginTop: 6, lineHeight: 1.5 }}>55 4342 7293<br/>55 5076 6741<br/>55 4494 0275</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F5C518' }}>Email · Web</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#F9F7F2', marginTop: 6, lineHeight: 1.5 }}>ventas@zirobamexico.com<br/>zirobamexico.com</div>
        </div>
        <div>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#F5C518' }}>Oficina</div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#F9F7F2', marginTop: 6, lineHeight: 1.5 }}>Vicente Guerrero 58<br/>Urbana Ixhuatepec<br/>Ecatepec de Morelos 55349</div>
        </div>
      </div>

      <div style={{ position: 'relative', marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(249,247,242,0.6)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>© 2026 Ziroba México · Hecho en México</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 70, height: 70, borderRadius: '50%', border: '1.5px solid #F5C518', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#F5C518', fontFamily: 'Montserrat, sans-serif' }}>
            <div style={{ fontWeight: 900, fontSize: 18, lineHeight: 1 }}>100</div>
            <div style={{ fontWeight: 700, fontSize: 7, letterSpacing: '0.18em', marginTop: 3 }}>CALIDAD</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, {
  SepZacates, ZacateHero, ZacateBolsas,
  SepCotonetes, CotonetesPage, CotonetesFeatures,
  Cierre,
});
