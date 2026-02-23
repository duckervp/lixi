'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import confetti from 'canvas-confetti';
import { Gift, Loader2, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WISHES } from '@/lib/i18n';

const VN_BANKS = [
    'Vietcombank', 'Techcombank', 'MBBank', 'VPBank', 'ACB', 'BIDV',
    'Agribank', 'TPBank', 'VIB', 'Sacombank', 'HDBank', 'VietinBank'
];

export default function ClaimPage() {
    const params = useParams();
    const id = params?.id as string;
    const { t, lang } = useLanguage();

    const [step, setStep] = useState<'LOADING' | 'FORM' | 'OPENING' | 'RESULT' | 'ERROR'>('LOADING');
    const [error, setError] = useState('');
    const [campaign, setCampaign] = useState<any>(null);
    const [amount, setAmount] = useState(0);
    const [wish, setWish] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        bankName: VN_BANKS[0],
        bankAccount: '',
        message: '',
    });

    useEffect(() => {
        if (!id) return;
        fetch(`/api/campaign/${id}`)
            .then(res => res.json())
            .then(data => {
                if (data.error) {
                    setError(data.error);
                    setStep('ERROR');
                } else {
                    setCampaign(data.campaign);
                    const status = data.campaign.status ?? 'active';
                    if (status === 'paused') {
                        setError(t('claimPaused'));
                        setStep('ERROR');
                    } else if (status === 'cancelled') {
                        setError(t('claimCancelled'));
                        setStep('ERROR');
                    } else if (data.campaign.remainingQuantity <= 0) {
                        setError(t('claimEnded'));
                        setStep('ERROR');
                    } else {
                        setStep('FORM');
                    }
                }
            })
            .catch(() => {
                setError(t('claimConnError'));
                setStep('ERROR');
            });
    }, [id, t, lang]);

    const handleClaim = async (e: React.FormEvent) => {
        e.preventDefault();
        setStep('OPENING');

        // Pick a random wish in the current language
        const wishes = WISHES[lang];
        const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
        setWish(randomWish);

        try {
            const res = await fetch('/api/claim', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    campaignId: id,
                    ...formData
                })
            });

            const data = await res.json();

            if (!res.ok) {
                const code = data.code;
                if (code === 'PAUSED') throw new Error(t('claimPaused'));
                if (code === 'CANCELLED') throw new Error(t('claimCancelled'));
                if (code === 'EMPTY') throw new Error(t('claimEnded'));
                throw new Error(data.error || 'Claim failed');
            }

            // Success!
            setTimeout(() => {
                setAmount(data.amount);
                setStep('RESULT');
                fireConfetti();
            }, 2000); // 2s delay for animation

        } catch (err: any) {
            setError(err.message);
            setStep('ERROR');
        }
    };

    const fireConfetti = () => {
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#EF4444', '#F59E0B'] // Red/Gold
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#EF4444', '#F59E0B']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };
        frame();
    };

    if (step === 'LOADING') {
        return <div className="h-full bg-red-800 flex items-center justify-center text-white"><Loader2 className="animate-spin w-8 h-8" /></div>;
    }

    if (step === 'ERROR') {
        return (
            <div className="h-full bg-red-900 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center my-auto">
                    <div className="text-red-500 text-5xl mb-4">:(</div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">{t('claimErrorTitle')}</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <div className="text-sm text-gray-400">{t('claimErrorFooter')}</div>
                </div>
            </div>
        );
    }

    if (step === 'RESULT') {
        return (
            <div className="h-full bg-stone-50 flex items-center justify-center p-4 relative">
                <div className="bg-gradient-to-b from-red-700 to-red-900 border-2 border-yellow-500/50 shadow-2xl shadow-red-900/20 text-red-50 p-8 rounded-3xl max-w-md w-full text-center relative z-10 animate-in zoom-in duration-500 border-4 border-yellow-500">
                    <h1 className="text-3xl font-bold text-yellow-400 mb-2 font-serif">{t('claimCongrats')}</h1>
                    <p className="text-red-100 font-medium text-lg mb-6 italic opacity-90">&quot;{wish}&quot;</p>

                    <div className="bg-white/10 rounded-xl p-6 mb-6 border border-yellow-500/30 backdrop-blur-sm">
                        <span className="block text-red-100 text-sm mb-1 uppercase tracking-wider">{t('claimReceived')}</span>
                        <span className="block text-5xl font-extrabold text-white drop-shadow-sm font-serif">
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)}
                        </span>
                    </div>

                    <div className="text-sm text-red-200/80 leading-relaxed">
                        {t('claimTransferNote')}<br />
                        <span className="font-bold text-white">{formData.bankName}</span> - <span className="font-bold text-white font-mono">{formData.bankAccount}</span><br />
                        {t('claimTransferNote2')}
                    </div>
                </div>
            </div>
        );
    }

    if (step === 'OPENING') {
        return (
            <div className="h-full bg-red-900 flex flex-col items-center justify-center p-4">
                <div className="animate-bounce">
                    <Gift className="w-32 h-32 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                </div>
                <h2 className="text-white text-xl mt-8 font-bold animate-pulse font-serif tracking-widest">{t('claimOpening')}</h2>
            </div>
        );
    }

    return (
        <div className="h-full bg-stone-50 flex items-center justify-center p-4 overflow-y-auto no-scrollbar">
            <div className="bg-gradient-to-b from-red-700 to-red-900 border-2 border-yellow-500/50 shadow-2xl shadow-red-900/20 text-red-50 p-6 rounded-2xl w-full max-w-md my-auto">
                <div className="text-center mb-6">
                    <h1 className="text-3xl font-bold text-yellow-400 font-serif mb-1">{t('claimTitle')}</h1>
                    <p className="text-red-100/80 text-sm">{t('claimSubtitle')}</p>
                </div>

                <form onSubmit={handleClaim} className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-red-100 mb-2">{t('claimName')}</label>
                        <input
                            required
                            className="w-full px-4 py-3 rounded-xl bg-white/95 text-gray-900 border-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400 font-medium"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder={t('claimNamePlaceholder')}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-5">
                        <div>
                            <label className="block text-sm font-semibold text-red-100 mb-2">{t('claimBank')}</label>
                            <div className="relative">
                                <select
                                    className="w-full px-4 py-3 rounded-xl bg-white/95 text-gray-900 border-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400 font-medium appearance-none"
                                    value={formData.bankName}
                                    onChange={e => setFormData({ ...formData, bankName: e.target.value })}
                                >
                                    {VN_BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                                    <option value="Other">{t('claimOtherBank')}</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-red-100 mb-2">{t('claimBankAccount')}</label>
                            <input
                                required
                                className="w-full px-4 py-3 rounded-xl bg-white/95 text-gray-900 border-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400 font-medium font-mono"
                                value={formData.bankAccount}
                                onChange={e => setFormData({ ...formData, bankAccount: e.target.value })}
                                placeholder={t('claimBankAccountPlaceholder')}
                                inputMode="numeric"
                                type="tel"
                                pattern="[0-9]*"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-red-100 mb-2">{t('claimMessage')}</label>
                        <textarea
                            className="w-full px-4 py-3 rounded-xl bg-white/95 text-gray-900 border-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400 font-medium"
                            value={formData.message}
                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                            placeholder={t('claimMessagePlaceholder')}
                            rows={2}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-red-950 font-bold hover:shadow-lg hover:from-yellow-300 hover:to-yellow-500 transition-all active:scale-[0.98] py-4 rounded-xl flex items-center justify-center gap-2 text-lg shadow-xl"
                    >
                        <Gift className="w-5 h-5" />
                        {t('claimButton')}
                    </button>
                </form>
            </div>
        </div>
    );
}
