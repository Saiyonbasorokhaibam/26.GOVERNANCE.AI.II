import React, { useState, useEffect } from 'react';
import { Send, Mic, MicOff, Sparkles, Bot } from 'lucide-react';

export default function GrievanceInput({ onAnalyze, isAnalyzing, hasKey }) {
    const [text, setText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognizer = new SpeechRecognition();
            recognizer.continuous = false;
            recognizer.interimResults = false;
            recognizer.lang = 'en-US';

            recognizer.onstart = () => setIsListening(true);
            recognizer.onend = () => setIsListening(false);
            recognizer.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setText(prev => (prev ? prev + ' ' + transcript : transcript));
            };

            recognizer.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            setRecognition(recognizer);
        }
    }, []);

    const toggleListening = () => {
        if (!recognition) {
            alert("Your browser does not support voice input. Please use Google Chrome or Edge.");
            return;
        }
        if (isListening) {
            recognition.stop();
        } else {
            recognition.start();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() && hasKey) {
            onAnalyze(text);
        }
    };

    return (
        <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto', animation: 'fadeIn 1s ease' }}>
            <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.5rem', position: 'relative' }}>

                {/* AI Badge inside input */}
                <div style={{
                    position: 'absolute',
                    top: '-15px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '6px 16px',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
                    zIndex: 10
                }}>
                    <Sparkles size={14} /> SMART ANALYZER
                </div>

                <div style={{ position: 'relative' }}>
                    <textarea
                        className="modern-input"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Describe your issue in detail... (e.g. 'Street light is broken on MG Road since 3 days')"
                        required
                        disabled={isAnalyzing}
                        style={{
                            fontSize: '1.2rem',
                            padding: '2rem',
                            border: '1px solid var(--color-border)',
                            background: '#fcfcfc',
                            minHeight: '220px'
                        }}
                    />

                    {/* Voice Controls */}
                    <div style={{
                        position: 'absolute',
                        bottom: '20px',
                        right: '20px',
                        display: 'flex',
                        gap: '12px'
                    }}>
                        <button
                            type="button"
                            onClick={toggleListening}
                            className={`btn-mic ${isListening ? 'listening' : ''}`}
                            title="Speak grievance"
                        >
                            {isListening ? (
                                <>
                                    <div className="sound-wave">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                    <span style={{ fontSize: '0.85rem' }}>Listening...</span>
                                    <MicOff size={16} />
                                </>
                            ) : (
                                <>
                                    <Mic size={18} />
                                    <span style={{ fontSize: '0.85rem' }}>Voice Command</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                    <button
                        type="submit"
                        className="btn-hero"
                        disabled={isAnalyzing || !text.trim() || !hasKey}
                        style={{ width: '100%', justifyContent: 'center', padding: '1.25rem' }}
                    >
                        {isAnalyzing ? (
                            <>
                                <Bot className="animate-spin" size={24} />
                                PROCESSING INTELLIGENCE...
                            </>
                        ) : (
                            <>
                                GENERATE AI ANALYSIS <Sparkles size={20} />
                            </>
                        )}
                    </button>

                    {!hasKey && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: '#e11d48',
                            fontSize: '0.85rem',
                            fontWeight: '700',
                            padding: '10px 20px',
                            backgroundColor: '#fff1f2',
                            borderRadius: '100px',
                            border: '1px solid #fda4af'
                        }}>
                            Please configure your API Key or Demo Mode in Settings
                        </div>
                    )}
                </div>
            </form>
        </div>
    );
}
