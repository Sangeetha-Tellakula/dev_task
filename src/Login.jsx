import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()

    // In a real app you would authenticate here.
    // For now, read stored user info (if available) and navigate to profile.
    const stored = JSON.parse(localStorage.getItem('popx-user') || 'null')
    const name = stored?.email === email ? stored.name : email.split('@')[0]

    navigate('/profile', { state: { name, email } })
  }

  return (
    <main className="page">
      <section className="card">
        <header className="cardHeader">
          <h1>Signin to your PopX account</h1>
        </header>

        <section className="profileContent">
          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />

            <button className="primary" type="submit" disabled={!email || !password}>
              Login
            </button>
          </form>
        </section>
      </section>
    </main>
  )
}
