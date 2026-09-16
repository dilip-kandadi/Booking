import './App.css'
import { useState } from 'react'
function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Customer');

  const handleSignup = (event) => {
    event.preventDefault();

    console.log("Ready to send to Spring Boot:", { email, password, role });
  };
  return (

    <div>
      <h1>Signup From</h1>
      <form>
        <div>
        <label>Email: </label>
        <input type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div>
            <label>Password: </label>
            <input
            type="password"
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
            required />
          </div>

          <div>
            <label>Role: </label>
            <select value={role} onChange={(e)=>{setRole(e.target.value)}}>
              <option value="CUSTOMER">Customer</option>
              <option value="SERVICE_PROVIDER">Service Provider</option>
            </select>
          </div>

          <button type="submit">Sign Up</button>
      </form>
    </div>
  )
}

export default App