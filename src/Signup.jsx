import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Signup() {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [company, setCompany] = useState('')
  const [isAgency, setIsAgency] = useState('No')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()

    // Store user data locally so login can retrieve it later.
    localStorage.setItem(
      'popx-user',
      JSON.stringify({ name: fullName, email })
    )

    // Navigate to the Profile page and pass along the user info.
    navigate('/profile', {
      state: {
        name: fullName,
        email,
      },
    })
  }

  return (
    <main className="page">
      <section className="card">
        <header className="cardHeader">
          <h1>Create your PopX account</h1>
        </header>

        <section className="profileContent">
          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
            />

          <label htmlFor="phone">Phone number</label>
          <input
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
          />

          <label htmlFor="signupEmail">Email address</label>
          <input
            id="signupEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="signupPassword">Password</label>
          <input
            id="signupPassword"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          <label htmlFor="company">Company name</label>
          <input
            id="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter your company name"
          />

          <fieldset className="fieldset">
            <legend>Are you an Agency?</legend>
            <div className="radioGroup">
              <label className="radioLabel">
                <input
                  type="radio"
                  name="agency"
                  value="Yes"
                  checked={isAgency === 'Yes'}
                  onChange={(e) => setIsAgency(e.target.value)}
                />
                Yes
              </label>
              <label className="radioLabel">
                <input
                  type="radio"
                  name="agency"
                  value="No"
                  checked={isAgency === 'No'}
                  onChange={(e) => setIsAgency(e.target.value)}
                />
                No
              </label>
            </div>
          </fieldset>

          <button
            className="primary"
            type="submit"
            disabled={!fullName || !email || !password}
          >
            Create Account
          </button>
        </form>
      </section>
    </section>
  </main>
  )
}
