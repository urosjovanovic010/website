
import { notFound } from 'next/navigation';
import { MOCK_PRODUCTS } from '@/lib/mockData';
import AddToCart from '@/components/AddToCart';
import styles from './product.module.css';

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

// In Next.js 15 params are async, but in 14 they are likely sync or async depending on config.
// Safe approach is to treat as object for now or await if needed in 15.
// For Next 14/15 compat:
export default async function ProductPage({ params }: Props) {
    // Await params if using Next 15, but let's assume standard use for now.
    const { slug } = await params;

    const product = MOCK_PRODUCTS.find(p => p.slug === slug);

    if (!product) {
        notFound();
    }

    return (
        <div className={`container ${styles.container}`}>
            {/* Left: Image Gallery */}
            <div className={styles.gallery}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '2rem' }}
                />
            </div>

            {/* Right: Details */}
            <div className={styles.details}>
                <span className={styles.category}>{product.category}</span>
                <h1 className={styles.title}>{product.name}</h1>
                <div className={styles.price}>${product.price.toFixed(2)}</div>

                <p className={styles.description}>
                    {product.description}
                </p>

                <div className={styles.actions}>
                    <AddToCart product={product} />
                </div>
            </div>
        </div>
    );
}
