
export default function Footer() {
    return (
        <footer style={{ borderTop: '1px solid var(--border-color)', padding: '4rem 0', marginTop: 'auto' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    <div>
                        <h3>VELO SHOP</h3>
                        <p style={{ color: 'var(--color-text-muted)' }}>
                            Premium bicycle parts and equipment for professional and enthusiast cyclists.
                        </p>
                    </div>
                    <div>
                        <h4>Links</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li><a href="/shop">Shop</a></li>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Contact</h4>
                        <p style={{ color: 'var(--color-text-muted)' }}>
                            Email: info@veloshop.com<br />
                            Phone: +1 234 567 890
                        </p>
                    </div>
                </div>
                <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #eee', textAlign: 'center', color: '#999', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Velo Shop. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
