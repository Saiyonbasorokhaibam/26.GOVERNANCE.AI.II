import React from 'react';


export default function Footer() {
    return (
        <footer style={{
            textAlign: 'center',
            padding: '2rem 0',
            color: 'var(--color-text-muted)',
            fontSize: '0.9rem',
            borderTop: '1px solid var(--color-border)',
            marginTop: 'auto',
            backgroundColor: '#fafafa'
        }}>
            <div className="container">
                <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                    Made by
                    <span style={{ fontWeight: '700', color: 'var(--color-text-main)', letterSpacing: '0.5px' }}>
                        JMS Tech Titans
                    </span>
                </p>
                <p style={{ marginTop: '0.5rem', opacity: 0.7, fontSize: '0.8rem' }}>
                    &copy; {new Date().getFullYear()} Citizen Grievance Intelligence Platform
                </p>
            </div>
        </footer>
    );
}
