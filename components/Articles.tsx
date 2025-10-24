import React, { useState } from 'react';
import { ARTICLES_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';
import { summarizeArticle } from '../services/geminiService';
import { marked } from 'marked';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></span>
  </h2>
);

const ArticleCard: React.FC<{
    title: string;
    summary: string;
    image: string;
    date: string;
    link: string;
}> = ({ title, summary, image, date, link }) => {
    const { t, language } = useLocalization();
    const [isSummaryOpen, setIsSummaryOpen] = useState(false);
    const [summaryText, setSummaryText] = useState('');
    const [isSummarizing, setIsSummarizing] = useState(false);

    const handleSummarize = async () => {
        setIsSummarizing(true);
        setIsSummaryOpen(true);
        try {
            const result = await summarizeArticle(summary, language);
            setSummaryText(result);
        } catch (error) {
            console.error("Error summarizing article:", error);
            setSummaryText("Sorry, couldn't generate a summary at this time.");
        } finally {
            setIsSummarizing(false);
        }
    };

    return (
        <>
            <div className="glass-card flex flex-col overflow-hidden group h-full transition-transform transform hover:-translate-y-1">
                <div className="relative">
                    <img 
                        src={image} 
                        alt={title} 
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <span className="absolute top-4 right-4 bg-slate-900/50 backdrop-blur-sm text-xs font-semibold text-slate-300 px-3 py-1.5 rounded-full border border-slate-700">
                        {date}
                    </span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-slate-100 mb-3">{title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-grow">{summary}</p>
                    <div className="mt-auto flex flex-wrap gap-4 items-center justify-between">
                        <a href={link} target="_blank" rel="noopener noreferrer" className="text-sky-400 font-semibold hover:text-sky-300 transition-colors duration-300 inline-flex items-center">
                            {t.ARTICLES.readMore}
                            <i className="ms-2 fab fa-linkedin"></i>
                        </a>
                        <button onClick={handleSummarize} className="text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors bg-teal-500/10 px-3 py-1.5 rounded-full border border-teal-500/20">
                            {t.ARTICLES.summarize}
                        </button>
                    </div>
                </div>
            </div>

            {isSummaryOpen && (
                <div 
                  className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-fade-in-up"
                  style={{ animationDuration: '300ms' }}
                  onClick={() => setIsSummaryOpen(false)}
                >
                    <div className="glass-card w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-lg font-bold text-sky-400 mb-4">{t.ARTICLES.summaryTitle}</h3>
                        {isSummarizing ? (
                             <div className="flex items-center justify-center gap-2 min-h-[100px]">
                                <span className="w-2.5 h-2.5 bg-sky-400 rounded-full animate-pulse"></span>
                                <span className="w-2.5 h-2.5 bg-sky-400 rounded-full animate-pulse [animation-delay:0.2s]"></span>
                                <span className="w-2.5 h-2.5 bg-sky-400 rounded-full animate-pulse [animation-delay:0.4s]"></span>
                              </div>
                        ) : (
                            <div className="markdown-content text-slate-200" dangerouslySetInnerHTML={{ __html: marked.parse(summaryText) }}></div>
                        )}
                         <button 
                            onClick={() => setIsSummaryOpen(false)} 
                            className="mt-6 w-full bg-white/5 text-slate-100 font-bold py-2 px-6 rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300"
                         >
                           {t.ARTICLES.close}
                         </button>
                    </div>
                </div>
            )}
        </>
    );
};

const Articles: React.FC = () => {
    const { t } = useLocalization();

    const localizedArticles = ARTICLES_DATA.map(a => {
        const translated = t.ARTICLES_DATA.find(t => t.id === a.id);
        return {
            ...a,
            title: translated?.title || '',
            summary: translated?.summary || '',
        };
    });

    return (
        <section id="articles" className="py-24 section-animate">
            <div className="container mx-auto px-6">
                <SectionTitle title={t.ARTICLES.title} />
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {localizedArticles.map((article) => (
                        <ArticleCard
                            key={article.id}
                            title={article.title}
                            summary={article.summary}
                            image={article.image}
                            date={article.date}
                            link={article.link}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Articles;
