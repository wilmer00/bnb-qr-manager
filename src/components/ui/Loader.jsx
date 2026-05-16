export function Loader({ size = 22, text }) {
  return (
    <div className="loader-center">
      <div
        className="loader"
        style={{ width: size, height: size }}
        role="status"
        aria-label="Cargando"
      />
      {text && <span>{text}</span>}
    </div>
  )
}
