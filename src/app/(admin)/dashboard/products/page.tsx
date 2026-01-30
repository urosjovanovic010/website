import Link from 'next/link';
import { MOCK_PRODUCTS } from '@/lib/mockData';
import styles from '../../admin.module.css';

export default function AdminProductsPage() {
    return (
        <div>
            <header className={styles.header}>
                <h1 className={styles.title}>Products</h1>
                <Link href="/dashboard/products/add" style={{ background: 'var(--color-primary)', color: 'white', padding: '0.8rem 1.5rem', borderRadius: '6px', fontWeight: '600' }}>
                    + Add Product
                </Link>
            </header>

            <div style={{ background: 'white', borderRadius: '8px', border: '1px solid #e5e5e5', overflow: 'hidden' }}>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#f8f9fa' }}>
                        <tr>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e5e5e5' }}>Name</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e5e5e5' }}>Category</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e5e5e5' }}>Price</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e5e5e5' }}>Stock</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e5e5e5', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_PRODUCTS.map((product) => (
                            <tr key={product.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ fontWeight: '600' }}>{product.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#666' }}>/{product.slug}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>{product.category}</td>
                                <td style={{ padding: '1rem' }}>${product.price.toFixed(2)}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{ color: 'green', background: '#e8f5e9', padding: '2px 6px', borderRadius: '4px', fontSize: '0.85rem' }}>In Stock</span>
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                    <button style={{ color: '#2196f3', marginRight: '1rem', fontWeight: '500' }}>Edit</button>
                                    <button style={{ color: '#f44336', fontWeight: '500' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
