'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Loader2, ArrowRight } from 'lucide-react';
import AdminGuard from '@/components/AdminGuard';
import { useLanguage } from '@/context/LanguageContext';

interface Campaign {
    id: string;
    minAmount: number;
    maxAmount: number;
    quantity: number;
    remainingQuantity: number;
    createdAt: string;
    status?: 'active' | 'paused' | 'cancelled';
}

export default function CampaignList() {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [loading, setLoading] = useState(true);
    const { t, lang } = useLanguage();

    useEffect(() => {
        fetch('/api/campaign/list')
            .then(res => res.json())
            .then(data => {
                setCampaigns(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="min-h-[50vh] flex items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-red-600" /></div>;
    }

    return (
        <AdminGuard>
            <div className="max-w-5xl mx-auto p-6">
                <h1 className="text-3xl font-bold text-red-800 mb-8 font-serif">{t('campaignsTitle')}</h1>

                {campaigns.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
                        <p className="text-gray-500 mb-4">{t('campaignsEmpty')}</p>
                        <Link href="/" className="inline-flex items-center gap-2 text-red-600 font-medium hover:underline">
                            {t('campaignsCreateFirst')} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {campaigns.map(campaign => (
                            <Link
                                href={`/dashboard/${campaign.id}`}
                                key={campaign.id}
                                className="bg-white p-6 rounded-xl shadow-lg border border-red-100 hover:shadow-2xl hover:border-red-200 transition-all group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-red-600 to-red-800 transform rotate-45 translate-x-12 -translate-y-12 group-hover:scale-110 transition-transform"></div>
                                <div className="absolute top-2 right-2 flex flex-col items-end gap-2 z-10">
                                    <div className={`px-2 py-1 rounded-md text-xs font-bold border ${campaign.status === 'active' ? 'bg-green-100 text-green-700 border-green-200' :
                                            campaign.status === 'paused' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                                                'bg-red-100 text-red-700 border-red-200'
                                        }`}>
                                        {campaign.status === 'active' ? t('dashboardStatusActive') :
                                            campaign.status === 'paused' ? t('dashboardStatusPaused') :
                                                t('dashboardStatusCancelled')}
                                    </div>
                                    {campaign.status === 'active' && (
                                        <div className="relative">
                                            <div className="w-2 h-2 rounded-full bg-yellow-400/50 animate-ping absolute"></div>
                                            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-between items-start mb-6 relative">
                                    <div>
                                        <div className="text-xs font-bold text-red-600 mb-1 uppercase tracking-wider">{t('campaignLabel')}</div>
                                        <h3 className="font-bold text-gray-900 text-xl font-serif">Fortune #{campaign.id.slice(0, 4)}</h3>
                                        <span className="text-xs text-gray-400 font-medium">{new Date(campaign.createdAt).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US')}</span>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-8">
                                    <div className="flex justify-between text-sm py-1 border-b border-gray-50">
                                        <span className="text-gray-500">{t('campaignBudgetRange')}</span>
                                        <span className="font-bold text-gray-900 font-mono">
                                            {new Intl.NumberFormat('vi-VN', { notation: 'compact' }).format(campaign.minAmount)} - {new Intl.NumberFormat('vi-VN', { notation: 'compact' }).format(campaign.maxAmount)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm py-1 border-b border-gray-50">
                                        <span className="text-gray-500">{t('campaignTotalEnvelopes')}</span>
                                        <span className="font-bold text-gray-900">{campaign.quantity}</span>
                                    </div>
                                    <div className="flex justify-between text-sm py-1">
                                        <span className="text-gray-500">{t('campaignRemaining')}</span>
                                        <span className={`font-bold ${campaign.remainingQuantity === 0 ? 'text-gray-400' : 'text-red-600 text-lg'}`}>
                                            {campaign.remainingQuantity}
                                        </span>
                                    </div>
                                </div>

                                <div className="w-full bg-red-50 text-red-800 py-3 rounded-lg text-center font-bold text-sm uppercase tracking-wide group-hover:bg-red-600 group-hover:text-white transition-colors">
                                    {t('campaignViewDashboard')}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </AdminGuard>
    );
}
