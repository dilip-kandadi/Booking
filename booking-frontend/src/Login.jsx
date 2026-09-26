import { useState } from "react";
import { Link,useNavigate } from 'react-router-dom';
import Dashboard from "./Dashboard";
function Login(){

    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = async(e) =>{
        e.preventDefault();
        console.log("Attempting to login with:", email, password);

        try{
            const response = await fetch("http://localhost:8080/login",{
                method:'POST',
                headers:{
                    "Content-Type": "application/json",
                },
                body:JSON.stringify({email,password}),
            });

            if(response.ok){
                const userData = await response.json();
                console.log("Login successful! Backend returned:", userData);
               localStorage.setItem('user',JSON.stringify(userData));

               if (userData.role === 'PROVIDER') {
                    navigate('/provider-dashboard');
                } else {
                    navigate('/customer-dashboard');
                }
                
            }else{
                console.error("Login failed with status:", response.status);
                alert("Invalid email or password");
            }
        }catch(error){
                console.error("Network error. Is Spring Boot running?", error);
            }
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

                <div style={{ marginTop: '15px', textAlign: 'center' }}>
                    <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
                </div>
        </form>
       </div>
    )
}

export default Login;