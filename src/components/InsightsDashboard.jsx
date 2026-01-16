import React from 'react';
import { BarChart3, PieChart, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function InsightsDashboard({ history }) {
    if (!history || history.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
                <div style={{ color: 'var(--color-primary-light)', marginBottom: '1rem' }}>
                    <BarChart3 size={48} />
                </div>
                <h3>No Data Available Yet</h3>
                <p style={{ color: 'var(--color-secondary-light)' }}>
                    Analytics will appear here after grievances are submitted.
                </p>
            </div>
        );
    }

    // Stats Calculation
    const totalGrievances = history.length;
    const highPriority = history.filter(item => item.priority?.toLowerCase() === 'high').length;

    const categoryCounts = history.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + 1;
        return acc;
    }, {});

    const sortedCategories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);

    return (
        <div style={{ display: 'grid', gap: '2rem' }}>
            {/* Top Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <StatCard
                    icon={<TrendingUp color="#3b82f6" />}
                    title="Total Submissions"
                    value={totalGrievances}
                    color="#3b82f6"
                />
                <StatCard
                    icon={<AlertTriangle color="#ef4444" />}
                    title="High Priority"
                    value={highPriority}
                    color="#ef4444"
                />
                <StatCard
                    icon={<CheckCircle2 color="#10b981" />}
                    title="Resolution Rate"
                    value="--%"
                    color="#10b981"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                {/* Category Breakdown */}
                <div className="card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <PieChart size={20} color="var(--color-primary)" />
                        <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Category Distribution</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {sortedCategories.map(([cat, count]) => {
                            const percentage = Math.round((count / totalGrievances) * 100);
                            return (
                                <div key={cat}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span style={{ fontWeight: '600' }}>{cat}</span>
                                        <span style={{ color: 'var(--color-secondary-light)' }}>{count} ({percentage}%)</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{
                                            width: `${percentage}%`,
                                            height: '100%',
                                            backgroundColor: 'var(--color-primary)',
                                            borderRadius: '4px'
                                        }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Recent Feed */}
                <div className="card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <BarChart3 size={20} color="var(--color-primary)" />
                        <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Live Feed</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {history.slice(0, 5).map((item, index) => (
                            <div key={index} style={{
                                padding: '1rem',
                                backgroundColor: '#f8fafc',
                                borderRadius: '12px',
                                borderLeft: `4px solid ${item.priority?.toLowerCase() === 'high' ? '#ef4444' : '#cbd5e1'}`
                            }}>
                                <div style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{item.category}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-secondary-light)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {item.summary}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, title, value, color }) {
    return (
        <div className="card" style={{
            padding: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            borderBottom: `4px solid ${color}`
        }}>
            <div style={{
                padding: '12px',
                backgroundColor: `${color}10`,
                borderRadius: '12px'
            }}>
                {icon}
            </div>
            <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-secondary-light)', fontWeight: '600' }}>{title}</div>
                <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--color-secondary)' }}>{value}</div>
            </div>
        </div>
    );
}
