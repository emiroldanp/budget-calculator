const BASICA_FEATURES = [
  'Implementación completa Fase 0 + Fase 1',
  'Configuración CRM estándar',
  'Migración de 25,000 clientes',
  'Capacitación básica al equipo',
  'Soporte 1 mes post-lanzamiento',
  'Licencias CRM año 1',
]

const PROFESIONAL_FEATURES = [
  'Todo lo de Básica incluido',
  'Configuración avanzada personalizada',
  'Automatizaciones adicionales',
  'Capacitación extendida con videos',
  'Soporte 3 meses post-lanzamiento',
  'Dashboards personalizados',
  'Revisiones mensuales',
]

const PREMIUM_FEATURES = [
  'Todo lo de Profesional incluido',
  'CRM Premium (Salesforce / HubSpot Pro)',
  'Soporte 6 meses dedicado',
  'Consultor part-time asignado',
  'Optimizaciones continuas',
  'Análisis avanzado de datos',
  'Integraciones sin costo adicional',
]

const round = n => Math.round(n / 1000) * 1000

export default function TabPropuesta({ totals, fmt }) {
  const basicaPrice      = round(totals.total * 1.5)
  const profesionalPrice = round(totals.total * 2.0)
  const premiumPrice     = round(totals.total * 2.7)

  const profesionalItems = [
    { concepto: 'Recursos Humanos Fase 0',  descripcion: 'Descubrimiento y análisis inicial',             monto: totals.subtotal_f0 },
    { concepto: 'Recursos Humanos Fase 1',  descripcion: 'Selección, configuración y capacitación CRM',   monto: totals.subtotal_f1 },
    { concepto: 'Software y Licencias',     descripcion: 'CRM + herramientas de integración (Año 1)',     monto: totals.subtotal_sw },
    { concepto: 'Viáticos y Materiales',    descripcion: 'Gastos de campo y materiales de capacitación',  monto: totals.viaticos + totals.materiales },
    { concepto: 'Contingencia',             descripcion: 'Reserva sobre base total',                      monto: totals.contingencia },
    { concepto: 'Margen Profesional',       descripcion: 'Ganancia sobre la inversión (Plan ×2.0)',       monto: profesionalPrice - totals.total },
  ]

  return (
    <div className="tab-section">

      {/* ── PRICING CARDS ── */}
      <div className="pricing-grid">
        <div className="plan-card">
          <div className="plan-tier">Básica</div>
          <div className="plan-price-block">
            <div className="plan-price">{fmt(basicaPrice)}</div>
            <div className="plan-multiplier">×1.5 sobre costo</div>
          </div>
          <ul className="plan-features">
            {BASICA_FEATURES.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </div>

        <div className="plan-card featured">
          <div className="plan-tier">Profesional</div>
          <div className="plan-price-block">
            <div className="plan-price">{fmt(profesionalPrice)}</div>
            <div className="plan-multiplier">×2.0 sobre costo</div>
          </div>
          <ul className="plan-features">
            {PROFESIONAL_FEATURES.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </div>

        <div className="plan-card">
          <div className="plan-tier">Premium</div>
          <div className="plan-price-block">
            <div className="plan-price">{fmt(premiumPrice)}</div>
            <div className="plan-multiplier">×2.7 sobre costo</div>
          </div>
          <ul className="plan-features">
            {PREMIUM_FEATURES.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </div>
      </div>

      {/* ── DESGLOSE PROFESIONAL ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </div>
          <div>
            <div className="card-title">Desglose — Plan Profesional</div>
            <div className="card-subtitle">Tabla detallada de la opción recomendada</div>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Concepto</th>
                <th>Descripción</th>
                <th style={{ textAlign: 'right' }}>Monto</th>
              </tr>
            </thead>
            <tbody>
              {profesionalItems.map((item, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.concepto}</td>
                  <td>{item.descripcion}</td>
                  <td className="td-amount">{fmt(item.monto)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={2}>Total Plan Profesional</td>
                <td className="td-amount">{fmt(profesionalPrice)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── COMPARATIVA ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <div>
            <div className="card-title">Comparativa de Planes</div>
            <div className="card-subtitle">Resumen de los tres niveles de servicio</div>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Característica</th>
                <th className="td-center">Básica</th>
                <th className="td-center th-featured">Profesional</th>
                <th className="td-center">Premium</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Precio',                   fmt(basicaPrice), fmt(profesionalPrice), fmt(premiumPrice)],
                ['Multiplicador',            '×1.5', '×2.0', '×2.7'],
                ['Fase 0 + Fase 1',          '✓', '✓', '✓'],
                ['Migración de datos',       '25,000 reg.', '50,000 reg.', 'Ilimitado'],
                ['Capacitación',             'Básica', 'Extendida + videos', 'Completa'],
                ['Soporte post-lanzamiento', '1 mes', '3 meses', '6 meses'],
                ['Dashboards personalizados','—', '✓', '✓'],
                ['Consultor asignado',       '—', 'Parcial', 'Part-time'],
                ['Integraciones adicionales','Costo extra', 'Costo extra', 'Incluidas'],
              ].map(([feat, ...vals], i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{feat}</td>
                  {vals.map((v, j) => (
                    <td key={j} className={`td-center${v === '—' ? ' td-muted' : ''}`}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}
