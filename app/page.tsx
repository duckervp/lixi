'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import AdminGuard from '@/components/AdminGuard';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const router = useRouter();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    minAmount: 10000,
    maxAmount: 50000,
    quantity: 5,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/campaign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to create campaign');

      const data = await res.json();
      router.push(`/dashboard/${data.id}`);
    } catch (error) {
      console.error(error);
      alert(t('createError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminGuard>
      <main className="h-full overflow-hidden bg-stone-50 flex items-center justify-center p-4 no-scrollbar">
        <div className="bg-gradient-to-b from-red-700 to-red-900 border-2 border-yellow-500/50 shadow-2xl shadow-red-900/20 text-red-50 p-6 rounded-2xl w-full max-w-md relative overflow-hidden animate-in fade-in zoom-in duration-500">

          <div className="text-center mb-5">
            <h1 className="text-3xl font-bold text-yellow-400 mb-1 font-serif">Lì Xì Online</h1>
            <p className="text-red-100 font-medium opacity-90 text-sm">{t('createSubtitle')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-red-100 mb-1.5">{t('createMinAmount')}</label>
                <input
                  type="number"
                  value={formData.minAmount}
                  onChange={(e) => setFormData({ ...formData, minAmount: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 rounded-xl bg-white/95 text-gray-900 border-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400 font-mono font-medium"
                  required
                  min={1000}
                  placeholder="e.g. 10000"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-red-100 mb-1.5">{t('createMaxAmount')}</label>
                <input
                  type="number"
                  value={formData.maxAmount}
                  onChange={(e) => setFormData({ ...formData, maxAmount: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 rounded-xl bg-white/95 text-gray-900 border-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400 font-mono font-medium"
                  required
                  min={1000}
                  placeholder="e.g. 50000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-red-100 mb-1.5">{t('createQuantity')}</label>
              <input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                className="w-full px-3 py-2.5 rounded-xl bg-white/95 text-gray-900 border-none placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400 font-mono font-medium"
                required
                min={1}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-red-950 font-bold hover:shadow-lg hover:from-yellow-300 hover:to-yellow-500 transition-all active:scale-[0.98] py-3.5 rounded-xl flex items-center justify-center gap-2 text-base"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              {t('createButton')}
            </button>
          </form>

          {/* Footer decoration */}
          <div className="mt-5 text-center text-xs text-red-300/60 font-serif tracking-widest uppercase">
            {t('createFooter').replace('{year}', String(new Date().getFullYear()))}
          </div>
        </div>
      </main>
    </AdminGuard>
  );
}
