export default function TabPrecio({ state, totals, onChange, fmt }) {
  const precioConMargen  = totals.total * (1 + state.margen_pct / 100)
  const montoMargen      = precioConMargen - totals.total

  const totalBeneficios = state.roi_ventas + state.roi_eficiencia + state.roi_otros
  const precioValor     = totalBeneficios * (state.roi_precio_pct / 100)
  const roi             = precioValor > 0 ? ((totalBeneficios - precioValor) / precioValor) * 100 : 0

  return (
    <div className="tab-section">

      {/* ── MARKUP ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
            </svg>
          </div>
          <div>
            <div className="card-title">Modelo de Markup</div>
            <div className="card-subtitle">Precio basado en costo + margen de ganancia</div>
          </div>
        </div>

        <div className="info-row">
          <span className="info-row-label">Costo total del proyecto</span>
          <span className="info-row-value gold">{fmt(totals.total)}</span>
        </div>

        <div className="margin-input-row">
          <span className="margin-input-label">Margen de ganancia deseado (%)</span>
          <div className="margin-input-wrap">
            <input type="number" value={state.margen_pct} min="0" max="500"
              onChange={e => onChange('margen_pct', e.target.value)} />
          </div>
        </div>

        <div className="info-row">
          <span className="info-row-label">Monto del margen</span>
          <span className="info-row-value positive">{fmt(montoMargen)}</span>
        </div>

        <div className="precio-hero">
          <div className="precio-hero-formula">
            Precio = Costo × (1 + {state.margen_pct}%)
          </div>
          <div className="precio-hero-value">{fmt(precioConMargen)}</div>
          <div className="precio-hero-sub">Margen sobre costo: {fmt(montoMargen)}</div>
          <div className="margin-pill">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
              <polyline points="17 6 23 6 23 12"/>
            </svg>
            {state.margen_pct}% sobre costo
          </div>
        </div>
      </div>

      {/* ── ROI ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
            </svg>
          </div>
          <div>
            <div className="card-title">Modelo de Valor — ROI</div>
            <div className="card-subtitle">Precio basado en el valor generado para el cliente</div>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: 18 }}>
          <div className="field-group">
            <label className="field-label">Reducción pérdida de ventas anual</label>
            <input type="number" value={state.roi_ventas} min="0"
              onChange={e => onChange('roi_ventas', e.target.value)} />
          </div>
          <div className="field-group">
            <label className="field-label">Ahorro en eficiencia operativa anual</label>
            <input type="number" value={state.roi_eficiencia} min="0"
              onChange={e => onChange('roi_eficiencia', e.target.value)} />
          </div>
          <div className="field-group">
            <label className="field-label">Otros beneficios anuales</label>
            <input type="number" value={state.roi_otros} min="0"
              onChange={e => onChange('roi_otros', e.target.value)} />
          </div>
          <div className="beneficio-total-box">
            <div className="beneficio-total-label">Total Beneficios Anuales</div>
            <div className="beneficio-total-value">{fmt(totalBeneficios)}</div>
          </div>
        </div>

        <div className="margin-input-row">
          <span className="margin-input-label">Tu precio como % del beneficio anual</span>
          <div className="margin-input-wrap">
            <input type="number" value={state.roi_precio_pct} min="0" max="100"
              onChange={e => onChange('roi_precio_pct', e.target.value)} />
          </div>
        </div>

        <div className="grid-2" style={{ marginTop: 18 }}>
          <div className="valor-display-box">
            <div className="valor-display-label">Precio Basado en Valor</div>
            <div className="valor-display-num">{fmt(precioValor)}</div>
            <div className="valor-display-sub">{state.roi_precio_pct}% de {fmt(totalBeneficios)}</div>
          </div>
          <div className="roi-hero-box">
            <div className="roi-hero-label">ROI para el Cliente</div>
            <div className="roi-hero-value">{roi.toFixed(0)}%</div>
            <div className="roi-formula">((Beneficio − Precio) / Precio) × 100</div>
          </div>
        </div>
      </div>

      {/* ── RECOMENDACIÓN ── */}
      <div className="rec-card">
        <div className="rec-grid">
          <div>
            <div className="rec-title">Precio Recomendado</div>
            <div className="rec-price">{fmt(precioConMargen)}</div>
            <div className="rec-desc">
              Basado en markup con {state.margen_pct}% de margen sobre el costo total del proyecto.
              Asegura rentabilidad desde el primer día y es competitivo en el mercado de implementaciones CRM.
            </div>
          </div>
          <div className="rec-secondary">
            <div className="rec-secondary-label">Precio por Valor</div>
            <div className="rec-secondary-value">{fmt(precioValor)}</div>
            <div className="rec-secondary-sub">ROI cliente: {roi.toFixed(0)}%</div>
          </div>
        </div>
        <div className="rec-breakdown">
          <div className="rec-breakdown-item">
            <div className="rec-breakdown-label">Costo Total</div>
            <div className="rec-breakdown-value">{fmt(totals.total)}</div>
          </div>
          <div className="rec-breakdown-item">
            <div className="rec-breakdown-label">Margen ({state.margen_pct}%)</div>
            <div className="rec-breakdown-value">{fmt(montoMargen)}</div>
          </div>
          <div className="rec-breakdown-item">
            <div className="rec-breakdown-label">Precio Final</div>
            <div className="rec-breakdown-value" style={{ color: 'var(--gold-light)' }}>{fmt(precioConMargen)}</div>
          </div>
        </div>
      </div>

    </div>
  )
}
