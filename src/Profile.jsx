import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import profilepic from './assets/profilepic.png'

export default function Profile() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state

  // Use state if provided; otherwise, try to load the last signed-in user.
  const data = state?.email
    ? state
    : JSON.parse(localStorage.getItem('popx-user') || 'null')

  useEffect(() => {
    // If someone lands on /profile without user data, redirect back to the landing page.
    if (!data?.email) {
      navigate('/', { replace: true })
    }
  }, [data, navigate])

  return (
    <main className="page">
      <section className="card">
        <header className="cardHeader">
          <h1>Account Settings</h1>
        </header>

        <section className="profileContent">
          <div className="profileVisual">
            <img src={profilepic} alt="profile pic" />
            <div className="profileText">
              <p className="profileName">{data?.name || '—'}</p>
              <p className="profileEmail">{data?.email || '—'}</p>
            </div>
          </div>

          <p className="profileDescription">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam
            nonummy eirmod tempor invidunt ut labore et dolore magna aliquam erat,
            sed diam.
          </p>
        </section>
      </section>
    </main>
  )
}
