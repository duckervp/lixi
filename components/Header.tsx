'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Gift, List } from 'lucide-react';
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function Header(): React.JSX.Element {
    const pathname = usePathname();
    const isClaimPage = pathname?.startsWith('/claim');
    const { lang, setLang, t } = useLanguage();

    return (
        <header className="bg-gradient-to-r from-red-800 via-red-700 to-red-900 text-white shadow-lg sticky top-0 z-50 border-b border-yellow-500/30">
            <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:text-yellow-400 transition-colors font-serif">
                    <Gift className="w-6 h-6 text-yellow-500" />
                    <span>Lì Xì Online</span>
                </Link>

                <div className="flex items-center gap-2">
                    {!isClaimPage && (
                        <nav className="flex gap-1">
                            <Link href="/" className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-white/10 transition-all text-sm font-medium">
                                <Gift className="w-4 h-4" />
                                {t('headerCreate')}
                            </Link>
                            <Link href="/campaigns" className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-white/10 transition-all text-sm font-medium">
                                <List className="w-4 h-4" />
                                {t('headerCampaigns')}
                            </Link>
                        </nav>
                    )}

                    {/* Language switcher */}
                    <div className="flex items-center bg-white/10 rounded-lg p-0.5 ml-2 border border-white/20">
                        <button
                            onClick={() => setLang('en')}
                            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${lang === 'en' ? 'bg-yellow-400 text-red-900' : 'text-white/70 hover:text-white'}`}
                        >
                            EN
                        </button>
                        <button
                            onClick={() => setLang('vi')}
                            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${lang === 'vi' ? 'bg-yellow-400 text-red-900' : 'text-white/70 hover:text-white'}`}
                        >
                            VI
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
