function CustomerDashboard() {
   
    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <div style={{ padding: '20px' }}>
            <h2>Customer Dashboard</h2>
            <p>Welcome back, {user?.email}!</p>
            <h3>Available Services</h3>
           
        </div>
    );
}

export default CustomerDashboard;