import Link from 'next/link';
import styles from './admin.module.css';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <Link href="/dashboard" className={styles.logo}>
                    VELO ADMIN
                </Link>

                <nav className={styles.nav}>
                    <Link href="/dashboard" className={styles.navLink}>
                        <span>📊</span> Dashboard
                    </Link>
                    <Link href="/dashboard/products" className={styles.navLink}>
                        <span>🚲</span> Products
                    </Link>
                    <Link href="/dashboard/orders" className={styles.navLink}>
                        <span>📦</span> Orders
                    </Link>
                    <Link href="/dashboard/settings" className={styles.navLink}>
                        <span>⚙️</span> Settings
                    </Link>
                </nav>

                <button className={styles.logout}>
                    ← Logout
                </button>
            </aside>

            <main className={styles.content}>
                {children}
            </main>
        </div>
    );
}
