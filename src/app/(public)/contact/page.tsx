'use client';

import { useState } from 'react';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submission
        setTimeout(() => setSubmitted(true), 500);
    };

    if (submitted) {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h1 style={{ color: 'green', marginBottom: '1rem' }}>Message Sent!</h1>
                <p>We'll get back to you as soon as possible.</p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="btn btn-outline"
                    style={{ marginTop: '1rem' }}
                >
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ maxWidth: '800px', paddingTop: '2rem' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Contact Us</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>

                {/* Contact Info */}
                <div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Get in Touch</h2>
                    <p style={{ marginBottom: '1.5rem', color: '#666', lineHeight: '1.6' }}>
                        Have a question about a product or your order? Fill out the form or use our contact details below.
                    </p>

                    <div style={{ marginBottom: '1rem' }}>
                        <strong>Email:</strong><br />
                        <a href="mailto:info@veloshop.com" style={{ color: 'var(--color-primary)' }}>info@veloshop.com</a>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <strong>Phone:</strong><br />
                        <span>+1 (555) 123-4567</span>
                    </div>

                    <div>
                        <strong>Address:</strong><br />
                        <span>123 Cycling Blvd<br />Bike City, BC 90210</span>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Name</label>
                        <input required type="text" style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Email</label>
                        <input required type="email" style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Message</label>
                        <textarea required rows={5} style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', fontFamily: 'inherit' }}></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary">Send Message</button>
                </form>
            </div>
        </div>
    );
}
