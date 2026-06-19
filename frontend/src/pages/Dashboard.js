import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDashboard, logoutUser } from '../services/api';

function Dashboard() {
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem('access_token');
                console.log('Token in dashboard:', token);
                if (!token) {
                    setError('You are not logged in. Redirecting...');
                    setTimeout(() => navigate('/login'), 2000);
                    return;
                }
                const data = await getDashboard();
                setUserData(data);
            } catch (err) {
                console.log('Dashboard error:', err.response?.data);
                setError('You are not logged in. Redirecting...');
                setTimeout(() => navigate('/login'), 2000);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await logoutUser();
            navigate('/login');
        } catch (err) {
            navigate('/login');
        }
    };

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <p style={styles.loading}>Loading...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <div style={styles.error}>{error}</div>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Dashboard</h2>
                    <button style={styles.logoutBtn} onClick={handleLogout}>
                        Logout
                    </button>
                </div>

                <div style={styles.welcomeBox}>
                    <h3 style={styles.welcome}>{userData?.message}</h3>
                </div>

                <div style={styles.infoBox}>
                    <h4 style={styles.infoTitle}>Your Account Details</h4>
                    <div style={styles.infoRow}>
                        <span style={styles.infoLabel}>Username</span>
                        <span style={styles.infoValue}>{userData?.user?.username}</span>
                    </div>
                    <div style={styles.infoRow}>
                        <span style={styles.infoLabel}>Email</span>
                        <span style={styles.infoValue}>{userData?.user?.email}</span>
                    </div>
                    <div style={styles.infoRow}>
                        <span style={styles.infoLabel}>Phone</span>
                        <span style={styles.infoValue}>{userData?.user?.phone || 'Not provided'}</span>
                    </div>
                    <div style={styles.infoRow}>
                        <span style={styles.infoLabel}>Member Since</span>
                        <span style={styles.infoValue}>
                            {new Date(userData?.user?.created_at).toLocaleDateString()}
                        </span>
                    </div>
                </div>

                <div style={styles.securityBox}>
                    <h4 style={styles.infoTitle}>🔒 Security Status</h4>
                    <div style={styles.securityItem}>
                        ✅ Password is hashed with PBKDF2-SHA256
                    </div>
                    <div style={styles.securityItem}>
                        ✅ Email and Phone are AES encrypted
                    </div>
                    <div style={styles.securityItem}>
                        ✅ All queries use parameterized statements
                    </div>
                    <div style={styles.securityItem}>
                        ✅ Data transmitted over secure connection
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f2f5',
    },
    card: {
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '500px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
    },
    title: {
        color: '#1a1a2e',
        fontSize: '24px',
        margin: 0,
    },
    logoutBtn: {
        backgroundColor: '#ef4444',
        color: '#fff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
    },
    welcomeBox: {
        backgroundColor: '#ede9fe',
        padding: '16px',
        borderRadius: '8px',
        marginBottom: '20px',
    },
    welcome: {
        color: '#4f46e5',
        margin: 0,
        fontSize: '18px',
    },
    infoBox: {
        backgroundColor: '#f8fafc',
        padding: '16px',
        borderRadius: '8px',
        marginBottom: '20px',
    },
    infoTitle: {
        color: '#1a1a2e',
        marginTop: 0,
        marginBottom: '12px',
        fontSize: '16px',
    },
    infoRow: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '8px 0',
        borderBottom: '1px solid #e2e8f0',
    },
    infoLabel: {
        color: '#666',
        fontSize: '14px',
    },
    infoValue: {
        color: '#1a1a2e',
        fontSize: '14px',
        fontWeight: '500',
    },
    securityBox: {
        backgroundColor: '#f0fdf4',
        padding: '16px',
        borderRadius: '8px',
        border: '1px solid #bbf7d0',
    },
    securityItem: {
        color: '#166534',
        fontSize: '14px',
        padding: '4px 0',
    },
    loading: {
        textAlign: 'center',
        color: '#666',
    },
    error: {
        backgroundColor: '#fee2e2',
        color: '#dc2626',
        padding: '10px',
        borderRadius: '8px',
        textAlign: 'center',
    },
};

export default Dashboard;