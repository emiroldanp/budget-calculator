import { calcTotals } from '../App'

const MARGEN = 0.70

function calcScenario(baseState, costFactor) {
  const scaled = {
    ...baseState,
    f0_consultor_tarifa:  baseState.f0_consultor_tarifa  * costFactor,
    f0_analista_tarifa:   baseState.f0_analista_tarifa   * costFactor,
    f1_inv_tarifa:        baseState.f1_inv_tarifa         * costFactor,
    f1_pres_tarifa:       baseState.f1_pres_tarifa        * costFactor,
    f1_crm_tarifa:        baseState.f1_crm_tarifa         * costFactor,
    f1_int_tarifa:        baseState.f1_int_tarifa         * costFactor,
    f1_mig_tarifa:        baseState.f1_mig_tarifa         * costFactor,
    f1_mat_tarifa:        baseState.f1_mat_tarifa         * costFactor,
    f1_cap_tarifa:        baseState.f1_cap_tarifa         * costFactor,
    f1_sop_tarifa:        baseState.f1_sop_tarifa         * costFactor,
    crm_licencia:         baseState.crm_licencia          * costFactor,
    integracion_mensual:  baseState.integracion_mensual   * costFactor,
    pruebas_mensual:      baseState.pruebas_mensual        * costFactor,
    viaticos:             baseState.viaticos               * costFactor,
    materiales:           baseState.materiales             * costFactor,
  }
  const t = calcTotals(scaled)
  const precio     = t.total * (1 + MARGEN)
  const margenPesos = precio - t.total
  return { total: t.total, precio, margenPesos }
}

export default function TabSensibilidad({ state, totals, fmt }) {
  const optimista = calcScenario(state, 0.80)
  const realista  = {
    total: totals.total,
    precio: totals.total * (1 + MARGEN),
    margenPesos: totals.total * MARGEN,
  }
  const pesimista = calcScenario(state, 1.30)

  const scenarios = [
    { key: 'optimista', title: 'Optimista', desc: 'Costos −20%', badge: '0.80×', data: optimista, varPct: -20 },
    { key: 'realista',  title: 'Realista',  desc: 'Base actual', badge: '1.00×', data: realista,  varPct: 0  },
    { key: 'pesimista', title: 'Pesimista', desc: 'Costos +30%', badge: '1.30×', data: pesimista, varPct: 30 },
  ]

  return (
    <div className="tab-section">

      <div className="scenario-grid">
        {scenarios.map(sc => (
          <div key={sc.key} className={`scenario-card ${sc.key}`}>
            <div className="scenario-title">{sc.title}</div>
            <div className="scenario-desc">{sc.desc}</div>
            <div className="scenario-badge">
              {sc.badge}{sc.varPct !== 0 ? `  ·  ${sc.varPct > 0 ? '+' : ''}${sc.varPct}% vs base` : '  ·  escenario base'}
            </div>

            <div className="scenario-metric">
              <div className="scenario-metric-label">Costo Total</div>
              <div className="scenario-metric-value">{fmt(sc.data.total)}</div>
              {sc.varPct !== 0 && (
                <div className="scenario-metric-delta">
                  {sc.varPct < 0 ? 'Ahorro: ' : 'Incremento: '}
                  {fmt(Math.abs(sc.data.total - realista.total))}
                </div>
              )}
            </div>

            <div className="scenario-metric">
              <div className="scenario-metric-label">Precio Sugerido (70% margen)</div>
              <div className="scenario-metric-value" style={{ fontSize: 22 }}>{fmt(sc.data.precio)}</div>
            </div>

            <div className="scenario-metric">
              <div className="scenario-metric-label">Margen en Pesos</div>
              <div className="scenario-metric-value" style={{ fontSize: 16, color: 'var(--green)' }}>
                {fmt(sc.data.margenPesos)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── TABLA ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/>
              <line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/>
            </svg>
          </div>
          <div>
            <div className="card-title">Tabla Comparativa de Escenarios</div>
            <div className="card-subtitle">Análisis con margen fijo del 70%</div>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Métrica</th>
                <th style={{ textAlign: 'right', color: 'var(--green)' }}>Optimista (−20%)</th>
                <th style={{ textAlign: 'right', color: 'var(--sky-bright)' }}>Realista (base)</th>
                <th style={{ textAlign: 'right', color: 'var(--red)' }}>Pesimista (+30%)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Costo Total',      optimista.total,       realista.total,       pesimista.total],
                ['Precio Sugerido',  optimista.precio,      realista.precio,      pesimista.precio],
                ['Margen en Pesos',  optimista.margenPesos, realista.margenPesos, pesimista.margenPesos],
                ['Variación vs Base', optimista.total - realista.total, 0, pesimista.total - realista.total],
              ].map(([label, opt, real, pes], i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{label}</td>
                  <td className="td-amount" style={{ color: i === 3 ? 'var(--green)' : undefined }}>
                    {i === 3 ? `−${fmt(Math.abs(opt))}` : fmt(opt)}
                  </td>
                  <td className="td-amount">
                    {i === 3 ? '—' : fmt(real)}
                  </td>
                  <td className="td-amount" style={{ color: i === 3 ? 'var(--red)' : undefined }}>
                    {i === 3 ? `+${fmt(Math.abs(pes))}` : fmt(pes)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── METODOLOGÍA ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div>
            <div className="card-title">Metodología del Análisis</div>
          </div>
        </div>
        <div className="method-grid">
          {[
            { title: 'Escenario Optimista',  desc: 'Reducción del 20% en tarifas de RH, costos de software y otros gastos. Aplica cuando hay mayor eficiencia operativa o negociación favorable con proveedores.' },
            { title: 'Escenario Realista',   desc: 'Costos actuales tal como se definieron en la Pestaña 1. Es el escenario base para planificación y presupuestación.' },
            { title: 'Escenario Pesimista',  desc: 'Incremento del 30% en todos los costos. Considera imprevistos, aumento de horas por complejidad adicional, o incrementos de proveedores.' },
            { title: 'Margen Aplicado',      desc: 'Se aplica un margen fijo del 70% sobre el costo total en todos los escenarios. Ajustable en la pestaña de Fijación de Precio.' },
          ].map((item, i) => (
            <div key={i} className="method-box">
              <div className="method-box-title">{item.title}</div>
              <div className="method-box-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
