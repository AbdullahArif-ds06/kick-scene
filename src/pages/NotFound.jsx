import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div className="container">
        <p className="display accent" style={{ fontSize: 'clamp(80px, 18vw, 180px)' }}>404</p>
        <h1 className="display" style={{ fontSize: 'clamp(28px, 5vw, 48px)', margin: '8px 0 24px' }}>Wrong turn. This page left the scene.</h1>
        <Button to="/">Back to Home</Button>
      </div>
    </section>
  )
}
