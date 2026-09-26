import { Link ,useNavigate} from 'react-router-dom';
import { useState } from 'react'

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CUSTOMER');

  const [organisationName, setOrganisationName] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const navigate = useNavigate();

  const handleSignup =  async(event) => {
    event.preventDefault();

    const userPayload = {
      email:email,
      password:password,
      role:role,

      organisationName: role === 'PROVIDER' ? organisationName : null,
      serviceName: role === 'PROVIDER' ? serviceName : null,
      startTime: role === 'PROVIDER' ? startTime : null,
      endTime: role === 'PROVIDER' ? endTime : null
    };

    try{
       const response = await fetch('http://localhost:8080/signup',{
      method:'POST',
      headers:{
        'Content-Type': 'application/json'
      },
      body:JSON.stringify(userPayload)
    });
    if(response.ok){
      alert("Account created successfully!");
        // Optional: clear the form boxes after success
        setEmail('');
        setPassword('');
        navigate('/login');
    }else{
      alert("Error creating account.");
    }
    }
    catch(error){
        console.error("Network error:", error);
      alert("Failed to connect to the server.");
    }
  };
  return (

    <div>
      <h1>Signup From</h1>
      <form onSubmit={handleSignup}>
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
              <option value="PROVIDER">Service Provider</option>
            </select>
            {role === 'PROVIDER' && (
              <div style={{ marginTop: '20px', padding: '10px', border: '1px solid gray' }}>
                <h3>Provider Deails</h3>

                <div>
                  <label>Organisation Name</label>
                  <input 
                  type="text"
                  value={organisationName}
                  onChange={(e) => setOrganisationName(e.target.value)}
                  required={role === 'PROVIDER'}
                  />
                </div>

                <div>
              <label>Service Name (e.g., Cardiology): </label>
              <input 
                type="text" 
                value={serviceName} 
                onChange={(e) => setServiceName(e.target.value)} 
                required={role === 'PROVIDER'} 
              />
            </div>

            <div>
              <label>Start Time: </label>
              <input 
                type="time" 
                value={startTime} 
                onChange={(e) => setStartTime(e.target.value)} 
                required={role === 'PROVIDER'} 
              />
            </div>

            <div>
              <label>End Time: </label>
              <input 
                type="time" 
                value={endTime} 
                onChange={(e) => setEndTime(e.target.value)} 
                required={role === 'PROVIDER'} 
              />
            </div>
            </div>
            )}
          </div>

          <button type="submit">Sign Up</button>

          <div style={{ marginTop: '15px', textAlign: 'center' }}>
                    <p>Already have an account? <Link to="/login">Log in</Link></p>
          </div>
      </form>
    </div>
  )
}

export default Signup;