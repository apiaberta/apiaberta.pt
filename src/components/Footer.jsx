import { Activity, BarChart3, Code2, Github, List } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

export default function Footer() {
  const { t } = useLanguage()

  const dadosLinks = [
    { key: 'fuel', path: '/dados/combustivel' },
    { key: 'weather', path: '/dados/tempo' },
    { key: 'ev', path: '/dados/ev' },
    { key: 'contracts', path: '/dados/contratos-publicos' },
    { key: 'stats', path: '/dados/estatisticas' },
    { key: 'civilprotection', path: '/dados/protecao-civil' },
    { key: 'rates', path: '/dados/taxas-juro' },
    { key: 'geo', path: '/dados/geo' },
    { key: 'farmacias', path: '/dados/farmacias' },
    { key: 'fundosEu', path: '/dados/fundos-eu' },
  ]

  const docLinks = [
    { label: 'Documentação', path: '/docs' },
    { label: 'Endpoints', path: '/docs/endpoints' },
    { label: 'MCP', path: '/docs/mcp' },
    { label: 'SDKs', path: '/sdk' },
  ]

  const links = [
    { label: t('footer.github'), href: 'https://github.com/apiaberta' },
    { label: t('footer.repo'), href: 'https://github.com/apiaberta/apiaberta' },
    { label: t('footer.issues'), href: 'https://github.com/apiaberta/apiaberta/issues' },
    { label: t('footer.license'), href: 'https://github.com/apiaberta/apiaberta/blob/main/LICENSE' },
  ]

  return (
    <footer style={{ background: '#0F172A', color: '#94A3B8', padding: '4rem 1.5rem 2rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '2rem',
            marginBottom: '3rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span
                style={{
                  background: '#16A34A',
                  color: 'white',
                  borderRadius: '0.5rem',
                  padding: '0.375rem',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Code2 size={18} />
              </span>
              <span style={{ fontWeight: 800, fontSize: '1.0625rem', color: 'white', letterSpacing: '-0.02em' }}>
                API Aberta
              </span>
              <span>🇵🇹</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#64748B', maxWidth: '220px', lineHeight: 1.6 }}>
              {t('footer.tagline')}
            </p>
          </div>

          {/* Dados column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p style={{ fontSize: '0.8rem', color: '#475569', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t('footer.data')}
            </p>
            {dadosLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  color: '#94A3B8',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.15s',
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
                onMouseOut={(e) => (e.currentTarget.style.color = '#94A3B8')}
              >
                {t(`footer.data.${item.key}`)}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p style={{ fontSize: '0.8rem', color: '#475569', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Docs
            </p>
            {docLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  color: '#94A3B8',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.15s',
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
                onMouseOut={(e) => (e.currentTarget.style.color = '#94A3B8')}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="/llms.txt"
              style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem' }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              llms.txt
            </a>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  color: '#94A3B8',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.15s',
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
                onMouseOut={(e) => (e.currentTarget.style.color = '#94A3B8')}
              >
                <Github size={14} />
                {link.label}
              </a>
            ))}
            <Link
              to="/changelog"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.9rem',
                transition: 'color 0.15s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              <List size={14} />
              {t('footer.changelog')}
            </Link>
            <Link
              to="/dados/estatisticas"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.9rem',
                transition: 'color 0.15s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              <BarChart3 size={14} />
              {t('footer.stats')}
            </Link>
            <a
              href="https://status.apiaberta.pt/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.9rem',
                transition: 'color 0.15s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              <Activity size={14} />
              {t('footer.status')}
            </a>
          </div>

          {/* Language switcher */}
          <div>
            <p style={{ fontSize: '0.8rem', color: '#475569', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t('footer.language')}
            </p>
            <LanguageSwitcher />
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <p style={{ fontSize: '0.875rem', color: '#475569' }}>
              {t('footer.rights')}
            </p>
            <Link
              to="/termos"
              style={{ fontSize: '0.8rem', color: '#64748B', textDecoration: 'none' }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#64748B')}
            >
              Termos de Uso
            </Link>
            <Link
              to="/privacidade"
              style={{ fontSize: '0.8rem', color: '#64748B', textDecoration: 'none' }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#4ADE80')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#64748B')}
            >
              Privacidade
            </Link>
            <a
              href="https://hicyou.com"
              target="_blank"
              rel="dofollow noopener"
              style={{ display: 'inline-flex', alignItems: 'center' }}
            >
              <img
                src="https://hicyou.com/badge/featured-dark.svg"
                alt="Featured on HiCyou"
                height={40}
                style={{ height: 40, width: 'auto' }}
              />
            </a>
          </div>
          <p style={{ fontSize: '0.875rem', color: '#475569' }}>
            {t('footer.built')}
          </p>
        </div>
      </div>
    </footer>
  )
}
