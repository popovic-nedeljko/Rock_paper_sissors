import { useState } from 'react'
import s from './LoginModal.module.scss'

export default function LoginModal({ onClose }) {
  const [tab, setTab] = useState('login')  // 'login' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className={s.backdrop} onClick={handleBackdrop}>
      <div className={s.modal}>

        {/* close */}
        <button className={s.close} onClick={onClose}>✕</button>

        {/* logo */}
        <div className={s.logoRow}>
          <div className={s.logoIcon}>⚡</div>
          <span className={s.logoText}>RPS ARCADE</span>
        </div>

        {/* tabs */}
        <div className={s.tabs}>
          <button
            className={`${s.tab} ${tab === 'login'  ? s.active : ''}`}
            onClick={() => setTab('login')}
          >Login</button>
          <button
            className={`${s.tab} ${tab === 'signup' ? s.active : ''}`}
            onClick={() => setTab('signup')}
          >Sign Up</button>
        </div>

        {/* form */}
        <form className={s.form} onSubmit={e => e.preventDefault()}>
          {tab === 'signup' && (
            <label className={s.field}>
              <span className={s.fieldLabel}>Username</span>
              <input
                className={s.input}
                type="text"
                placeholder="your_handle"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </label>
          )}

          <label className={s.field}>
            <span className={s.fieldLabel}>Email</span>
            <input
              className={s.input}
              type="email"
              placeholder="player@arcade.gg"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </label>

          <label className={s.field}>
            <span className={s.fieldLabel}>Password</span>
            <input
              className={s.input}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </label>

          <button type="submit" className={s.submit}>
            {tab === 'login' ? '▶ Enter the Arcade' : '⚡ Create Account'}
          </button>
        </form>

        {/* divider */}
        <div className={s.divider}><span>or continue with</span></div>

        {/* social */}
        <div className={s.socials}>
          <button className={s.social}>
            <span>G</span> Google
          </button>
          <button className={s.social}>
            <span>𝕏</span> X.com
          </button>
        </div>

        {/* switch */}
        <p className={s.switch}>
          {tab === 'login'
            ? <>No account? <button className={s.switchBtn} onClick={() => setTab('signup')}>Sign up free</button></>
            : <>Have an account? <button className={s.switchBtn} onClick={() => setTab('login')}>Log in</button></>
          }
        </p>
      </div>
    </div>
  )
}
