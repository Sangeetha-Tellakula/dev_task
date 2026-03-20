import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <main className="page">
      <section className="card">
        <div className="landingGraphic" aria-hidden="true">
        </div>

        <div className="profileContent">
          <h1>Welcome to PopX</h1>
          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>

          <button className="primary" onClick={() => navigate('/register')}>
            Create Account
          </button>
          <button className="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </button>
        </div>
      </section>
    </main>
  )
}
