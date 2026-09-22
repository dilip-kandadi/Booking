import { useState } from "react";

function Login(){

    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');

    const handleLogin = (e) =>{
        e.preventDefault();
        console.log("Attempting to login with:", email, password);
    };

    return(
       <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
        <h2>Login To Your Account</h2>
        <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '10px' }}>
                <label>Email: </label>
                <input
                type="email"
                value={email}
                onChange={(e) =>setEmail(e.target.value)}
                required 
                        style={{ width: '100%', padding: '8px' }}
                        />
            </div>

            <div style={{ marginBottom: '10px' }}>
                    <label>Password: </label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>

                <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
                    Login
                </button>
        </form>
       </div>
    )
}

export default Login;