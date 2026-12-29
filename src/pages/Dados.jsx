import { Link } from 'react-router-dom'
import { Cloud, Fuel, FileText, Zap, ArrowRight, ArrowLeft, Database, BarChart2, ShieldAlert, TrendingUp, Pill, Landmark } from 'lucide-react'
import CopyForLlm from '../components/CopyForLlm'

const CATEGORIES = [
  {
    slug: 'tempo',
    icon: Cloud,
    color: '#3B82F6',
    bg: '#EFF6FF',
    title: 'Meteorologia',
    subtitle: 'Que tempo vai fazer?',
    description: 'Previsões meteorológicas para as principais cidades portuguesas. Dados oficiais do IPMA, actualizados a cada 6 horas.',
    badge: 'LIVE',
    badgeColor: '#10B981',
    path: '/dados/tempo'
  },
  {
    slug: 'combustivel',
    icon: Fuel,
    color: '#F59E0B',
    bg: '#FFFBEB',
    title: 'Combustíveis',
    subtitle: 'Quanto custa abastecer hoje?',
    description: 'Preços actuais de combustíveis em postos de todo o país. Dados da DGEG actualizados diariamente.',
    badge: 'LIVE',
    badgeColor: '#10B981',
    path: '/dados/combustivel'
  },
  {
    slug: 'carregamento-eletrico',
    icon: Zap,
    color: '#10B981',
    bg: '#ECFDF5',
    title: 'Carregamento Eléctrico',
    subtitle: 'Quanto custa carregar o carro?',
    description: 'Tarifas actuais dos principais operadores de carregamento para veículos eléctricos em Portugal.',
    badge: 'LIVE',
    badgeColor: '#10B981',
    path: '/dados/carregamento-eletrico'
  },
  {
    slug: 'contratos-publicos',
    icon: FileText,
    color: '#8B5CF6',
    bg: '#F5F3FF',
    title: 'Contratos Públicos',
    subtitle: 'Como o Estado gasta o teu dinheiro',
    description: 'Contratos públicos do portal BASE.gov.pt. Ajustes directos e concursos públicos actualizados diariamente.',
    badge: 'LIVE',
    badgeColor: '#10B981',
    path: '/dados/contratos-publicos'
  },
  {
    slug: 'estatisticas',
    icon: BarChart2,
    color: '#6366F1',
    bg: '#EEF2FF',
    title: 'Estatísticas de Portugal',
    subtitle: 'Números que definem o país',
    description: 'Indicadores económicos e demográficos oficiais: população, PIB, desemprego, inflação e mais. Via Eurostat, série histórica desde 1960.',
    badge: 'NOVO',
    badgeColor: '#16A34A',
    path: '/dados/estatisticas'
  },
  {
    slug: 'protecao-civil',
    icon: ShieldAlert,
    color: '#DC2626',
    bg: '#FEF2F2',
    title: 'Proteção Civil',
    subtitle: 'Ocorrências activas em Portugal',
    description: 'Incêndios, inundações e operações de socorro da ANEPC em tempo real. Actualizado a cada 5 minutos via fogos.pt.',
    badge: '🔴 LIVE',
    badgeColor: '#DC2626',
    path: '/dados/protecao-civil'
  },
  {
    slug: 'taxas-juro',
    icon: TrendingUp,
    color: '#1D4ED8',
    bg: '#EFF6FF',
    title: 'Taxas de Juro',
    subtitle: 'BCE, €STR e crédito em Portugal',
    description: 'Taxas BCE (MRO, depósito, cedência marginal), €STR, TBA do BdP e taxas de crédito à habitação, consumo e depósitos em Portugal.',
    badge: 'NOVO',
    badgeColor: '#1D4ED8',
    path: '/dados/taxas-juro'
  },
  {
    slug: 'geo',
    emoji: '🗺️',
    color: '#6366F1',
    bg: '#EEF2FF',
    title: 'Dados Geográficos',
    subtitle: 'Distritos, municípios e códigos postais',
    description: 'Distritos, municípios, freguesias e códigos postais de Portugal.',
    badge: 'Novo',
    badgeColor: '#6366F1',
    source: 'DGT — CAOP',
    path: '/dados/geo'
  },
  {
    slug: 'farmacias',
    icon: Pill,
    color: '#0D9488',
    bg: '#F0FDFA',
    title: 'Farmácias de Serviço',
    subtitle: 'Quem está de serviço hoje?',
    description: 'Catálogo nacional de farmácias e farmácias de serviço do dia em Portugal.',
    badge: 'LIVE',
    badgeColor: '#10B981',
    source: 'Infarmed / Linha 1400',
    path: '/dados/farmacias'
  },
  {
    slug: 'fundos-eu',
    icon: Landmark,
    color: '#1D4ED8',
    bg: '#EFF6FF',
    title: 'Fundos Europeus',
    subtitle: 'Quem recebeu fundos da UE?',
    description: 'Beneficiários e projectos de Portugal 2020, REACT-EU, MAR 2020, Portugal 2030 e PRR. Listas oficiais da AD&C e da Estrutura de Missão Recuperar Portugal.',
    badge: 'NOVO',
    badgeColor: '#1D4ED8',
    source: 'AD&C / Recuperar Portugal',
    path: '/dados/fundos-eu'
  }
]

