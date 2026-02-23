'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import QRCode from 'react-qr-code';
import { Copy, Check, Pause, Play, XCircle, Banknote, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import AdminGuard from '@/components/AdminGuard';
import { useLanguage } from '@/context/LanguageContext';
import type { CampaignStatus } from '@/lib/db';

interface Campaign {
    id: string;
    minAmount: number;
    maxAmount: number;
    quantity: number;
    remainingQuantity: number;
    status: CampaignStatus;
}

interface Claim {
    id: string;
    name: string;
    bankName: string;
    bankAccount: string;
    amount: number;
    message?: string;
    createdAt: string;
    transferred: boolean;
}

const STATUS_STYLES: Record<CampaignStatus, string> = {
    active: 'bg-green-500/20 text-green-300 border-green-500/30',
    paused: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    cancelled: 'bg-red-500/20 text-red-300 border-red-500/30',
};

export default function Dashboard() {
    const params = useParams();
    const id = params?.id as string;
    const [campaign, setCampaign] = useState<Campaign | null>(null);
    const [claims, setClaims] = useState<Claim[]>([]);
    const [copied, setCopied] = useState(false);
    const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
    const [hostname, setHostname] = useState('');
    const [actionLoading, setActionLoading] = useState(false);
    const { t, lang } = useLanguage();

    const fetchData = useCallback(async () => {
        if (!id) return;
        try {
            const res = await fetch(`/api/campaign/${id}`);
            if (res.ok) {
                const data = await res.json();
                setCampaign(data.campaign);
                setClaims(data.claims);
            }
        } catch (error) {
            console.error('Error fetching data', error);
        }
    }, [id]);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setHostname(window.location.origin);
        }
        fetchData();
        const interval = setInterval(fetchData, 3000);
        return () => clearInterval(interval);
    }, [fetchData]);

    const handleCampaignAction = async (action: 'pause' | 'resume' | 'cancel') => {
        const confirmMsg =
            action === 'pause' ? t('dashboardConfirmPause') :
                action === 'resume' ? t('dashboardConfirmResume') :
                    t('dashboardConfirmCancel');

        if (!confirm(confirmMsg)) return;

        setActionLoading(true);
        try {
            const res = await fetch(`/api/campaign/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action }),
            });
            if (res.ok) {
                const data = await res.json();
                setCampaign(data.campaign);
            }
        } catch (err) {
            console.error('Campaign action failed', err);
        } finally {
            setActionLoading(false);
        }
    };

    const handleToggleTransferred = async (claimId: string, current: boolean) => {
        // Optimistic update
        setClaims(prev => prev.map(c => c.id === claimId ? { ...c, transferred: !current } : c));
        try {
            await fetch(`/api/claim/${claimId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ transferred: !current }),
            });
        } catch (err) {
            // Revert on failure
            setClaims(prev => prev.map(c => c.id === claimId ? { ...c, transferred: current } : c));
            console.error('Toggle transferred failed', err);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(claimUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const copyBankAccount = (claimId: string, account: string) => {
        navigator.clipboard.writeText(account);
        setCopiedAccount(claimId);
        setTimeout(() => setCopiedAccount(null), 2000);
    };

    if (!campaign) return <AdminGuard><div className="p-10 text-center">Loading...</div></AdminGuard>;

    const claimUrl = `${hostname}/claim/${id}`;
    const status = campaign.status ?? 'active';
    const statusLabel =
        status === 'active' ? t('dashboardStatusActive') :
            status === 'paused' ? t('dashboardStatusPaused') :
                t('dashboardStatusCancelled');

    const transferredCount = claims.filter(c => c.transferred).length;

    return (
        <AdminGuard>
            {/* Full-height two-column layout, no outer scroll */}
            <div className="h-full bg-stone-50 flex flex-col md:flex-row overflow-hidden">

                {/* ── Sidebar ── scrollable internally so it never overflows */}
                <div className="md:w-80 lg:w-96 flex-shrink-0 md:h-full overflow-y-auto no-scrollbar bg-gradient-to-b from-red-800 to-red-900 text-white shadow-xl z-10">
                    <div className="flex flex-col items-center text-center p-6 gap-5 min-h-full justify-center">

                        <h1 className="text-2xl font-bold text-yellow-400 font-serif">{t('dashboardTitle')}</h1>

                        {/* Status Badge */}
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${STATUS_STYLES[status]}`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                            {statusLabel}
                        </div>

                        {/* QR Code */}
                        <div className="bg-white p-3 rounded-xl shadow-2xl border-4 border-yellow-500 transform hover:scale-105 transition-transform">
                            <QRCode value={claimUrl} size={160} />
                        </div>

                        {/* Claim URL */}
                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm p-2.5 rounded-xl w-full border border-white/20">
                            <div className="text-xs text-red-100 truncate flex-1 text-left px-2 font-mono">
                                {claimUrl}
                            </div>
                            <button onClick={copyToClipboard} className="p-2 hover:bg-white/20 rounded-lg transition text-white flex-shrink-0" aria-label="Copy Link">
                                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                            </button>
                        </div>

                        {/* Statistics */}
                        <div className="bg-black/20 p-4 rounded-2xl w-full text-left backdrop-blur-sm border border-white/10">
                            <h3 className="font-bold text-yellow-400 mb-3 text-xs border-b border-white/10 pb-2 uppercase tracking-wider">{t('dashboardStatistics')}</h3>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-red-100">{t('dashboardTotalEnvelopes')}</span>
                                <span className="font-bold text-white font-mono">{campaign.quantity}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-red-100">{t('dashboardClaimed')}</span>
                                <span className="font-bold text-green-400 font-mono">{campaign.quantity - campaign.remainingQuantity}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-red-100">{t('dashboardRemaining')}</span>
                                <span className="font-bold text-yellow-400 font-mono text-lg">{campaign.remainingQuantity}</span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-white/10">
                                <span className="text-sm text-red-100">{t('dashboardTransferred')}</span>
                                <span className="font-bold text-blue-300 font-mono">{transferredCount} / {claims.length}</span>
                            </div>
                        </div>

                        {/* Campaign Actions */}
                        {status !== 'cancelled' && (
                            <div className="flex flex-col gap-2 w-full">
                                {status === 'active' ? (
                                    <button
                                        onClick={() => handleCampaignAction('pause')}
                                        disabled={actionLoading}
                                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/40 text-yellow-300 font-semibold text-sm transition-all disabled:opacity-50"
                                    >
                                        <Pause className="w-4 h-4" />
                                        {t('dashboardPause')}
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleCampaignAction('resume')}
                                        disabled={actionLoading}
                                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-green-500/20 hover:bg-green-500/30 border border-green-500/40 text-green-300 font-semibold text-sm transition-all disabled:opacity-50"
                                    >
                                        <Play className="w-4 h-4" />
                                        {t('dashboardResume')}
                                    </button>
                                )}
                                <button
                                    onClick={() => handleCampaignAction('cancel')}
                                    disabled={actionLoading}
                                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 font-semibold text-sm transition-all disabled:opacity-50"
                                >
                                    <XCircle className="w-4 h-4" />
                                    {t('dashboardCancel')}
                                </button>
                            </div>
                        )}

                        <Link href="/" className="text-sm text-red-200 hover:text-white hover:underline transition-colors">
                            {t('dashboardCreateNew')}
                        </Link>
                    </div>
                </div>

                {/* ── Main Content ── independently scrollable */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-stone-50">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3 font-serif">
                        {t('dashboardWinnersList')}
                        <span className="text-sm font-sans font-normal text-white bg-red-600 px-3 py-1 rounded-full shadow-sm">
                            {claims.length}
                        </span>
                    </h2>

                    <div className="grid gap-4 pb-6">
                        {claims.length === 0 ? (
                            <div className="text-center py-24 bg-white rounded-2xl shadow-sm border border-gray-100">
                                <div className="text-gray-300 text-6xl mb-4">🧧</div>
                                <p className="text-gray-500 font-medium">{t('dashboardNoClaimsYet')}</p>
                                <p className="text-sm text-gray-400 mt-1">{t('dashboardWaiting')}</p>
                            </div>
                        ) : (
                            claims.map((claim) => (
                                <div
                                    key={claim.id}
                                    className={`bg-white p-5 rounded-2xl shadow-sm border flex flex-col sm:flex-row justify-between items-start sm:items-center hover:shadow-md transition-all gap-3 ${claim.transferred ? 'border-green-200 bg-green-50/50' : 'border-gray-100'
                                        }`}
                                >
                                    {/* Left: name + bank info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                            <h3 className={`font-bold text-xl font-serif ${claim.transferred ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                                {claim.name}
                                            </h3>
                                            {claim.transferred && (
                                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                                                    <Check className="w-3 h-3" />
                                                    {t('dashboardTransferred')}
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-sm text-gray-500 flex flex-col gap-1">
                                            <span className="flex items-center gap-2 flex-wrap">
                                                <span className="font-medium text-gray-700">{claim.bankName}</span>
                                                <span className="text-gray-300">•</span>
                                                <span className="font-mono text-gray-600 bg-gray-50 px-2 py-0.5 rounded border border-gray-100">{claim.bankAccount}</span>
                                                <button
                                                    onClick={() => copyBankAccount(claim.id, claim.bankAccount)}
                                                    className="p-1 rounded hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700"
                                                    aria-label="Copy bank account"
                                                >
                                                    {copiedAccount === claim.id
                                                        ? <Check className="w-3.5 h-3.5 text-green-500" />
                                                        : <Copy className="w-3.5 h-3.5" />}
                                                </button>
                                            </span>
                                            {claim.message && (
                                                <span className="italic text-gray-400 text-xs">&quot;{claim.message}&quot;</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Right: amount + transfer button */}
                                    <div className="flex items-center gap-3 flex-shrink-0">
                                        <div className="text-right">
                                            <div className={`text-xl font-bold font-serif ${claim.transferred ? 'text-gray-400 line-through' : 'text-red-600'}`}>
                                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(claim.amount)}
                                            </div>
                                            <div className="text-xs text-gray-400 font-medium mt-1">
                                                {new Date(claim.createdAt).toLocaleTimeString(lang === 'vi' ? 'vi-VN' : 'en-US')}
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleToggleTransferred(claim.id, claim.transferred)}
                                            title={claim.transferred ? t('dashboardUnmarkTransferred') : t('dashboardMarkTransferred')}
                                            className={`p-2.5 rounded-xl border transition-all flex-shrink-0 ${claim.transferred
                                                ? 'bg-green-100 border-green-300 text-green-600 hover:bg-green-200'
                                                : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600'
                                                }`}
                                        >
                                            {claim.transferred
                                                ? <RotateCcw className="w-4 h-4" />
                                                : <Banknote className="w-4 h-4" />
                                            }
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AdminGuard>
    );
}
