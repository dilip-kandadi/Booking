import { useState, useEffect } from 'react';
function ProviderDashboard() {
    const user = JSON.parse(localStorage.getItem('user'));
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            // Safety check: ensure we actually have a user ID before fetching
            if (!user || !user.id) return; 

            try {
                // Using backticks (`) allows us to inject the dynamic user.id into the URL string
                const response = await fetch(`http://localhost:8080/appointments/provider/${user.id}`);
                
                if (response.ok) {
                    const data = await response.json();
                    console.log("Fetched appointments:", data);
                    setAppointments(data);
                } else {
                    console.error("Failed to fetch appointments");
                }
            } catch (error) {
                console.error("Network error:", error);
            }
        };

        fetchAppointments();
    }, [user?.id]);


    return (
       <div style={{ padding: '20px',}}>
            <h2 style={{fontSize:'65px',textAlign:'center',marginBottom:'12px',marginTop:'12px'}}>Provider Dashboard</h2>
            <p style={{textAlign:'center',fontSize:'20px',marginBottom:'50px'}}>Welcome, {user?.organisationName || user?.email}!</p>
            
            <h3 style={{fontSize:'30px',marginBottom:'15px'}}>Your Upcoming Appointments</h3>
            
            {/* Conditional rendering: If array is empty, show a message. Otherwise, show the list. */}
            {appointments.length === 0 ? (
                <p style={{ color: 'gray' }}>You have no appointments booked yet.</p>
            ) : (
                <ul>
                    {appointments.map((apt) => (
                        <li key={apt.id} style={{ marginBottom: '10px'}}>
                            <strong>Appointment ID:</strong> {apt.id} <br/>
                            {/* We will update these fields based on your exact Appointment entity structure later */}
                            <strong>Status:</strong> {apt.status} 
                        </li>
                    ))}
                </ul>
            )}
        </div> 
    );
}

export default ProviderDashboard;