export default function Dados() {
  return (
    <div style={{ paddingTop: '5rem', minHeight: '100vh', background: '#FAFAFA' }}>
      {/* Header */}
      <div style={{ background: '#0F172A', padding: '4rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              color: '#64748B', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '1.5rem'
            }}
          >
            <ArrowLeft size={16} />
            Início
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ background: '#16A34A', borderRadius: '0.75rem', padding: '0.625rem', display: 'flex' }}>
              <Database size={24} color="white" />
            </div>
            <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em' }}>
              Dados Abertos
            </h1>
          </div>
          <p style={{ color: '#94A3B8', fontSize: '1.0625rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            Acesso directo a dados públicos portugueses, em formato legível por humanos e máquinas.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <CopyForLlm />
            <a href="/dados.md" style={{ color: '#94A3B8', fontSize: '0.875rem', alignSelf: 'center' }}>dados.md</a>
          </div>
        </div>
      </div>

      {/* Categories grid */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {CATEGORIES.map(cat => {
            const Icon = cat.icon
            return (
              <Link
                key={cat.slug}
                to={cat.path}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="card"
                  style={{
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'transform 0.15s, box-shadow 0.15s',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = ''
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div style={{ background: cat.bg, borderRadius: '0.75rem', padding: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {Icon ? <Icon size={24} color={cat.color} /> : <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{cat.emoji}</span>}
                    </div>
                    <span style={{
                      background: cat.badge === 'LIVE' ? '#ECFDF5' : '#F1F5F9',
                      color: cat.badgeColor,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.25rem 0.625rem',
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      {cat.badge === 'LIVE' && <span style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: '#10B981',
                        animation: 'pulse 2s infinite'
                      }} />}
                      {cat.badge}
                    </span>
                  </div>
                  <h2 style={{ fontWeight: 700, fontSize: '1.125rem', color: '#0F172A', marginBottom: '0.25rem' }}>
                    {cat.title}
                  </h2>
                  <p style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: '1rem' }}>
                    {cat.subtitle}
                  </p>
                  <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {cat.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: '#16A34A', fontSize: '0.9rem', fontWeight: 600 }}>
                    Ver dados
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* API note */}
        <div style={{
          marginTop: '3rem', background: '#0F172A', borderRadius: '1rem',
          padding: '1.75rem 2rem', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem'
        }}>
          <div>
            <h3 style={{ color: 'white', fontWeight: 700, marginBottom: '0.25rem' }}>Acesso via API</h3>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>
              Todos estes dados estão disponíveis em JSON via <code style={{ color: '#4ADE80' }}>api.apiaberta.pt</code>
            </p>
          </div>
          <Link
            to="/docs/endpoints"
            className="btn-primary"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}
          >
            Ver endpoints
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}
