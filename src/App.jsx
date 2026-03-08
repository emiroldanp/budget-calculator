import { useState, useCallback } from 'react'
import './App.css'
import TabCostos from './tabs/TabCostos'
import TabPrecio from './tabs/TabPrecio'
import TabPropuesta from './tabs/TabPropuesta'
import TabSensibilidad from './tabs/TabSensibilidad'

const USD_RATE = 17.5

const TABS = [
  { id: 'costos',       label: 'Costos Internos',        step: '01' },
  { id: 'precio',       label: 'Fijación de Precio',     step: '02' },
  { id: 'propuesta',    label: 'Propuesta al Cliente',   step: '03' },
  { id: 'sensibilidad', label: 'Análisis de Sensibilidad', step: '04' },
]

export const DEFAULT_STATE = {
  f0_consultor_horas: 100,
  f0_consultor_tarifa: 1000,
  f0_analista_horas: 50,
  f0_analista_tarifa: 600,

  f1_inv_horas: 50,
  f1_inv_tarifa: 1000,
  f1_pres_horas: 25,
  f1_pres_tarifa: 1000,

  f1_crm_horas: 100,
  f1_crm_tarifa: 1000,
  f1_int_horas: 80,
  f1_int_tarifa: 800,
  f1_mig_horas: 50,
  f1_mig_tarifa: 800,

  f1_mat_horas: 50,
  f1_mat_tarifa: 800,
  f1_cap_horas: 60,
  f1_cap_tarifa: 1000,
  f1_sop_horas: 70,
  f1_sop_tarifa: 800,

  crm_licencia: 90000,
  integracion_mensual: 100,
  pruebas_mensual: 200,
  pruebas_meses: 3,

  viaticos: 15000,
  materiales: 5000,
  contingencia_pct: 15,

  margen_pct: 70,

  roi_ventas: 7500000,
  roi_eficiencia: 500000,
  roi_otros: 200000,
  roi_precio_pct: 25,
}

export function calcTotals(s) {
  const f0_consultor = s.f0_consultor_horas * s.f0_consultor_tarifa
  const f0_analista  = s.f0_analista_horas  * s.f0_analista_tarifa
  const subtotal_f0  = f0_consultor + f0_analista

  const f1_inv  = s.f1_inv_horas  * s.f1_inv_tarifa
  const f1_pres = s.f1_pres_horas * s.f1_pres_tarifa
  const f1_crm  = s.f1_crm_horas  * s.f1_crm_tarifa
  const f1_int  = s.f1_int_horas  * s.f1_int_tarifa
  const f1_mig  = s.f1_mig_horas  * s.f1_mig_tarifa
  const f1_mat  = s.f1_mat_horas  * s.f1_mat_tarifa
  const f1_cap  = s.f1_cap_horas  * s.f1_cap_tarifa
  const f1_sop  = s.f1_sop_horas  * s.f1_sop_tarifa
  const subtotal_f1 = f1_inv + f1_pres + f1_crm + f1_int + f1_mig + f1_mat + f1_cap + f1_sop

  const total_rh = subtotal_f0 + subtotal_f1

  const sw_crm    = Number(s.crm_licencia)
  const sw_int    = s.integracion_mensual * 12
  const sw_pruebas = s.pruebas_mensual * s.pruebas_meses
  const subtotal_sw = sw_crm + sw_int + sw_pruebas

  const base_contingencia = total_rh + subtotal_sw + s.viaticos + s.materiales
  const contingencia  = base_contingencia * (s.contingencia_pct / 100)
  const subtotal_otros = s.viaticos + s.materiales + contingencia

  const total = total_rh + subtotal_sw + subtotal_otros

  return {
    f0_consultor, f0_analista, subtotal_f0,
    f1_inv, f1_pres, f1_crm, f1_int, f1_mig, f1_mat, f1_cap, f1_sop, subtotal_f1,
    total_rh,
    sw_crm, sw_int, sw_pruebas, subtotal_sw,
    contingencia, subtotal_otros,
    total,
  }
}

/* ─── Icons ─── */
function IconChart() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  )
}

function IconDownload() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  )
}

function IconDoc() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  )
}

