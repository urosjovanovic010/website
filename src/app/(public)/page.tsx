import Link from 'next/link';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Upgrade Your Ride</h1>
          <p className={styles.heroSubtitle}>
            Premium parts for performance focused cyclists.
            Discover our curated collection of components.
          </p>
          <Link href="/shop" className="btn btn-primary">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Categories */}
      <section>
        <h2 className={styles.sectionTitle}>Popular Categories</h2>
        <div className={styles.grid}>
          {['Drivetrain', 'Wheels & Tires', 'Cockpit', 'Accessories'].map((cat) => (
            <Link href={`/shop?category=${cat.toLowerCase()}`} key={cat} className={styles.card}>
              <div className={styles.cardImagePlaceholder}>
                <span>Image for {cat}</span>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{cat}</h3>
                <span className={styles.cardLink}>Explore &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
