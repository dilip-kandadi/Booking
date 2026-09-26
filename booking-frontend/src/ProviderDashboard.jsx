function ProviderDashboard() {
    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <div style={{ padding: '20px' }}>
            <h2>Provider Dashboard</h2>
            <p>Welcome, Dr. {user?.organisationName || user?.email}</p>
            <h3>Your Upcoming Appointments</h3>
            
        </div>
    );
}

export default ProviderDashboard;