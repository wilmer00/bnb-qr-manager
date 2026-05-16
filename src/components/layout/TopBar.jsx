const PAGE_META = {
  '/dashboard':    { title: 'Lista de QRs',   desc: 'QRs generados por rango de fechas' },
  '/estado':       { title: 'Estado de QR',   desc: 'Consultar estado actual de un QR' },
  '/cancelar':     { title: 'Cancelar QR',    desc: 'Anular un QR de uso único' },
  '/credenciales': { title: 'Credenciales',   desc: 'Gestionar acceso a la API BNB' },
}

export function TopBar({ pathname }) {
  const meta = PAGE_META[pathname] ?? { title: 'BNB QR Manager', desc: '' }

  return (
    <header className="topbar" role="banner">
      <div className="topbar-title">
        <h1>{meta.title}</h1>
        {meta.desc && <p>{meta.desc}</p>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span
          style={{
            fontSize: 11,
            color: 'var(--text-muted)',
            fontFamily: 'monospace',
            background: 'var(--bg-input)',
            padding: '4px 10px',
            borderRadius: 6,
            border: '1px solid var(--border-subtle)',
          }}
        >
          test.bnb.com.bo
        </span>
        <div
          style={{
            width: 8, height: 8,
            borderRadius: '50%',
            background: 'var(--status-used)',
            boxShadow: '0 0 6px var(--status-used)',
          }}
          title="Servidor de pruebas activo"
        />
      </div>
    </header>
  )
}
