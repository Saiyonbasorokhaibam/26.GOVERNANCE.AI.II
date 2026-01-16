import React, { useState } from 'react';
import { Search, MapPin, Clock, Building2, ShieldCheck, ArrowRight } from 'lucide-react';
import AnalysisResult from './AnalysisResult';

export default function TrackStatus({ history }) {
    const [searchId, setSearchId] = useState('');
    const [foundGrievance, setFoundGrievance] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        const found = history.find(g => g.trackingId?.toLowerCase() === searchId.toLowerCase().trim());
        setFoundGrievance(found);
        setHasSearched(true);
    };

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: '2.5rem', alignItems: 'start' }}>

                {/* Main Tracking Area */}
                <div>
                    <h2 style={{ marginBottom: '0.5rem', fontSize: '2rem', fontWeight: '800' }}>Track Your Grievance</h2>
                    <p style={{ color: 'var(--color-secondary-light)', marginBottom: '2.5rem' }}>
                        Enter your unique Tracking ID to see the real-time status and resolution progress.
                    </p>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} style={{
                        display: 'flex',
                        gap: '12px',
                        marginBottom: '3rem',
                        backgroundColor: 'white',
                        padding: '8px',
                        borderRadius: '100px',
                        boxShadow: 'var(--shadow-lg)',
                        border: '1px solid var(--color-border)'
                    }}>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', paddingLeft: '1.5rem' }}>
                            <Search size={20} color="var(--color-primary)" />
                            <input
                                type="text"
                                value={searchId}
                                onChange={(e) => setSearchId(e.target.value)}
                                placeholder="Enter Tracking ID (e.g., GRV-XXXXX)"
                                style={{
                                    border: 'none',
                                    outline: 'none',
                                    padding: '12px',
                                    width: '100%',
                                    fontSize: '1rem',
                                    color: 'var(--color-secondary)'
                                }}
                            />
                        </div>
                        <button type="submit" className="btn-hero" style={{ padding: '0.75rem 2rem' }}>
                            Track Now
                        </button>
                    </form>

                    {hasSearched && foundGrievance && (
                        <div style={{ animation: 'fadeIn 0.5s ease' }}>
                            {/* Status Timeline Card */}
                            <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <ShieldCheck color="var(--color-primary)" size={24} />
                                        <h3 style={{ margin: 0 }}>Grievance Status</h3>
                                    </div>
                                    <span className="badge badge-info" style={{ backgroundColor: '#e0f2fe', color: '#0369a1' }}>
                                        {foundGrievance.status || 'Active'}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
                                    {/* Decorative Line */}
                                    <div style={{
                                        position: 'absolute',
                                        left: '11px',
                                        top: '10px',
                                        bottom: '10px',
                                        width: '2px',
                                        backgroundColor: '#e2e8f0',
                                        zIndex: 0
                                    }}></div>

                                    <TimelineItem
                                        icon={<Clock size={14} />}
                                        active={true}
                                        title="Grievance Submitted"
                                        desc={`Received on ${new Date(foundGrievance.timestamp).toLocaleDateString()} at ${new Date(foundGrievance.timestamp).toLocaleTimeString()}`}
                                    />
                                    <TimelineItem
                                        icon={<Building2 size={14} />}
                                        active={true}
                                        title="Routing to Department"
                                        desc={`Assigned to ${foundGrievance.category} Department for immediate review.`}
                                    />
                                    <TimelineItem
                                        icon={<ArrowRight size={14} />}
                                        active={false}
                                        title="Under Inspection"
                                        desc="Ground team scheduled for location verification."
                                    />
                                </div>
                            </div>

                            {/* Detailed Report */}
                            <h4 style={{ marginBottom: '1rem', color: 'var(--color-secondary-light)' }}>Detailed Analysis</h4>
                            <AnalysisResult result={foundGrievance} isCompact={false} />
                        </div>
                    )}

                    {hasSearched && !foundGrievance && (
                        <div className="card" style={{ textAlign: 'center', padding: '4rem', animation: 'fadeIn 0.5s ease' }}>
                            <div style={{ color: '#ef4444', marginBottom: '1rem' }}>
                                <Search size={48} />
                            </div>
                            <h3>Tracking ID Not Found</h3>
                            <p style={{ color: 'var(--color-secondary-light)' }}>
                                We couldn't find any grievance with the ID "<strong>{searchId}</strong>". Please double-check and try again.
                            </p>
                        </div>
                    )}

                    {!hasSearched && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                            <div className="card" style={{ padding: '1.5rem', backgroundColor: '#f8fafc' }}>
                                <MapPin size={24} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
                                <h4 style={{ marginBottom: '0.5rem' }}>Real-time Location</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary-light)' }}>Track the exact geographical progress of your complaint resolution.</p>
                            </div>
                            <div className="card" style={{ padding: '1.5rem', backgroundColor: '#f8fafc' }}>
                                <Building2 size={24} color="#8b5cf6" style={{ marginBottom: '1rem' }} />
                                <h4 style={{ marginBottom: '0.5rem' }}>Department Feedback</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary-light)' }}>Get direct updates from the officials handling your specific case.</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar History */}
                <div style={{ position: 'sticky', top: '100px' }}>
                    <div className="card" style={{ padding: '1.5rem', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                            <Clock size={18} color="var(--color-primary)" />
                            <h4 style={{ margin: 0 }}>Fast Track</h4>
                        </div>

                        {history.length === 0 ? (
                            <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary-light)', fontStyle: 'italic' }}>No grievances yet.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {history.map((g) => (
                                    <button
                                        key={g.trackingId}
                                        onClick={() => {
                                            setSearchId(g.trackingId);
                                            setFoundGrievance(g);
                                            setHasSearched(true);
                                        }}
                                        style={{
                                            textAlign: 'left',
                                            padding: '12px',
                                            borderRadius: '10px',
                                            border: searchId === g.trackingId ? '1px solid var(--color-primary)' : '1px solid #f1f5f9',
                                            background: searchId === g.trackingId ? 'var(--color-primary-light)' : 'white',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '4px'
                                        }}
                                    >
                                        <div style={{ fontWeight: '700', fontSize: '0.75rem', color: 'var(--color-primary)', display: 'flex', justifyContent: 'space-between' }}>
                                            {g.trackingId}
                                            <span style={{ fontSize: '0.65rem', color: '#94a3b8' }}>{new Date(g.timestamp).toLocaleDateString()}</span>
                                        </div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {g.category}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

function TimelineItem({ icon, title, desc, active }) {
    return (
        <div style={{ display: 'flex', gap: '20px', position: 'relative', zIndex: 1 }}>
            <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: active ? 'var(--color-primary)' : '#e2e8f0',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: active ? '0 0 0 4px rgba(37, 99, 235, 0.1)' : 'none'
            }}>
                {icon}
            </div>
            <div>
                <div style={{ fontWeight: '700', fontSize: '0.95rem', color: active ? 'var(--color-secondary)' : '#94a3b8' }}>{title}</div>
                <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '2px' }}>{desc}</div>
            </div>
        </div>
    );
}
