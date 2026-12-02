import styles from './Auth.module.scss'
import logo from '../../shared/assets/white-onair-logo.svg'
import { useState } from 'react'
import { Link } from 'react-router-dom'
function Login() {
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(login, password);
        
    }
  return (
    <div className={styles.page} onSubmit={handleSubmit}>
        <img src={logo} alt="onair" />
      <form className={styles.card}>
        <h2>Login to get started</h2>
        <input 
        type="text"
        placeholder='Please enter Mobile/Email address'
        value={login}
        onChange={(e) => setLogin(e.target.value)} 
         />
        <input 
        type="password" 
        placeholder='Password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        />
        <button type='submit'>Sign in</button>
        <span>Forgot password?</span>
      </form>
      <h3>
        <Link to="/">Back to website</Link>
      </h3>
    </div>
  )
}

export default Login
