import React, { useState } from 'react';
import { ARTICLES_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></span>
  </h2>
);

const ArticleCard: React.FC<{
    id: string;
    title: string;
    summary: string;
    image: string;
    date: string;
    link: string;
}> = ({ id, title, summary, image, date, link }) => {
    const { t } = useLocalization();
    const [copySuccess, setCopySuccess] = useState('');
    const [isSharing, setIsSharing] = useState(false);
    const [imgError, setImgError] = useState(false);

    const handleShare = async () => {
        if (isSharing) return;

        const shareUrl = `https://itsizzedeen.netlify.app/#article-${id}`;
        const shareData = {
            title: title,
            url: shareUrl,
        };
        
        setIsSharing(true);

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err: any) {
                // Ignore AbortError which is thrown when the user cancels the share dialog
                if (err.name !== 'AbortError') {
                  console.error("Error sharing:", err);
                }
            } finally {
                setIsSharing(false);
            }
        } else {
            // Fallback for browsers that don't support the Web Share API
            navigator.clipboard.writeText(shareUrl).then(() => {
                setCopySuccess(t.ARTICLES.linkCopied);
                setTimeout(() => setCopySuccess(''), 2000);
            }, (err) => {
                console.error('Could not copy link: ', err);
            }).finally(() => {
                setIsSharing(false);
            });
        }
    };

    return (
        <div id={`article-${id}`} className="glass-card flex flex-col overflow-hidden group h-full transition-transform transform hover:-translate-y-1">
            <div className="relative w-full h-48 bg-slate-100 dark:bg-slate-900 overflow-hidden">
                {!imgError ? (
                    <img 
                        src={image} 
                        alt={title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-800 dark:to-slate-900 group-hover:scale-105 transition-transform duration-300">
                        <i className="fas fa-newspaper text-4xl text-slate-400 dark:text-slate-700 mb-2"></i>
                        <span className="text-slate-400 dark:text-slate-500 text-xs uppercase tracking-wider">Article</span>
                    </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent transition-opacity duration-300 group-hover:opacity-0"></div>
                <span className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md text-xs font-semibold text-slate-800 dark:text-slate-300 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-lg">
                    {date}
                </span>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 line-clamp-2">{title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">{summary}</p>
                <div className="mt-auto flex items-center justify-between">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 font-semibold hover:text-sky-500 dark:hover:text-sky-300 transition-colors duration-300 inline-flex items-center group/link">
                        {t.ARTICLES.readMore}
                        <i className="ms-2 fab fa-linkedin transition-transform group-hover/link:translate-x-1"></i>
                    </a>
                    <div className="relative">
                         <button 
                            onClick={handleShare} 
                            disabled={isSharing}
                            className="text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors duration-300 inline-flex items-center gap-2 font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                         >
                             <i className={`fas w-4 text-center ${isSharing ? 'fa-spinner fa-spin' : 'fa-share-alt'}`}></i>
                             {t.ARTICLES.share}
                         </button>
                         {copySuccess && (
                            <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 rounded-md shadow-lg whitespace-nowrap animate-fade-in-up">
                                {copySuccess}
                            </div>
                         )}
                    </div>
                </div>
            </div>
        </div>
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
                            id={article.id}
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