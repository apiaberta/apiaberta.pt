import { Link } from 'react-router-dom'
import { ArrowLeft, GitCommit, Star, Shield, Zap, Database, ShieldAlert, BarChart2, TrendingUp, Webhook, Code, MapPin, FileText, Cookie, Trash2, Smartphone, Pill, Landmark } from 'lucide-react'

const RELEASES = [
  {
    date: '2027-01-02',
    version: 'Códigos postais',
    tag: 'Alterado',
    tagColor: '#B45309',
    tagBg: '#FFFBEB',
    items: [
      {
        icon: MapPin,
        color: '#B45309',
        title: 'Pesquisa de códigos postais com dados abertos',
        desc: 'GET /v1/geo/postal/search pesquisa ruas pelo nome. GET /v1/geo/postal/:code deixa de usar fonte externa e passa a responder só com dados locais OpenStreetMap e, quando disponível, a Base Nacional de Moradas do INE. A cobertura é parcial e não é a lista oficial dos CTT. Com fields=basic a resposta é a lista leve de ruas. Sem dados locais o código devolve 404. Atribuição: © contribuidores OpenStreetMap, ODbL.',
        endpoints: ['GET /v1/geo/postal/search', 'GET /v1/geo/postal/:code', 'GET /v1/geo/postal/:code?fields=basic']
      }
    ]
  },
  {
    date: '2026-12-29',
    version: 'Fundos Europeus',
    tag: 'Novo',
    tagColor: '#1D4ED8',
    tagBg: '#EFF6FF',
    items: [
      {
        icon: Landmark,
        color: '#1D4ED8',
        title: 'Conector /v1/fundos-eu no site público',
        desc: 'Nova página em /dados/fundos-eu com totais em directo de beneficiários e projectos de Portugal 2020, REACT-EU, MAR 2020, Portugal 2030 e PRR. Pesquisa por NIF ou nome. Pessoas singulares anonimizadas.',
        endpoints: ['GET /v1/fundos-eu/stats', 'GET /v1/fundos-eu/beneficiarios', '/dados/fundos-eu']
      }
    ]
  },
  {
    date: '2026-12-11',
    version: 'Farmácias de Serviço',
    tag: 'Novo',
    tagColor: '#0D9488',
    tagBg: '#F0FDFA',
    items: [
      {
        icon: Pill,
        color: '#0D9488',
        title: 'Conector /v1/farmacias no site público',
        desc: 'Nova página em /dados/farmacias com o catálogo nacional e as farmácias de serviço do dia. Dados em directo de Infarmed e da Linha 1400 / ANF, com pesquisa por município ou nome.',
        endpoints: ['GET /v1/farmacias/servico', 'GET /v1/farmacias/meta', '/dados/farmacias']
      }
    ]
  },
  {
    date: '2026-03-20',
    version: 'Sprint 15 — Legal & RGPD + Mobile UX',
    tag: 'Novo',
    tagColor: '#16A34A',
    tagBg: '#ECFDF5',
    items: [
      {
        icon: Trash2,
        color: '#DC2626',
        title: 'Delete Account com período de graça',
        desc: 'Os developers podem agora solicitar a eliminação da sua conta no Settings. A conta é marcada para eliminação em 30 dias — se fizerem login nesse período, a eliminação é cancelada automaticamente. Cumpre RGPD art. 17 (direito ao esquecimento).',
        endpoints: ['DELETE /v1/auth/account']
      },
      {
        icon: FileText,
        color: '#6366F1',
        title: 'Termos de Uso & Política de Privacidade',
        desc: 'Duas novas páginas em português de Portugal: /termos com as regras de utilização da API (rate limits, uso proibido, isenção de responsabilidade) e /privacidade com política RGPD-compliant (dados recolhidos, finalidade, direitos do utilizador).',
        endpoints: ['/termos', '/privacidade']
      },
      {
        icon: Cookie,
        color: '#F59E0B',
        title: 'Cookie Banner',
        desc: 'Banner discreto no footer a informar sobre cookies essenciais e analytics (Umami). A preferência é guardada em localStorage — aparece apenas uma vez.',
        endpoints: []
      },
      {
        icon: Smartphone,
        color: '#0EA5E9',
        title: 'Playground & Navbar Mobile-friendly',
        desc: 'A página /playground no dev portal tem agora um selector de endpoints colapsável em mobile. A navbar do dev portal passou a ter hamburger menu em ecrãs pequenos.',
        endpoints: ['app.apiaberta.pt/playground']
      },
      {
        icon: Star,
        color: '#10B981',
        title: 'Footer i18n completo',
        desc: 'Todas as strings do footer (dados, idioma, changelog) estão agora traduzidas PT/EN. Links para termos e privacidade adicionados.',
        endpoints: []
      }
    ]
  },
  {
    date: '2026-03-16',
    version: 'Sprint 12 — Webhook Test Delivery + CI/CD site',
    tag: 'Novo',
    tagColor: '#16A34A',
    tagBg: '#ECFDF5',
    items: [
      {
        icon: Webhook,
        color: '#6366F1',
        title: 'Webhook Test Delivery',
        desc: 'Os developers podem agora testar os seus webhooks directamente no dev portal. O botão "Testar" envia uma entrega real ao endpoint configurado (event: test.ping), assinalada com HMAC-SHA256. O resultado aparece imediatamente na UI e fica registado no histórico de entregas.',
        endpoints: ['POST /v1/webhooks/:id/test']
      },
      {
        icon: Zap,
        color: '#F59E0B',
        title: 'CI/CD automático para apiaberta.pt',
        desc: 'O site principal tem agora deploy automático via GitHub Actions. Cada push ao branch main despoleta build Vite + rsync para o VPS. Parity com o dev portal (app.apiaberta.pt) que já tinha CI/CD.',
        endpoints: []
      },
      {
        icon: Shield,
        color: '#0EA5E9',
        title: 'Gateway v0.3.1',
        desc: 'Versão do gateway actualizada para 0.3.1 — reflecte o endpoint /v1/auth/rotate-key adicionado no Sprint 11. Visível em /v1/status.',
        endpoints: ['GET /v1/status']
      }
    ]
  }, 
  {
    date: '2026-03-15',
    version: 'Sprint 11 — Key Rotation + OG Image',
    tag: 'Novo',
    tagColor: '#16A34A',
    tagBg: '#ECFDF5',
    items: [
      {
        icon: Shield,
        color: '#16A34A',
        title: 'API Key Rotation no Dev Portal',
        desc: 'Os developers podem agora rodar a sua API key directamente no dashboard (app.apiaberta.pt). Ao clicar em "Rotate API key", aparece um aviso antes da confirmação — a chave antiga é imediatamente invalidada e a nova revelada. Endpoint: POST /v1/auth/rotate-key.',
        endpoints: ['POST /v1/auth/rotate-key']
      },
      {
        icon: Star,
        color: '#6366F1',
        title: 'OG Image real para partilha social',
        desc: 'Substituído o placeholder 1×1 por uma imagem real 1200×630px. Dark navy com acentos verdes, título em destaque e os 8 endpoints listados. Aparece agora correctamente no Twitter/X, LinkedIn, Discord e WhatsApp ao partilhar apiaberta.pt.',
        endpoints: []
      },
      {
        icon: Zap,
        color: '#F59E0B',
        title: 'Housekeeping: connector-ev .env.example + CI/CD GitHub Actions fixado',
        desc: 'Adicionado .env.example ao connector-ev (era o único que faltava). Secrets de deploy VPS configurados no GitHub Actions — o pipeline app.apiaberta.pt volta a deployar automaticamente em cada push.',
        endpoints: []
      }
    ]
  },
  {
    date: '2026-03-14',
    version: 'Sprint 10 — API Playground',
    tag: 'Novo',
    tagColor: '#16A34A',
    tagBg: '#ECFDF5',
    items: [
      {
        icon: Code,
        color: '#16A34A',
        title: 'Dev Portal — API Playground',
        desc: 'Nova página no dev portal (app.apiaberta.pt/playground) para testar endpoints directamente no browser. Selecciona qualquer um dos 27+ endpoints disponíveis, preenche parâmetros, executa e vê a resposta com syntax highlighting. Inclui comando curl auto-gerado.',
        endpoints: ['app.apiaberta.pt/playground']
      },
      {
        icon: Zap,
        color: '#F59E0B',
        title: 'Fix: apiaberta-contact — LOG_FILE path corrigido',
        desc: 'O serviço de contacto escrevia submissions para /root/... mas corre como utilizador david. Caminho corrigido para /data/apiaberta/apiaberta-contact/submissions.jsonl.',
        endpoints: []
      }
    ]
  },
  {
    date: '2026-03-13',
    version: 'Sprint 9 — Webhooks UI + Novos Eventos',
    tag: 'Novo',
    tagColor: '#16A34A',
    tagBg: '#ECFDF5',
    items: [
      {
        icon: Webhook,
        color: '#6366F1',
        title: 'Dev Portal — Gestão de Webhooks',
        desc: 'Nova página no dev portal (app.apiaberta.pt/webhooks) para gerir subscrições directamente no browser. Criação, listagem, remoção e historial de entregas por webhook — sem código, sem API key manual.',
        endpoints: ['app.apiaberta.pt/webhooks']
      },
      {
        icon: Database,
        color: '#D97706',
        title: 'Dois novos eventos webhook',
        desc: 'O sistema de webhooks passa a suportar 5 eventos: base.contract.new (novo contrato público em BASE.gov.pt) e ev.prices.updated (actualização de preços OMIE no mercado ibérico de electricidade).',
        endpoints: ['base.contract.new', 'ev.prices.updated']
      },
      {
        icon: Zap,
        color: '#16A34A',
        title: 'Housekeeping — connector-geo',
        desc: 'Adicionado package-lock.json ao connector-geo para instalações reproduzíveis. Commitado e sincronizado com GitHub.',
        endpoints: []
      }
    ]
  },
  {
    date: '2026-03-12',
    version: 'Sprint 8 — Geo SDKs + CLI v1.1.0',
    tag: 'Novo',
    tagColor: '#16A34A',
    tagBg: '#ECFDF5',
    items: [
      {
        icon: Code,
        color: '#7C3AED',
        title: 'SDKs v1.2.0 — Suporte Dados Geográficos',
        desc: 'apiaberta-js e apiaberta-py actualizados com métodos completos para o connector-geo. TypeScript definitions actualizadas. 16/16 e 20/20 testes a passar.',
        endpoints: ['geoDistricts() / geo_districts()', 'geoMunicipalities() / geo_municipalities()', 'geoMunicipality() / geo_municipality()', 'geoParishes() / geo_parishes()', 'geoPostal() / geo_postal()']
      },
      {
        icon: Zap,
        color: '#16A34A',
        title: 'CLI v1.1.0 — Novos comandos: geo, bdp-rates, bdp-lending',
        desc: 'Três novos comandos no CLI apiaberta: dados geográficos (distritos, municípios, códigos postais), taxas BCE do Banco de Portugal, e taxas de crédito/depósitos portuguesas.',
        endpoints: ['apiaberta geo [--district=X] [--postal=XXXX-XXX]', 'apiaberta bdp-rates', 'apiaberta bdp-lending']
      },
      {
        icon: Database,
        color: '#DC2626',
        title: 'Fix: connector-geo health endpoint',
        desc: 'O connector-geo registava todas as rotas sob o prefixo /geo (incluindo /health), fazendo com que o gateway reportasse o serviço como "down". Adicionado endpoint /health ao nível raiz. API Aberta volta a reportar status "ok".',
        endpoints: []
      }
    ]
  },
  {
    date: '2026-03-11',
    version: 'Sprint 7 — SDK v1.1.0 + BdP Integration',
    tag: 'Novo',
    tagColor: '#7C3AED',
    tagBg: '#F5F3FF',
    items: [
      {
        icon: Code,
        color: '#7C3AED',
        title: 'SDKs v1.1.0 — Suporte Banco de Portugal',
        desc: 'Tanto o apiaberta-js como o apiaberta-py foram actualizados para incluir os métodos do connector-bdp. Disponíveis nas últimas versões de ambos os SDKs.',
        endpoints: ['bdpRates() / bdp_rates()', 'bdpLendingRates() / bdp_lending_rates()', 'bdpMeta() / bdp_meta()']
      },
      {
        icon: Database,
        color: '#1D4ED8',
        title: 'Housekeeping — Sync VPS ↔ GitHub',
        desc: 'Corrijo paths desactualizados nos ficheiros de ecosystem (/root → /data) em gateway e connector-fuel. Adicionados package-lock.json em connector-ine, connector-anpc e connector-bdp. Criados .gitignore, ecosystem.config.cjs e README.md completo para connector-bdp.',
        endpoints: []
      }
    ]
  },
  {
    date: '2026-03-10',
    version: 'Sprint 6 — Webhooks + Banco de Portugal',
    tag: 'Novo',
    tagColor: '#1D4ED8',
    tagBg: '#EFF6FF',
    items: [
      {
        icon: Webhook,
        color: '#6366F1',
        title: 'Sistema de Webhooks v1',
        desc: 'Os developers podem agora registar endpoints HTTPS para receber notificações em tempo real quando dados mudam. Suporte a 3 eventos: avisos IPMA, actualização de preços de combustível, novos incidentes ANPC. Assinatura HMAC-SHA256 em cada entrega. Retry automático (3 tentativas com backoff).',
        endpoints: ['POST /v1/webhooks', 'GET /v1/webhooks', 'DELETE /v1/webhooks/:id', 'GET /v1/webhooks/:id/deliveries', 'GET /v1/webhooks/events']
      },
      {
        icon: TrendingUp,
        color: '#1D4ED8',
        title: 'connector-bdp — Banco de Portugal',
        desc: 'Novo conector com taxas financeiras do BdP BPstat API: taxas BCE (MRO, facilidade de depósito, cedência marginal), €STR, TBA do BdP, e taxas de crédito habitação, consumo e depósitos a prazo em Portugal. Sincronização diária às 08:00.',
        endpoints: ['/v1/bdp/rates', '/v1/bdp/lending-rates', '/v1/bdp/meta']
      },
      {
        icon: Star,
        color: '#10B981',
        title: 'Gateway v0.3.0',
        desc: '8 connectores activos (+ BdP). Worker de webhooks integrado: polling a cada 5 minutos, entrega a cada 1 minuto. Detecção automática de novos avisos meteorológicos, combustíveis actualizados e novos incidentes de proteção civil.',
        endpoints: ['GET /v1/status — 7 serviços healthy']
      }
    ]
  },
  {
    date: '2026-03-09',
    version: 'Sprint 5 — SDKs & Developer Experience',
    tag: 'Novo',
    tagColor: '#16A34A',
    tagBg: '#F0FDF4',
    items: [
      {
        icon: Code,
        color: '#6366F1',
        title: 'JavaScript SDK — apiaberta-js',
        desc: 'SDK oficial para Node.js e browsers. ESM + CommonJS, TypeScript types incluídos. Cobertura total de endpoints com tratamento de erros e timeout configurável.',
        endpoints: ['npm install apiaberta-js']
      },
      {
        icon: Code,
        color: '#3B82F6',
        title: 'Python SDK — apiaberta-py',
        desc: 'SDK oficial para Python 3.8+. Wrapper completo sobre a API REST com docstrings detalhadas e suporte a variável de ambiente APIABERTA_KEY.',
        endpoints: ['pip install apiaberta']
      },
      {
        icon: Zap,
        color: '#F59E0B',
        title: 'Página de documentação SDK',
        desc: 'Nova página /sdk com exemplos de código interactivos, referência de métodos e selector de linguagem (JavaScript / Python).',
        endpoints: ['/sdk']
      }
    ]
  },

  {
    date: '2026-03-07',
    version: 'Sprint 3 — Crescimento',
    tag: 'Novo',
    tagColor: '#16A34A',
    tagBg: '#F0FDF4',
    items: [
      {
        icon: BarChart2,
        color: '#6366F1',
        title: 'connector-ine — Estatísticas de Portugal',
        desc: 'Indicadores económicos e demográficos via Eurostat: população, PIB, desemprego, inflação, natalidade e mortalidade. Série histórica desde 1960.',
        endpoints: ['/v1/ine/latest', '/v1/ine/stats', '/v1/ine/indicators']
      },
      {
        icon: ShieldAlert,
        color: '#DC2626',
        title: 'connector-anpc — Proteção Civil em tempo real',
        desc: 'Ocorrências activas da ANEPC (incêndios, cheias, operações de socorro) actualizadas a cada 5 minutos via fogos.pt.',
        endpoints: ['/v1/anpc/incidents/active', '/v1/anpc/incidents', '/v1/anpc/summary']
      }
    ]
  },
  {
    date: '2026-03-06',
    version: 'Sprint 2 — Features',
    tag: 'Estável',
    tagColor: '#1D4ED8',
    tagBg: '#EFF6FF',
    items: [
      {
        icon: Database,
        color: '#1D4ED8',
        title: 'Dashboard de usage no Dev Portal',
        desc: 'Gráficos SVG de chamadas por dia e top endpoints. Acessível em app.apiaberta.pt.',
        endpoints: ['/v1/auth/usage']
      },
      {
        icon: Star,
        color: '#8B5CF6',
        title: 'Meta endpoint padronizado',
        desc: 'Todos os connectors expõem /meta com fonte, frequência de actualização e contagem de registos.',
        endpoints: ['/v1/{svc}/meta']
      },
      {
        icon: Database,
        color: '#0891B2',
        title: 'connector-base — sync automático',
        desc: 'Contratos públicos sincronizados diariamente às 03:00 com indexação de texto para pesquisa.',
        endpoints: ['/v1/base/contracts']
      }
    ]
  },
  {
    date: '2026-03-05',
    version: 'Sprint 1 — Solidez',
    tag: 'Estável',
    tagColor: '#1D4ED8',
    tagBg: '#EFF6FF',
    items: [
      {
        icon: Shield,
        color: '#10B981',
        title: 'Security headers + rate limiting por IP',
        desc: 'fastify-helmet em todos os serviços. Rate limit por IP além de por API key.',
        endpoints: []
      },
      {
        icon: Zap,
        color: '#F59E0B',
        title: 'GitHub Actions CI/CD',
        desc: 'Pipeline de CI com testes Playwright para todos os repos principais. Deploy automático a cada push.',
        endpoints: []
      },
      {
        icon: Database,
        color: '#6366F1',
        title: 'connector-base activado',
        desc: 'Contratos públicos do BASE.gov.pt disponíveis em /v1/base/contracts.',
        endpoints: ['/v1/base/contracts']
      }
    ]
  }
]

