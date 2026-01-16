import { AlertCircle, Tag, FileText, ChevronRight, Hash, Clock, ShieldCheck } from 'lucide-react';

export default function AnalysisResult({ result, isCompact = false }) {
    if (!result) return null;

    const getPriorityDetails = (priority) => {
        switch (priority?.toLowerCase()) {
            case 'high': return { color: '#e11d48', bg: '#fff1f2', label: 'CRITICAL', iconShadow: 'rgba(225, 29, 72, 0.2)' };
            case 'medium': return { color: '#d97706', bg: '#fffbeb', label: 'IMPORTANT', iconShadow: 'rgba(217, 119, 6, 0.2)' };
            case 'low': return { color: '#059669', bg: '#ecfdf5', label: 'ROUTINE', iconShadow: 'rgba(5, 150, 105, 0.2)' };
            default: return { color: '#475569', bg: '#f8fafc', label: 'GENERAL', iconShadow: 'rgba(71, 85, 105, 0.2)' };
        }
    };

    const details = getPriorityDetails(result.priority);

    return (
        <div className="glass-card" style={{
            marginTop: isCompact ? '0' : '2.5rem',
            padding: '0',
            overflow: 'hidden',
            border: `1px solid ${details.color}30`,
            animation: 'fadeIn 0.5s ease',
            transition: 'all 0.3s ease',
            boxShadow: isCompact ? 'var(--shadow-sm)' : `0 20px 40px -10px ${details.iconShadow}`
        }}>
            {/* Elegant Header Section */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.5rem 2.5rem',
                backgroundColor: `${details.color}05`,
                borderBottom: `1px solid ${details.color}15`
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        backgroundColor: details.color,
                        color: 'white',
                        padding: '8px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        boxShadow: `0 4px 12px ${details.iconShadow}`
                    }}>
                        <AlertCircle size={22} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-secondary)', margin: 0 }}>
                            {isCompact ? result.trackingId : 'Incident Analysis Report'}
                        </h3>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary-light)', fontWeight: '600' }}>
                            {isCompact ? 'Saved Grievance' : 'Verified by AI Intelligence Engine'}
                        </div>
                    </div>
                </div>

                <div style={{
                    backgroundColor: details.bg,
                    color: details.color,
                    padding: '8px 16px',
                    borderRadius: '100px',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    border: `1px solid ${details.color}20`
                }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: details.color, animation: 'pulse 2s infinite' }}></span>
                    {details.label}
                </div>
            </div>

            <div style={{ padding: '2.5rem' }}>
                {/* Meta Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '1rem', background: '#f8fafc', borderRadius: '16px' }}>
                        <div style={{ color: 'var(--color-primary)', backgroundColor: 'white', padding: '10px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                            <Tag size={20} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Department</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--color-secondary)' }}>{result.category}</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '1rem', background: '#f8fafc', borderRadius: '16px' }}>
                        <div style={{ color: '#8b5cf6', backgroundColor: 'white', padding: '10px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                            <Clock size={20} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>Filing Date</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--color-secondary)' }}>
                                {result.timestamp ? new Date(result.timestamp).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : 'Processing...'}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Summary Section with Quote Aesthetic */}
                <div style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    position: 'relative',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                }}>
                    <div style={{
                        fontSize: '0.75rem',
                        fontWeight: '800',
                        color: 'var(--color-primary)',
                        marginBottom: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        letterSpacing: '0.1em'
                    }}>
                        <FileText size={16} /> EXECUTIVE INTELLIGENCE SUMMARY
                    </div>
                    <p style={{
                        fontSize: '1.15rem',
                        color: 'var(--color-secondary)',
                        lineHeight: '1.8',
                        fontWeight: '500',
                        fontStyle: 'italic',
                        borderLeft: '4px solid var(--color-primary)',
                        paddingLeft: '1.5rem'
                    }}>
                        {result.summary}
                    </p>
                </div>
            </div>

            {/* Footer Trust Section */}
            {!isCompact && (
                <div style={{
                    padding: '1.25rem 2.5rem',
                    backgroundColor: '#1e293b',
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '0.8rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ShieldCheck size={16} color="#38bdf8" />
                        Official Digital Record Verified
                    </div>
                    <div style={{ fontWeight: '700', color: 'white' }}>
                        ID: {result.trackingId}
                    </div>
                </div>
            )}
        </div>
    );
}
