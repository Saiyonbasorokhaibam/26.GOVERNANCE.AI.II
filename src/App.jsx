import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import GrievanceInput from './components/GrievanceInput';
import AnalysisResult from './components/AnalysisResult';
import DepartmentContacts from './components/DepartmentContacts';
import InsightsDashboard from './components/InsightsDashboard';
import Chatbot from './components/Chatbot';
import TrackStatus from './components/TrackStatus';
import { analyzeGrievance, mockAnalyzeGrievance } from './services/aiService';
import { ShieldCheck, Bot, ArrowRight, Zap, Headphones, Lock, Check, Send } from 'lucide-react';

function App() {
    const [result, setResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('grievance_history');
        return saved ? JSON.parse(saved) : [];
    });
    const [error, setError] = useState(null);

    const [apiKey, setApiKey] = useState(() => localStorage.getItem('openai_apikey') || '');
    const [isDemoMode, setIsDemoMode] = useState(() => localStorage.getItem('demo_mode') === 'true');

    useEffect(() => {
        localStorage.setItem('grievance_history', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        localStorage.setItem('openai_apikey', apiKey);
    }, [apiKey]);

    useEffect(() => {
        localStorage.setItem('demo_mode', isDemoMode);
    }, [isDemoMode]);

    // Navigation State
    const [currentView, setCurrentView] = useState('home');

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleAnalyze = async (text) => {
        setIsAnalyzing(true);
        setError(null);
        setResult(null);
        setIsSubmitted(false);

        try {
            let data;
            if (isDemoMode) {
                data = await mockAnalyzeGrievance(text);
            } else {
                data = await analyzeGrievance(text, apiKey);
            }

            setResult(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleFinalSubmit = () => {
        if (result) {
            setHistory(prev => [result, ...prev]);
            setIsSubmitted(true);
            setTimeout(() => {
                setResult(null);
                setIsSubmitted(false);
                // Optionally scroll to top or show success toast
            }, 3000);
        }
    };

    const renderContent = () => {
        switch (currentView) {
            case 'contacts':
                return <DepartmentContacts />;

            case 'history':
                return <TrackStatus history={history} />;

            case 'insights':
                return (
                    <div className="container" style={{ paddingTop: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 style={{ margin: 0 }}>Analytics Dashboard</h2>
                            <span className="badge badge-info">Admin View</span>
                        </div>
                        <InsightsDashboard history={history} />
                    </div>
                );

            case 'home':
            default:
                return (
                    <div style={{ animation: 'fadeIn 0.8s ease-out' }}>
                        {/* Hero Section */}
                        <section className="hero">
                            <div className="hero-badge">
                                <ShieldCheck size={16} /> AI-Powered Government Intelligence
                            </div>
                            <h1 className="hero-title">
                                Resolve Grievances <br />
                                <span className="brand-highlight">Faster with Intelligence</span>
                            </h1>
                            <p className="hero-subtitle">
                                Our platform uses advanced AI to automatically categorize, prioritize, and route
                                your concerns to the right department in seconds.
                            </p>

                            <GrievanceInput
                                onAnalyze={handleAnalyze}
                                isAnalyzing={isAnalyzing}
                                hasKey={!!apiKey || isDemoMode}
                            />

                            {/* Result Display - Now directly below Input */}
                            {(result || isSubmitted) && (
                                <div style={{
                                    maxWidth: '900px',
                                    margin: '3rem auto 0 auto',
                                    animation: 'slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                                    textAlign: 'left'
                                }}>
                                    {!isSubmitted ? (
                                        <>
                                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                                <div className="hero-badge" style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', border: 'none' }}>
                                                    <Bot size={14} /> AI PRE-ANALYSIS COMPLETE
                                                </div>
                                                <h3 style={{ fontSize: '1.75rem', fontWeight: '800', marginTop: '0.5rem' }}>Review Intelligence Report</h3>
                                                <p style={{ color: 'var(--color-text-muted)' }}>Verify categorization and priority before official routing</p>
                                            </div>
                                            <AnalysisResult result={result} />
                                            <div style={{
                                                marginTop: '2.5rem',
                                                display: 'flex',
                                                gap: '1.5rem',
                                                justifyContent: 'center'
                                            }}>
                                                <button
                                                    onClick={() => setResult(null)}
                                                    className="btn-outline"
                                                    style={{ padding: '1rem 2.5rem', borderRadius: '100px' }}
                                                >
                                                    Discard & Rewrite
                                                </button>
                                                <button
                                                    onClick={handleFinalSubmit}
                                                    className="btn-hero"
                                                    style={{ padding: '1rem 3.5rem' }}
                                                >
                                                    CONFIRM & FILE REPORT <Send size={20} />
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="glass-card" style={{
                                            padding: '4rem',
                                            textAlign: 'center',
                                            background: '#f0f9ff',
                                            border: '2px solid #3b82f6',
                                            animation: 'fadeIn 0.5s ease-out'
                                        }}>
                                            <div style={{
                                                backgroundColor: '#3b82f6',
                                                color: 'white',
                                                width: '72px', height: '72px', borderRadius: '50%',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                margin: '0 auto 2rem auto',
                                                boxShadow: '0 10px 20px rgba(59,130,246,0.3)'
                                            }}>
                                                <Check size={36} strokeWidth={3} />
                                            </div>
                                            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '1rem' }}>Report Filed Successfully</h2>
                                            <p style={{ color: '#64748b', fontSize: '1.2rem', maxWidth: '500px', margin: '0 auto 2rem auto' }}>
                                                Your grievance is now being handled by the <strong style={{ color: '#3b82f6' }}>{result?.category}</strong> department.
                                            </p>
                                            <div style={{
                                                display: 'inline-block',
                                                padding: '1rem 2rem',
                                                background: 'white',
                                                borderRadius: '16px',
                                                border: '1px solid #e2e8f0',
                                                fontSize: '1rem',
                                                fontWeight: '700',
                                                color: '#1e293b'
                                            }}>
                                                Tracking ID: <span style={{ color: '#3b82f6', fontFamily: 'monospace', fontSize: '1.2rem' }}>{result?.trackingId}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Trust Markers */}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: '3rem',
                                marginTop: '4rem',
                                color: 'var(--color-text-muted)',
                                fontSize: '0.85rem',
                                fontWeight: '700',
                                letterSpacing: '0.05em'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Zap size={16} color="var(--color-primary)" /> 99.8% ACCURACY
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Headphones size={16} color="var(--color-primary)" /> 24/7 SUPPORT
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Lock size={16} color="var(--color-primary)" /> SECURE DATA
                                </div>
                            </div>
                        </section>

                        {/* Features Section */}
                        <section className="container" style={{ paddingBottom: '8rem' }}>
                            <div className="features-grid">
                                <FeatureCard
                                    icon={<Bot size={32} />}
                                    title="AI Pre-Analysis"
                                    desc="Neural networks identify the core issue, emotional intent, and category automatically."
                                />
                                <FeatureCard
                                    icon={<ShieldCheck size={32} />}
                                    title="Smart Priority"
                                    desc="Emergency or high-impact reports are instantly escalated to senior nodal officers."
                                />
                                <FeatureCard
                                    icon={<ArrowRight size={32} />}
                                    title="Direct Routing"
                                    desc="Clean, actionable data is synced specifically with the department best suited to resolve it."
                                />
                            </div>

                            {error && (
                                <div style={{
                                    maxWidth: '800px',
                                    margin: '4rem auto 0 auto',
                                    padding: '1.5rem',
                                    backgroundColor: '#fff1f2',
                                    color: '#e11d48',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid #fda4af',
                                    textAlign: 'center',
                                    fontWeight: '600'
                                }}>
                                    {error}
                                </div>
                            )}
                        </section>
                    </div>
                );
        }
    };

    return (
        <div className="App">
            <Header
                apiKey={apiKey}
                setApiKey={setApiKey}
                isDemoMode={isDemoMode}
                setIsDemoMode={setIsDemoMode}
                setCurrentView={setCurrentView}
            />

            {renderContent()}

            <Chatbot
                apiKey={apiKey}
                isDemoMode={isDemoMode}
            />

            <Footer />
        </div>
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="glass-card feature-card">
            <div className="feature-icon">
                {icon}
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.7', fontSize: '0.95rem' }}>{desc}</p>
        </div>
    );
}

export default App;