export default function Changelog() {
  return (
    <div style={{ paddingTop: '5rem', minHeight: '100vh', background: '#FAFAFA' }}>
      {/* Header */}
      <div style={{ background: '#0F172A', padding: '3rem 1.5rem 2.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#64748B', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            <ArrowLeft size={16} /> Início
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ background: '#16A34A', borderRadius: '0.75rem', padding: '0.625rem', display: 'flex' }}>
              <GitCommit size={24} color="white" />
            </div>
            <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em' }}>
              Changelog
            </h1>
          </div>
          <p style={{ color: '#94A3B8', fontSize: '1rem', lineHeight: 1.6 }}>
            O historial de o que mudou na plataforma API Aberta.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        {RELEASES.map((release, i) => (
          <div key={i} style={{ marginBottom: '3rem' }}>
            {/* Release header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ background: release.tagBg, color: release.tagColor, border: `1px solid ${release.tagColor}33`, borderRadius: '2rem', padding: '0.25rem 0.875rem', fontSize: '0.78rem', fontWeight: 700 }}>
                {release.tag}
              </div>
              <div>
                <h2 style={{ fontWeight: 800, fontSize: '1.15rem', color: '#0F172A', margin: 0 }}>
                  {release.version}
                </h2>
                <time style={{ color: '#64748B', fontSize: '0.82rem' }}>{release.date}</time>
              </div>
            </div>

            {/* Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', paddingLeft: '0.5rem', borderLeft: '2px solid #E2E8F0' }}>
              {release.items.map((item, j) => {
                const Icon = item.icon
                return (
                  <div key={j} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem', padding: '1.25rem 1.5rem', marginLeft: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem' }}>
                      <div style={{ background: `${item.color}15`, borderRadius: '0.5rem', padding: '0.5rem', display: 'flex', flexShrink: 0 }}>
                        <Icon size={16} color={item.color} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.95rem', marginBottom: '0.35rem' }}>
                          {item.title}
                        </div>
                        <div style={{ color: '#64748B', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: item.endpoints.length ? '0.75rem' : 0 }}>
                          {item.desc}
                        </div>
                        {item.endpoints.length > 0 && (
                          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                            {item.endpoints.map(ep => (
                              <code key={ep} style={{ background: '#F1F5F9', color: '#475569', borderRadius: '0.35rem', padding: '0.15rem 0.5rem', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                                {ep}
                              </code>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {/* Footer */}
        <div style={{ textAlign: 'center', color: '#94A3B8', fontSize: '0.85rem', paddingTop: '2rem', borderTop: '1px solid #E2E8F0' }}>
          Código aberto em{' '}
          <a href="https://github.com/apiaberta" style={{ color: '#6366F1', textDecoration: 'none' }}>github.com/apiaberta</a>
        </div>
      </div>
    </div>
  )
}
