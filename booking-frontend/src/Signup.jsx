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

    <div style={{padding:'20px',maxWidth:'400px',margin:'0 auto'}}>
      <h1>Signup From</h1>
      <form onSubmit={handleSignup}>
        <div style={{marginBottom:'12px'}}>
        <label>Email: </label>
        <input type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          style={{width:'100%',padding:'8px',boxSizing:'border-box'}}/>
          </div>

          <div style={{marginBottom:'12px'}}>
            <label>Password: </label>
            <input
            type="password"
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
            required 
            style={{width:'100%',padding:'8px',boxSizing:'border-box'}}/>
          </div>

          <div style={{margingBottom:'12px'}}>
            <label>Role: </label>
            <select value={role} onChange={(e)=>{setRole(e.target.value)}} style={{width:'100%',padding:'8px',boxSizing:'border-box'}}>
              <option value="CUSTOMER">Customer</option>
              <option value="PROVIDER">Service Provider</option>
            </select>
            {role === 'PROVIDER' && (
              <div style={{ marginTop: '15px', padding: '12px', border: '1px solid gray' }}>
                <h3 style={{marginBottom:'12px'}}>Provider Deails</h3>

                <div style={{marginBottom:'12px'}}>
                  <label>Organisation Name:</label>
                  <input 
                  type="text"
                  value={organisationName}
                  onChange={(e) => setOrganisationName(e.target.value)}
                  required={role === 'PROVIDER'}
                  style={{width:'100%',padding:'8px',boxSizing:'border-box'}}/>
                </div>

                <div style={{marginBottom:'12px'}}>
              <label>Service Name (e.g., Cardiology): </label>
              <input 
                type="text" 
                value={serviceName} 
                onChange={(e) => setServiceName(e.target.value)} 
                required={role === 'PROVIDER'} 
              style={{width:'100%',padding:'8px',boxSizing:'border-box'}}/>
            </div>

            <div style={{marginBottom:'12px'}}>
              <label>Start Time: </label>
              <input 
                type="time" 
                value={startTime} 
                onChange={(e) => setStartTime(e.target.value)} 
                required={role === 'PROVIDER'} 
              style={{width:'100%',padding:'8px',boxSizing:'border-box'}}/>
            </div>

            <div style={{marginBottom:'12px'}}>
              <label>End Time: </label>
              <input 
                type="time" 
                value={endTime} 
                onChange={(e) => setEndTime(e.target.value)} 
                required={role === 'PROVIDER'} 
              style={{width:'100%',padding:'8px',boxSizing:'border-box'}}/>
            </div>
            </div>
            )}
          </div>

          <button type="submit" style={{padding:'10px 20px',cursor:'pointer'}}>Sign Up</button>

          <div style={{ marginTop: '15px', textAlign: 'center' }}>
                    <p>Already have an account? <Link to="/login">Log in</Link></p>
          </div>
      </form>
    </div>
  )
}

export default Signup;