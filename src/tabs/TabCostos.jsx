const CRM_OPTIONS = [
  { label: 'HubSpot Starter — $54,000/año',      value: 54000  },
  { label: 'HubSpot Professional — $90,000/año', value: 90000  },
  { label: 'Zoho — $30,000/año',                 value: 30000  },
  { label: 'Pipedrive — $42,000/año',            value: 42000  },
  { label: 'Salesforce — $120,000/año',          value: 120000 },
]

function InputRow({ label, horasField, tarifaField, horas, tarifa, total, onChange, fmt }) {
  return (
    <div className="input-row">
      <span className="input-label">{label}</span>
      <input type="number" value={horas}  min="0" onChange={e => onChange(horasField,  e.target.value)} />
      <input type="number" value={tarifa} min="0" onChange={e => onChange(tarifaField, e.target.value)} />
      <div className="total-display">{fmt(total)}</div>
    </div>
  )
}

const PhaseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
)

const SoftwareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
)

const ExpenseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
  </svg>
)

export default function TabCostos({ state, totals, onChange, fmt }) {
  return (
    <div className="tab-section">

      {/* ── FASE 0 ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap"><PhaseIcon /></div>
          <div>
            <div className="card-title">Fase 0 — Descubrimiento</div>
            <div className="card-subtitle">Recursos Humanos</div>
          </div>
        </div>

        <div className="col-headers">
          <div className="col-header-label">Recurso</div>
          <div className="col-header-label" style={{ textAlign: 'center' }}>Horas</div>
          <div className="col-header-label" style={{ textAlign: 'center' }}>Tarifa / h</div>
          <div className="col-header-label" style={{ textAlign: 'right' }}>Total</div>
        </div>

        <InputRow label="Consultor Senior"
          horasField="f0_consultor_horas" tarifaField="f0_consultor_tarifa"
          horas={state.f0_consultor_horas} tarifa={state.f0_consultor_tarifa}
          total={totals.f0_consultor} onChange={onChange} fmt={fmt} />
        <InputRow label="Analista Técnico"
          horasField="f0_analista_horas" tarifaField="f0_analista_tarifa"
          horas={state.f0_analista_horas} tarifa={state.f0_analista_tarifa}
          total={totals.f0_analista} onChange={onChange} fmt={fmt} />

        <div className="subtotal-row">
          <span className="subtotal-label">Subtotal Fase 0</span>
          <span className="subtotal-value">{fmt(totals.subtotal_f0)}</span>
        </div>
      </div>

      {/* ── FASE 1 ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap"><PhaseIcon /></div>
          <div>
            <div className="card-title">Fase 1 — Implementación CRM</div>
            <div className="card-subtitle">Recursos Humanos</div>
          </div>
        </div>

        <div className="col-headers">
          <div className="col-header-label">Recurso</div>
          <div className="col-header-label" style={{ textAlign: 'center' }}>Horas</div>
          <div className="col-header-label" style={{ textAlign: 'center' }}>Tarifa / h</div>
          <div className="col-header-label" style={{ textAlign: 'right' }}>Total</div>
        </div>

        <div className="phase-badge">1.1 — Selección</div>
        <InputRow label="Investigación y Análisis"
          horasField="f1_inv_horas" tarifaField="f1_inv_tarifa"
          horas={state.f1_inv_horas} tarifa={state.f1_inv_tarifa}
          total={totals.f1_inv} onChange={onChange} fmt={fmt} />
        <InputRow label="Preparación de Presentación"
          horasField="f1_pres_horas" tarifaField="f1_pres_tarifa"
          horas={state.f1_pres_horas} tarifa={state.f1_pres_tarifa}
          total={totals.f1_pres} onChange={onChange} fmt={fmt} />

        <div className="phase-badge">1.2 — Configuración</div>
        <InputRow label="Configuración CRM"
          horasField="f1_crm_horas" tarifaField="f1_crm_tarifa"
          horas={state.f1_crm_horas} tarifa={state.f1_crm_tarifa}
          total={totals.f1_crm} onChange={onChange} fmt={fmt} />
        <InputRow label="Desarrollo de Integraciones"
          horasField="f1_int_horas" tarifaField="f1_int_tarifa"
          horas={state.f1_int_horas} tarifa={state.f1_int_tarifa}
          total={totals.f1_int} onChange={onChange} fmt={fmt} />
        <InputRow label="Migración de Datos"
          horasField="f1_mig_horas" tarifaField="f1_mig_tarifa"
          horas={state.f1_mig_horas} tarifa={state.f1_mig_tarifa}
          total={totals.f1_mig} onChange={onChange} fmt={fmt} />

        <div className="phase-badge">1.3 — Capacitación</div>
        <InputRow label="Creación de Materiales"
          horasField="f1_mat_horas" tarifaField="f1_mat_tarifa"
          horas={state.f1_mat_horas} tarifa={state.f1_mat_tarifa}
          total={totals.f1_mat} onChange={onChange} fmt={fmt} />
        <InputRow label="Capacitaciones Presenciales"
          horasField="f1_cap_horas" tarifaField="f1_cap_tarifa"
          horas={state.f1_cap_horas} tarifa={state.f1_cap_tarifa}
          total={totals.f1_cap} onChange={onChange} fmt={fmt} />
        <InputRow label="Soporte Post-Lanzamiento"
          horasField="f1_sop_horas" tarifaField="f1_sop_tarifa"
          horas={state.f1_sop_horas} tarifa={state.f1_sop_tarifa}
          total={totals.f1_sop} onChange={onChange} fmt={fmt} />

        <div className="subtotal-row">
          <span className="subtotal-label">Subtotal Fase 1 RH</span>
          <span className="subtotal-value">{fmt(totals.subtotal_f1)}</span>
        </div>
      </div>

      {/* ── SOFTWARE ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap"><SoftwareIcon /></div>
          <div>
            <div className="card-title">Software y Licencias</div>
            <div className="card-subtitle">Año 1</div>
          </div>
        </div>

        <div className="sw-row">
          <span className="input-label">CRM Licencias</span>
          <select value={state.crm_licencia} onChange={e => onChange('crm_licencia', e.target.value)}>
            {CRM_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <div className="total-display">{fmt(totals.sw_crm)}</div>
        </div>

        <div className="sw-row">
          <span className="input-label">Herramientas de Integración</span>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="number" value={state.integracion_mensual} min="0"
              onChange={e => onChange('integracion_mensual', e.target.value)} />
            <span className="sw-multiplier">× 12</span>
          </div>
          <div className="total-display">{fmt(totals.sw_int)}</div>
        </div>

        <div className="sw-row">
          <span className="input-label">Ambiente de Pruebas</span>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="number" value={state.pruebas_mensual} min="0"
              onChange={e => onChange('pruebas_mensual', e.target.value)} />
            <input type="number" value={state.pruebas_meses} min="0"
              onChange={e => onChange('pruebas_meses', e.target.value)} />
          </div>
          <div className="total-display">{fmt(totals.sw_pruebas)}</div>
        </div>

        <div className="subtotal-row">
          <span className="subtotal-label">Subtotal Software</span>
          <span className="subtotal-value">{fmt(totals.subtotal_sw)}</span>
        </div>
      </div>

      {/* ── OTROS GASTOS ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap"><ExpenseIcon /></div>
          <div>
            <div className="card-title">Otros Gastos</div>
            <div className="card-subtitle">Viáticos, materiales y contingencia</div>
          </div>
        </div>

        <div className="sw-row">
          <span className="input-label">Viáticos</span>
          <input type="number" value={state.viaticos} min="0"
            onChange={e => onChange('viaticos', e.target.value)} />
          <div className="total-display">{fmt(state.viaticos)}</div>
        </div>
        <div className="sw-row">
          <span className="input-label">Materiales</span>
          <input type="number" value={state.materiales} min="0"
            onChange={e => onChange('materiales', e.target.value)} />
          <div className="total-display">{fmt(state.materiales)}</div>
        </div>
        <div className="sw-row">
          <span className="input-label">Contingencia (%)</span>
          <input type="number" value={state.contingencia_pct} min="0" max="100"
            onChange={e => onChange('contingencia_pct', e.target.value)} />
          <div className="total-display">{fmt(totals.contingencia)}</div>
        </div>

        <div className="subtotal-row">
          <span className="subtotal-label">Subtotal Otros + Contingencia</span>
          <span className="subtotal-value">{fmt(totals.subtotal_otros)}</span>
        </div>
      </div>

      {/* ── GRAND TOTAL ── */}
      <div className="grand-cost-card">
        <div className="gct-label">Costo Total del Proyecto</div>
        <div className="gct-value">{fmt(totals.total)}</div>
        <div className="gct-breakdown">
          <div className="gct-item">
            <div className="gct-item-label">Recursos Humanos</div>
            <div className="gct-item-value">{fmt(totals.total_rh)}</div>
          </div>
          <div className="gct-item">
            <div className="gct-item-label">Software y Licencias</div>
            <div className="gct-item-value">{fmt(totals.subtotal_sw)}</div>
          </div>
          <div className="gct-item">
            <div className="gct-item-label">Otros + Contingencia</div>
            <div className="gct-item-value">{fmt(totals.subtotal_otros)}</div>
          </div>
        </div>
      </div>

    </div>
  )
}
