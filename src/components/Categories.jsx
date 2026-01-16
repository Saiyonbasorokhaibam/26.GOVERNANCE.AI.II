import React from 'react';
import { Droplets, Zap, Truck, ShieldAlert, Activity, TentTree } from 'lucide-react';

export default function Categories() {
    const categories = [
        { icon: Droplets, name: 'Water & Sewage', desc: 'Pipe leaks, water shortage, sewage overflow, contaminated water.' },
        { icon: Zap, name: 'Electricity', desc: 'Power cuts, faulty street lights, exposed wiring, transformer issues.' },
        { icon: Truck, name: 'Roads & Transport', desc: 'Potholes, damaged flyovers, traffic signal failure, road obstruction.' },
        { icon: activity => <Activity size={32} color="#4caf50" />, name: 'Sanitation', desc: 'Garbage accumulation, public toilet maintenance, pest control.' },
        { icon: ShieldAlert, name: 'Law & Order', desc: 'Public nuisance, unsafe areas, vandalism, noise pollution.' },
        { icon: TentTree, name: 'Parks & Greenery', desc: 'Tree falling, park maintenance, illegal cutting of trees.' },
    ];

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 0' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', textAlign: 'center' }}>Problem Categories</h2>
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
                We use AI to automatically classify your grievance into one of these departments.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                {categories.map((cat, index) => (
                    <div key={index} className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{
                            background: 'rgba(255, 102, 0, 0.1)',
                            width: '70px',
                            height: '70px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 1.5rem auto'
                        }}>
                            {/* Handle functional component icons (Lucide) or inline functions */}
                            {typeof cat.icon === 'function' && cat.icon.render ? <cat.icon size={32} color="var(--color-primary)" /> : <cat.icon size={32} color="var(--color-primary)" />}
                        </div>

                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{cat.name}</h3>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>{cat.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
