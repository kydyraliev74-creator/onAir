import styles from './Auth.module.scss'
import logo from '../../shared/assets/white-onair-logo.svg'
import { Link } from 'react-router-dom'

function Registration() {
  return (
    <div className={styles.page}>
      <img src={logo} alt="onair" />
      <div className={styles.card}>
        <h2>Register to get started</h2>
        <input type="text" placeholder='Name'/>
        <input type="number" placeholder='phone number'/>
        <input type="email" placeholder='email'/>
        <input type="password" placeholder='Password'/>
        <input type="password" placeholder='Confirm password'/>

      <label className={styles.agree}>
        <input type="checkbox" className={styles.checkbox}/>
        <span>By Signing up, you agree to the Terms of Use & Privacy Policy.</span>
      </label>
      <button>Register</button>
      </div>
      <h3><Link to="/">Back to website</Link></h3>
    </div>
  )
}

export default Registration
