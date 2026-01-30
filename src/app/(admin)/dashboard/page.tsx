import styles from '../admin.module.css';

export default function DashboardPage() {
    return (
        <div>
            <header className={styles.header}>
                <h1 className={styles.title}>Overview</h1>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {/* Stat Cards */}
                {[
                    { label: 'Total Sales', value: '$12,450', color: '#4CAF50' },
                    { label: 'Pending Orders', value: '5', color: '#FF9800' },
                    { label: 'Products', value: '324', color: '#2196F3' },
                    { label: 'Customers', value: '1,203', color: '#9C27B0' },
                ].map((stat) => (
                    <div key={stat.label} style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e5e5e5', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{stat.label}</div>
                        <div style={{ fontSize: '2rem', fontWeight: '700', color: stat.color }}>{stat.value}</div>
                    </div>
                ))}
            </div>

            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e5e5e5' }}>
                <h3 style={{ marginBottom: '1rem' }}>Recent Orders</h3>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                            <th style={{ padding: '1rem 0' }}>Order ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[1, 2, 3].map((i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                <td style={{ padding: '1rem 0' }}>#ORD-00{i}</td>
                                <td>John Doe</td>
                                <td>Jan {29 + i}, 2026</td>
                                <td><span style={{ background: '#e3f2fd', color: '#2196f3', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600' }}>Processing</span></td>
                                <td>$120.00</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
