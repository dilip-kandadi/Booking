import { useState, useEffect } from 'react';
function CustomerDashboard() {
   
    const user = JSON.parse(localStorage.getItem('user'));

    const [providers,setProviders] = useState([]);
    const [selectedProvider, setSelectedProvider] = useState(null); 
    const [appointmentTime, setAppointmentTime] = useState('');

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

    const handleBooking = async ()=>{
            if (!appointmentTime) {
            alert("Please select a date and time first.");
            return;
        }

        const payload = {
            customerId: user.id,
            providerId: selectedProvider.id,
            startTime: appointmentTime,
            endTime: appointmentTime
        };

        try{
            const response = await fetch('http://localhost:8080/book',{
                method:'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });
            if (response.ok) {
                alert("Appointment booked successfully!");
                // Clear the state to hide the form again
                setSelectedProvider(null);
                setAppointmentTime('');
            } else {
                alert("Failed to book appointment.");
            }
        }catch(error){
            console.error("Network error:", error);
        }
    };
    return (
       <div style={{ padding:'20px',width:'100%'}}>
            <h2 style={{fontSize:'50px',marginBottom:'8px',marginTop:'8px',textAlign:'center'}}>Customer Dashboard</h2>
            <p style={{textAlign:'center',marginTop:'8px'}}>Welcome back, {user?.email}!</p>
            
            <h3 style={{fontSize:'30px',textAlign:'center'}}>Available Services</h3>

            <ul>
                {
                    providers.map((provider)=>(
                        <li key={provider.id} style={{ marginBottom: '10px' }}>
                        <strong style={{fontSize:'35px'}}>{provider.organisationName || "Independent Provider"}</strong> 
                        <br/>
                        Service: {provider.serviceName || "General"}
                        <br/>
                        <button onClick={() =>setSelectedProvider(provider)}
                        style={{ marginTop: '5px', padding: '5px 10px' }}
                        >
                            Book Appointment
                        </button>
                    </li>
                    ))
                }
            </ul>
            {
                selectedProvider && (
                    <div style={{ marginTop: '20px', padding: '15px', border: '1px solid black', borderRadius: '5px' }}>
                    <h3>Book with {selectedProvider.organisationName || "Independent Provider"}</h3>

                    <div style={{ marginBottom: '10px' }}>
                        <label>Select Date & Time:</label>
                        <input 
                            type="datetime-local"
                            value={appointmentTime}
                            onChange={(e) => setAppointmentTime(e.target.value)}
                            style={{ marginLeft: '10px', padding: '5px' }}
                        />
                    </div>

                    <button onClick={handleBooking} style={{ padding: '5px 10px', marginRight: '10px' }}>
                        Confirm Booking
                    </button>

                    <button 
                        onClick={() => {setSelectedProvider(null)
                            setAppointmentTime('');
                        }
                    }
                        style={{ padding: '5px 10px' }}
                    >
                        Cancel
                    </button>

                    </div>
                )
            }
       </div>
    );
}

export default CustomerDashboard;