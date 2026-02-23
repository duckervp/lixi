'use client';

import { useState, useEffect } from 'react';
import { Lock, KeyRound } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const ADMIN_PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || '2026'; // Fallback for development

export default function AdminGuard({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const { t } = useLanguage();

    useEffect(() => {
        // Check localStorage on mount
        const auth = localStorage.getItem('admin_auth');
        if (auth === 'true') {
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === ADMIN_PIN) {
            localStorage.setItem('admin_auth', 'true');
            setIsAuthenticated(true);
        } else {
            setError(t('adminIncorrectPin'));
            setPin('');
        }
    };

    if (loading) return null;

    if (!isAuthenticated) {
        return (
            <div className="h-dvh w-screen overflow-hidden flex items-center justify-center p-4 bg-stone-50 no-scrollbar">
                <div className="bg-gradient-to-b from-red-700 to-red-900 border-2 border-yellow-500/50 shadow-2xl shadow-red-900/20 text-red-50 p-10 rounded-2xl w-full max-w-sm border-t-8 border-yellow-500 relative">
                    <div className="flex justify-center mb-6">
                        <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm border border-white/20">
                            <Lock className="w-8 h-8 text-yellow-400" />
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-center text-yellow-50 mb-2 font-serif">{t('adminTitle')}</h2>
                    <p className="text-center text-red-200 mb-8 text-sm">{t('adminSubtitle')}</p>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <input
                                type="password"
                                className="w-full px-4 py-3 text-center text-2xl tracking-widest rounded-xl bg-white/95 text-gray-900 border-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400 font-bold"
                                placeholder="••••"
                                value={pin}
                                onChange={e => { setPin(e.target.value); setError(''); }}
                                maxLength={4}
                                autoFocus
                            />
                            {error && <p className="text-yellow-300 text-sm text-center mt-2 font-medium">{error}</p>}
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-red-950 font-bold hover:shadow-lg hover:from-yellow-300 hover:to-yellow-500 transition-all active:scale-[0.98] py-3 rounded-xl flex items-center justify-center gap-2"
                        >
                            <KeyRound className="w-4 h-4" />
                            {t('adminUnlock')}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
