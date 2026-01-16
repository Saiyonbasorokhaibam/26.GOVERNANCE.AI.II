
import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function DepartmentContacts() {
    const departments = [
        { name: 'Water Supply (PHED Manipur)', phone: '0385-241168', email: 'contact@phedmanipur.gov.in', loc: 'PHED Complex, Imphal' },
        { name: 'Electricity (MSPDCL)', phone: '1912 / 7640081238', email: 'support@mspdcl.in', loc: 'Keishampat Junction, Imphal' },
        { name: 'Roads (PWD Manipur)', phone: '0385-2450085', email: 'pwdmanipur@gov.in', loc: 'Khoyathong, Imphal' },
        { name: 'Imphal Municipal Corp (Sanitation)', phone: '0385-2451717', email: 'imphalmunicipal@gmail.com', loc: 'IMC Building, Kangla Park' },
        { name: 'Manipur Police Control', phone: '100 / 0385-2450214', email: 'controlroom@manipurpolice.gov.in', loc: 'Police HQ, Babupara' },
        { name: 'Fire Service', phone: '101 / 0385-2450101', email: 'fireservice@manipur.gov.in', loc: 'Near Imphal Polo Ground' },
    ];

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 0' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', textAlign: 'center' }}>Official Department Contacts</h2>
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
                Direct support lines for immediate assistance.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {departments.map((dept, index) => (
                    <div key={index} className="glass-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ color: 'var(--color-primary)', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                            {dept.name}
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#333' }}>
                                <Phone size={18} color="var(--color-text-muted)" />
                                <span style={{ fontWeight: '600' }}>{dept.phone}</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#555' }}>
                                <Mail size={18} color="var(--color-text-muted)" />
                                <span>{dept.email}</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#555' }}>
                                <MapPin size={18} color="var(--color-text-muted)" />
                                <span style={{ fontSize: '0.9rem' }}>{dept.loc}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