export default function App() {
  const [activeTab, setActiveTab]   = useState('costos')
  const [currency, setCurrency]     = useState('MXN')
  const [state, setState]           = useState(DEFAULT_STATE)
  const [showSummary, setShowSummary] = useState(false)

  const totals = calcTotals(state)

  const handleChange = useCallback((field, value) => {
    setState(prev => ({ ...prev, [field]: Number(value) }))
  }, [])

  const fmt = useCallback((val) => {
    const v = currency === 'USD' ? val / USD_RATE : val
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(v)
  }, [currency])

  return (
    <div className="app-shell">

      {/* ══════════ SIDEBAR ══════════ */}
      <aside className="sidebar">

        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <div className="logo-mark">
              <IconChart />
            </div>
            <div>
              <div className="logo-text">Presupuestos</div>
              <div className="logo-sub">Synergy Tech MX</div>
            </div>
          </div>
          <div className="currency-toggle">
            <button className={`toggle-btn ${currency === 'MXN' ? 'active' : ''}`} onClick={() => setCurrency('MXN')}>MXN</button>
            <button className={`toggle-btn ${currency === 'USD' ? 'active' : ''}`} onClick={() => setCurrency('USD')}>USD</button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="nav-section-label">Secciones</div>
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-step">{tab.step}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-divider" />

        {/* Live Totals */}
        <div className="sidebar-totals">
          <div className="totals-label">Desglose en tiempo real</div>
          <div className="grand-total-number">{fmt(totals.total)}</div>
          <div className="grand-total-caption">Costo total del proyecto</div>
          <div className="total-breakdown">
            <div className="breakdown-row">
              <span className="breakdown-row-label">Recursos Humanos</span>
              <span className="breakdown-row-value">{fmt(totals.total_rh)}</span>
            </div>
            <div className="breakdown-row">
              <span className="breakdown-row-label">Software y Licencias</span>
              <span className="breakdown-row-value">{fmt(totals.subtotal_sw)}</span>
            </div>
            <div className="breakdown-divider" />
            <div className="breakdown-row">
              <span className="breakdown-row-label">Viáticos</span>
              <span className="breakdown-row-value">{fmt(state.viaticos)}</span>
            </div>
            <div className="breakdown-row">
              <span className="breakdown-row-label">Materiales</span>
              <span className="breakdown-row-value">{fmt(state.materiales)}</span>
            </div>
            <div className="breakdown-row">
              <span className="breakdown-row-label">Contingencia ({state.contingencia_pct}%)</span>
              <span className="breakdown-row-value">{fmt(totals.contingencia)}</span>
            </div>
            <div className="breakdown-divider" />
            <div className="breakdown-row">
              <span className="breakdown-row-label">Precio recomendado</span>
              <span className="breakdown-row-value" style={{ color: 'var(--gold-light)' }}>
                {fmt(totals.total * (1 + state.margen_pct / 100))}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="sidebar-actions">
          <button className="btn btn-gold" onClick={() => setShowSummary(true)}>
            <IconDoc /> Generar Propuesta
          </button>
          <button className="btn btn-ghost" onClick={() => window.print()}>
            <IconDownload /> Exportar PDF
          </button>
        </div>
      </aside>

      {/* ══════════ CONTENT ══════════ */}
      <main className="content-area">
        <div className="content-inner">
          {activeTab === 'costos' && (
            <TabCostos state={state} totals={totals} onChange={handleChange} fmt={fmt} />
          )}
          {activeTab === 'precio' && (
            <TabPrecio state={state} totals={totals} onChange={handleChange} fmt={fmt} />
          )}
          {activeTab === 'propuesta' && (
            <TabPropuesta totals={totals} fmt={fmt} state={state} />
          )}
          {activeTab === 'sensibilidad' && (
            <TabSensibilidad state={state} totals={totals} onChange={handleChange} fmt={fmt} />
          )}
        </div>
      </main>

      {/* ══════════ MODAL ══════════ */}
      {showSummary && (
        <div className="modal-overlay" onClick={() => setShowSummary(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Resumen Ejecutivo</h2>
              <button className="modal-close" onClick={() => setShowSummary(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="modal-project-title">Implementación CRM — Synergy Tech MX</div>
              <div className="modal-date">
                {new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>

              <div className="modal-totals-grid">
                <div className="modal-total-item">
                  <div className="modal-total-label">Recursos Humanos</div>
                  <div className="modal-total-value">{fmt(totals.total_rh)}</div>
                </div>
                <div className="modal-total-item">
                  <div className="modal-total-label">Software y Licencias</div>
                  <div className="modal-total-value">{fmt(totals.subtotal_sw)}</div>
                </div>
                <div className="modal-total-item">
                  <div className="modal-total-label">Otros + Contingencia</div>
                  <div className="modal-total-value">{fmt(totals.subtotal_otros)}</div>
                </div>
                <div className="modal-total-item span-2">
                  <div className="modal-total-label">Costo Total del Proyecto</div>
                  <div className="modal-total-value">{fmt(totals.total)}</div>
                </div>
              </div>

              <div className="modal-prices-title">Opciones de precio al cliente</div>
              <div className="modal-price-row">
                <span>Plan Básico (×1.5)</span>
                <span>{fmt(Math.round(totals.total * 1.5 / 1000) * 1000)}</span>
              </div>
              <div className="modal-price-row featured">
                <span>Plan Profesional (×2.0) — Recomendado</span>
                <span>{fmt(Math.round(totals.total * 2.0 / 1000) * 1000)}</span>
              </div>
              <div className="modal-price-row">
                <span>Plan Premium (×2.7)</span>
                <span>{fmt(Math.round(totals.total * 2.7 / 1000) * 1000)}</span>
              </div>

              <div className="modal-note">
                Este presupuesto es estimativo y puede ajustarse según los requerimientos específicos del proyecto. Válido por 30 días a partir de la fecha de emisión.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
