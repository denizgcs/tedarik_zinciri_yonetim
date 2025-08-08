
import React, { useState, useCallback } from 'react';
import { generateReport } from '../../services/geminiService';
import { useData } from '../../hooks/useData';
import { FileText, Loader2, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const AdminReporting: React.FC = () => {
    const [query, setQuery] = useState('');
    const [report, setReport] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { users, products, orders } = useData();

    const handleGenerateReport = useCallback(async () => {
        if (!query) {
            setReport('Lütfen analiz için bir soru sorun.');
            return;
        }
        setIsLoading(true);
        setReport('');
        try {
            const result = await generateReport(query, { users, products, orders });
            setReport(result);
        } catch (error) {
            console.error(error);
            setReport('Rapor oluşturulurken bir hata oluştu.');
        } finally {
            setIsLoading(false);
        }
    }, [query, users, products, orders]);

    const exampleQueries = [
      "En çok sipariş veren müşteri kim ve toplam ne kadar harcama yapmış?",
      "Hangi ürün en çok satıyor? Toplam satış adedi ve geliri nedir?",
      "Tedarikçi bazında toplam satış gelirlerini karşılaştır.",
      "Stok seviyesi 10'un altında olan ürünler hangileri?",
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <FileText className="w-8 h-8 text-primary-600" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Gemini Destekli Raporlama</h1>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="query" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                           Veri Analizi Sorunuz
                        </label>
                        <textarea
                            id="query"
                            rows={3}
                            className="w-full p-2 border border-slate-300 rounded-md focus:ring-primary-500 focus:border-primary-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                            placeholder="Örn: En çok satan ürün hangisidir?"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                     <div className="flex flex-wrap gap-2">
                        {exampleQueries.map((q, i) => (
                           <button key={i} onClick={() => setQuery(q)} disabled={isLoading} className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded-full hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                              {q}
                           </button>
                        ))}
                     </div>
                    <div>
                        <button
                            onClick={handleGenerateReport}
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white px-4 py-3 rounded-lg hover:bg-primary-700 transition-colors disabled:bg-primary-400 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Analiz Ediliyor...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-5 h-5" />
                                    Rapor Oluştur
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {(isLoading || report) && (
                 <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-4">Analiz Sonucu</h2>
                    {isLoading && !report && (
                         <div className="flex justify-center items-center h-40">
                             <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
                         </div>
                    )}
                    {report && (
                        <div className="prose prose-slate dark:prose-invert max-w-none">
                            <ReactMarkdown>{report}</ReactMarkdown>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminReporting;
