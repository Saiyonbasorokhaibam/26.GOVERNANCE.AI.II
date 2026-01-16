import React, { useState } from 'react';
import { Settings, ShieldCheck } from 'lucide-react';

export default function Header({ apiKey, setApiKey, isDemoMode, setIsDemoMode, setCurrentView }) {
    const [showSettings, setShowSettings] = useState(false);

    return (
        <>
            <nav className="navbar">
                <div className="brand" onClick={() => setCurrentView('home')} style={{ cursor: 'pointer' }}>
                    <ShieldCheck color="var(--color-primary)" size={28} />
                    <span>JMS <span className="brand-highlight">AI</span></span>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {/* Navigation Links */}
                    <div className="navbar-links">
                        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('home'); }}>Home</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('history'); }}>Track Status</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('insights'); }}>Insights</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('contacts'); }}>Helplines</a>
                    </div>

                    <button
                        className="btn-outline"
                        onClick={() => setShowSettings(!showSettings)}
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', borderColor: isDemoMode ? 'var(--color-primary)' : 'var(--color-border)' }}
                    >
                        <Settings size={18} />
                        {isDemoMode ? <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>DEMO</span> : 'Settings'}
                    </button>
                </div>
            </nav>

            {showSettings && (
                <div style={{
                    position: 'absolute',
                    top: '70px',
                    right: '20px',
                    background: 'white',
                    padding: '1.5rem',
                    boxShadow: 'var(--shadow-lg)',
                    borderRadius: 'var(--radius-md)',
                    zIndex: 999,
                    border: '1px solid var(--color-border)',
                    width: '320px'
                }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Configuration</h3>

                    {/* Demo Mode Toggle */}
                    <div style={{
                        marginBottom: '1.5rem',
                        padding: '0.75rem',
                        backgroundColor: '#f0f9ff',
                        borderRadius: '6px',
                        border: '1px solid #bce3fb'
                    }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 }}>
                            <input
                                type="checkbox"
                                checked={isDemoMode}
                                onChange={(e) => setIsDemoMode(e.target.checked)}
                                style={{ width: '18px', height: '18px' }}
                            />
                            Enable Demo Mode
                        </label>
                        <p style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px', marginLeft: '28px' }}>
                            Simulate AI responses without an API key. Perfect for testing layout.
                        </p>
                    </div>

                    {!isDemoMode && (
                        <>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>OpenAI API Key</label>
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                className="modern-input"
                                style={{ padding: '0.5rem', minHeight: 'auto', marginBottom: '1rem', fontSize: '14px' }}
                                placeholder="sk-..."
                            />
                        </>
                    )}

                    <button
                        onClick={() => {
                            if (window.confirm("Are you sure? This will clear all history and settings.")) {
                                localStorage.clear();
                                window.location.reload();
                            }
                        }}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            fontSize: '0.85rem',
                            backgroundColor: '#fee2e2',
                            color: '#b91c1c',
                            border: '1px solid #fecaca',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            marginBottom: '1rem',
                            fontWeight: '600'
                        }}
                    >
                        Clear All Data
                    </button>

                    <button
                        className="btn-hero"
                        style={{ width: '100%', padding: '0.5rem', fontSize: '1rem' }}
                        onClick={() => setShowSettings(false)}
                    >
                        Done
                    </button>
                </div>
            )}
        </>
    );
}
