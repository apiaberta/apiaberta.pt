import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, Clock, Landmark, RefreshCw, Search } from 'lucide-react'
import {
  beneficiaryName,
  extractList,
  extractPagination,
  fonteLabel,
  formatCount,
  formatEuro,
  pickFundosEuStats,
  projectTitle,
} from '../lib/fundosEu.js'

const BASE = 'https://api.apiaberta.pt/v1/fundos-eu'
const DOCS_URL = 'https://app.apiaberta.pt/docs/fundos-eu'
const ADC_URL = 'https://dados.gov.pt/datasets/datasets-do-portugal-2020'
const PRR_URL = 'https://dados.gov.pt/datasets/dataset-estrutura-de-missao-prr-projetos-2'
const PAGE_SIZE = 20

function formatDateTime(iso) {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleString('pt-PT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Lisbon',
  })
}

export default function DadosFundosEu() {
  const [statsPayload, setStatsPayload] = useState(null)
  const [projects, setProjects] = useState([])
  const [projectMeta, setProjectMeta] = useState({ total: 0 })
  const [beneficiaries, setBeneficiaries] = useState([])
  const [beneficiaryMeta, setBeneficiaryMeta] = useState({ total: 0 })
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')
  const [fonte, setFonte] = useState('')
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState(null)

  const loadOverview = async () => {
    setLoading(true)
    setError(null)
    try {
      const [statsRes, projectsRes] = await Promise.all([
        fetch(`${BASE}/stats`).then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          return res.json()
        }),
        fetch(`${BASE}/projetos?limit=8`).then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          return res.json()
        }),
      ])
      setStatsPayload(statsRes)
      setProjects(extractList(projectsRes))
      setProjectMeta(extractPagination(projectsRes))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const searchBeneficiaries = async (term, fonteFilter) => {
    const q = String(term || '').trim()
    setSearching(true)
    setError(null)
    try {
      const params = new URLSearchParams({ limit: String(PAGE_SIZE) })
      if (/^\d{9}$/.test(q)) params.set('nif', q)
      else if (q) params.set('nome', q)
      if (fonteFilter) params.set('fonte', fonteFilter)
      const res = await fetch(`${BASE}/beneficiarios?${params}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()
      setBeneficiaries(extractList(json))
      setBeneficiaryMeta(extractPagination(json))
    } catch (err) {
      setError(err.message)
    } finally {
      setSearching(false)
    }
  }

  useEffect(() => { loadOverview() }, [])
  useEffect(() => { searchBeneficiaries('', '') }, [])

  const stats = pickFundosEuStats(statsPayload)
  const lastSync = formatDateTime(stats.atualizadoEm)
  const fontes = useMemo(() => stats.porFonte, [stats.porFonte])

  const statsData = [
    { label: 'Projectos', value: formatCount(stats.projetos), color: '#1D4ED8' },
    { label: 'Entidades', value: formatCount(stats.entidades), color: '#0F766E' },
    { label: 'NIF distintos', value: formatCount(stats.nifsDistintos), color: '#7C3AED' },
    { label: 'Empresas', value: formatCount(stats.empresas), color: '#B45309' },
  ]

  return (
    <div className="pt-16 min-h-screen" style={{ background: '#FAFAFA' }}>
      <div style={{ background: '#0F172A', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <Link
            to="/dados"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              color: '#64748B', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '1.5rem',
            }}
          >
            <ArrowLeft size={16} />
            Dados
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ background: '#1D4ED8', borderRadius: '0.75rem', padding: '0.625rem', display: 'flex' }}>
              <Landmark size={24} color="white" />
            </div>
            <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em' }}>
              Fundos Europeus
            </h1>
          </div>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem' }}>
            Beneficiários e projectos de Portugal 2020, REACT-EU, MAR 2020, Portugal 2030 e PRR.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#93C5FD', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none',
                background: 'rgba(29,78,216,0.15)', border: '1px solid rgba(29,78,216,0.35)',
                borderRadius: '999px', padding: '0.35rem 0.85rem',
              }}
            >
              Documentação da API
            </a>
            {lastSync && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                color: '#94A3B8', fontSize: '0.8rem',
              }}>
                <Clock size={13} />
                Actualizado: {lastSync}
              </span>
            )}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        {error && (
          <div style={{
            background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '0.875rem',
            padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem',
            color: '#DC2626', marginBottom: '1.5rem',
          }}>
            <AlertTriangle size={20} />
            <span>Não foi possível carregar os dados ({error}).</span>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {statsData.map((item) => (
            <div
              key={item.label}
              style={{
                background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
                padding: '1.25rem 1.5rem', textAlign: 'center',
              }}
            >
              {loading ? (
                <div style={{ height: '2rem', background: '#F1F5F9', borderRadius: '0.375rem', marginBottom: '0.5rem' }} />
              ) : (
                <div style={{ fontSize: '1.6rem', fontWeight: 900, color: item.color, marginBottom: '0.25rem' }}>
                  {item.value}
                </div>
              )}
              <div style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600 }}>{item.label}</div>
            </div>
          ))}
        </div>

        {!loading && fontes.length > 0 && (
          <div style={{
            background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
            padding: '1.25rem 1.5rem', marginBottom: '1.5rem', overflowX: 'auto',
          }}>
            <h2 style={{ fontWeight: 700, fontSize: '1rem', color: '#0F172A', margin: '0 0 1rem' }}>
              Totais por fonte
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#64748B' }}>
                  <th style={{ padding: '0.4rem 0.5rem' }}>Fonte</th>
                  <th style={{ padding: '0.4rem 0.5rem' }}>Projectos</th>
                  <th style={{ padding: '0.4rem 0.5rem' }}>NIF distintos</th>
                  <th style={{ padding: '0.4rem 0.5rem' }}>Empresas</th>
                </tr>
              </thead>
              <tbody>
                {fontes.map((row) => (
                  <tr key={row.fonte} style={{ borderTop: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '0.55rem 0.5rem', fontWeight: 600, color: '#0F172A' }}>{fonteLabel(row.fonte)}</td>
                    <td style={{ padding: '0.55rem 0.5rem' }}>{formatCount(row.projetos)}</td>
                    <td style={{ padding: '0.55rem 0.5rem' }}>{formatCount(row.nifs_distintos)}</td>
                    <td style={{ padding: '0.55rem 0.5rem' }}>{formatCount(row.empresas)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ color: '#64748B', fontSize: '0.8rem', margin: '0.85rem 0 0' }}>
              Pessoas singulares anonimizadas: {formatCount(stats.individuosAnonimizados)} participações, só em agregados.
            </p>
          </div>
        )}

        <div style={{
          background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
          padding: '1.5rem', marginBottom: '1.5rem',
        }}>
          <h2 style={{
            fontWeight: 700, fontSize: '1rem', color: '#0F172A', marginBottom: '1rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <Search size={18} color="#1D4ED8" />
            Procurar beneficiário
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSubmitted(query)
              searchBeneficiaries(query, fonte)
            }}
            style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="NIF (9 dígitos) ou nome"
              aria-label="Procurar por NIF ou nome"
              style={{
                flex: '1', minWidth: '220px', padding: '0.625rem 1rem',
                border: '2px solid #E2E8F0', borderRadius: '0.625rem',
                fontSize: '0.95rem', outline: 'none', fontFamily: 'inherit',
              }}
            />
            <select
              value={fonte}
              onChange={(e) => setFonte(e.target.value)}
              aria-label="Filtrar por fonte"
              style={{
                padding: '0.625rem 0.85rem', border: '2px solid #E2E8F0',
                borderRadius: '0.625rem', fontFamily: 'inherit', background: 'white',
              }}
            >
              <option value="">Todas as fontes</option>
              <option value="pt2020">Portugal 2020</option>
              <option value="react-eu">REACT-EU</option>
              <option value="mar2020">MAR 2020</option>
              <option value="pt2030">Portugal 2030</option>
              <option value="prr">PRR</option>
            </select>
            <button
              type="submit"
              disabled={searching}
              style={{
                padding: '0.625rem 1.25rem', background: '#1D4ED8', color: 'white',
                border: 'none', borderRadius: '0.625rem', fontWeight: 700,
                fontSize: '0.9rem', cursor: searching ? 'wait' : 'pointer',
                fontFamily: 'inherit', opacity: searching ? 0.7 : 1,
              }}
            >
              Procurar
            </button>
            <button
              type="button"
              onClick={() => { loadOverview(); searchBeneficiaries(submitted, fonte) }}
              disabled={loading || searching}
              style={{
                padding: '0.625rem 1.25rem', background: 'white', color: '#1D4ED8',
                border: '1px solid #BFDBFE', borderRadius: '0.625rem', fontWeight: 700,
                fontSize: '0.9rem', cursor: loading ? 'wait' : 'pointer',
                fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem',
              }}
            >
              <RefreshCw size={16} style={loading ? { animation: 'spin 1s linear infinite' } : undefined} />
              Actualizar
            </button>
          </form>
          {!searching && (
            <p style={{ color: '#64748B', fontSize: '0.85rem', margin: '0.85rem 0 0' }}>
              {formatCount(beneficiaryMeta.total)} beneficiário{beneficiaryMeta.total === 1 ? '' : 's'}
              {submitted.trim() ? ` para «${submitted.trim()}»` : ''}
            </p>
          )}
        </div>

        {searching && beneficiaries.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#64748B' }}>
            <RefreshCw size={28} style={{ animation: 'spin 1s linear infinite', marginBottom: '0.75rem' }} />
            <p>A carregar beneficiários...</p>
          </div>
        )}

        {!searching && beneficiaries.length === 0 && !error && (
          <div style={{
            background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
            padding: '2.5rem 1.5rem', textAlign: 'center', color: '#64748B', marginBottom: '1.5rem',
          }}>
            Sem resultados para esta pesquisa.
          </div>
        )}

        {beneficiaries.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
            {beneficiaries.map((row) => (
              <article
                key={row.nif || beneficiaryName(row)}
                style={{
                  background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
                  padding: '1rem 1.25rem',
                }}
              >
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>
                  {beneficiaryName(row)}
                </h3>
                <p style={{ margin: '0.3rem 0 0', color: '#64748B', fontSize: '0.85rem' }}>
                  NIF {row.nif || '—'} · {row.tipo || '—'} · {(row.fontes || []).map(fonteLabel).join(', ') || '—'}
                </p>
                <p style={{ margin: '0.3rem 0 0', color: '#475569', fontSize: '0.85rem' }}>
                  {formatCount(row.projetos)} projecto{row.projetos === 1 ? '' : 's'}
                </p>
              </article>
            ))}
          </div>
        )}

        <div style={{
          background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
          padding: '1.25rem 1.5rem', marginBottom: '1.5rem',
        }}>
          <h2 style={{ fontWeight: 700, fontSize: '1rem', color: '#0F172A', margin: '0 0 1rem' }}>
            Projectos recentes na listagem
          </h2>
          {loading && projects.length === 0 ? (
            <p style={{ color: '#64748B' }}>A carregar projectos...</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {projects.map((project) => (
                <article key={project.id} style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.75rem' }}>
                  <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#0F172A' }}>
                    {projectTitle(project)}
                  </h3>
                  <p style={{ margin: '0.25rem 0 0', color: '#64748B', fontSize: '0.82rem' }}>
                    {fonteLabel(project.fonte)} · {project.codigo_operacao || project.id}
                    {project.concelho ? ` · ${project.concelho}` : ''}
                  </p>
                  <p style={{ margin: '0.25rem 0 0', color: '#475569', fontSize: '0.85rem' }}>
                    Aprovado: {formatEuro(project.montante_aprovado)}
                    {project.montante_pago != null ? ` · Pago: ${formatEuro(project.montante_pago)}` : ''}
                  </p>
                </article>
              ))}
            </div>
          )}
          {!loading && (
            <p style={{ color: '#64748B', fontSize: '0.8rem', margin: '0.85rem 0 0' }}>
              {formatCount(projectMeta.total)} projectos no total. A listagem completa está na API.
            </p>
          )}
        </div>

        <div style={{
          background: '#F8FAFC', border: '1px solid #E2E8F0',
          borderRadius: '0.875rem', padding: '1.25rem 1.5rem', marginBottom: '1.5rem',
        }}>
          <p style={{ color: '#475569', fontSize: '0.85rem', margin: '0 0 0.625rem 0' }}>
            <strong>Endpoint de exemplo:</strong>
          </p>
          <code style={{
            display: 'block', color: '#1D4ED8', background: '#EFF6FF',
            padding: '0.5rem 0.875rem', borderRadius: '0.375rem',
            fontSize: '0.85rem', wordBreak: 'break-all', marginBottom: '0.85rem',
          }}>
            GET https://api.apiaberta.pt/v1/fundos-eu/stats
          </code>
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#1D4ED8', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none' }}
          >
            Documentação completa em app.apiaberta.pt/docs/fundos-eu →
          </a>
        </div>

        <div style={{ textAlign: 'center', color: '#94A3B8', fontSize: '0.82rem', lineHeight: 1.7 }}>
          Fontes:{' '}
          <a href={ADC_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#1D4ED8', textDecoration: 'none' }}>
            AD&C
          </a>
          {' '}·{' '}
          <a href={PRR_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#1D4ED8', textDecoration: 'none' }}>
            Estrutura de Missão Recuperar Portugal
          </a>
          <br />
          Listas oficiais em dados.gov.pt · Actualização diária às 04:00 (hora de Lisboa) · Pessoas singulares anonimizadas
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
