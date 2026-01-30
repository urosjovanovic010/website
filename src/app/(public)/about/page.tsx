
export const metadata = {
    title: 'About Us - Velo Shop',
    description: 'Learn more about our passion for cycling.',
};

export default function AboutPage() {
    return (
        <div className="container" style={{ maxWidth: '800px', paddingTop: '2rem' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>About Velo Shop</h1>

            <div style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#444' }}>
                <p style={{ marginBottom: '1.5rem' }}>
                    Welcome to <strong>Velo Shop</strong>, your premier destination for high-quality bicycle parts and cycling equipment.
                    Founded by cyclists for cyclists, we understand the importance of reliability, performance, and precision.
                </p>

                <p style={{ marginBottom: '1.5rem' }}>
                    We started with a simple mission: to provide access to the best components on the market without the hassle.
                    Whether you are upgrading your road bike for the next race, building a gravel grinder from scratch, or simply maintaining your daily commuter, we have the parts you need.
                </p>

                <h2 style={{ fontSize: '1.8rem', marginTop: '2.5rem', marginBottom: '1rem' }}>Our Promise</h2>
                <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                    <li style={{ marginBottom: '0.5rem' }}><strong>Quality First:</strong> We only stock brands and products that we would ride ourselves.</li>
                    <li style={{ marginBottom: '0.5rem' }}><strong>Expert Support:</strong> Need help choosing a part? We're here to help.</li>
                    <li style={{ marginBottom: '0.5rem' }}><strong>Fast Shipping:</strong> We know you want to get back on the road ASAP.</li>
                </ul>

                <p>
                    Thank you for choosing Velo Shop. Let's ride!
                </p>
            </div>
        </div>
    );
}
