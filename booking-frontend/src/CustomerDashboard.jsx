import { useState, useEffect } from 'react';
function CustomerDashboard() {
   
    const user = JSON.parse(localStorage.getItem('user'));

    const [providers,setProviders] = useState([]);

    useEffect(()=>{
        const fetchProviders = async ()=>{
            try{
                const response = await fetch('http://localhost:8080/providers');
                if(response.ok){
                    const data = await response.json();
                    console.log("Fetched providers:", data);
                    setProviders(data);
                }else{
                    console.error("Failed to fetch providers");
                }
            }catch(error) {
                console.error("Network error:", error);
            }

            
        }
        fetchProviders();
    },[]);
    return (
       <div style={{ padding: '20px' }}>
            <h2>Customer Dashboard</h2>
            <p>Welcome back, {user?.email}!</p>
            
            <h3>Available Services</h3>

            <ul>
                {
                    providers.map((provider)=>(
                        <li key={provider.id} style={{ marginBottom: '10px' }}>
                        <strong>{provider.organisationName || "Independent Provider"}</strong> 
                        <br/>
                        Service: {provider.serviceName || "General"}
                    </li>
                    ))
                }
            </ul>
       </div>
    );
}

export default CustomerDashboard;