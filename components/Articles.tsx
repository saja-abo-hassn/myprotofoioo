import React, { useState } from 'react';
import { ARTICLES_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-12 text-center relative text-glow">
    {title}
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
    const [isSharing, setIsSharing] = useState(false);
    const [imgError, setImgError] = useState(false);

    const handleShare = async () => {
        if (isSharing) return;
        const shareUrl = `https://itsizzedeen.netlify.app/#article-${id}`;
        setIsSharing(true);
        if (navigator.share) {
            try {
                await navigator.share({ title, url: shareUrl });
            } catch (err) {} finally { setIsSharing(false); }
        } else {
            navigator.clipboard.writeText(shareUrl).then(() => {
                alert(t.ARTICLES.linkCopied);
            }).finally(() => setIsSharing(false));
        }
    };

    return (
        <article id={`article-${id}`} className="bento-box flex flex-col overflow-hidden group h-full transition-all border border-slate-900/5 dark:border-white/5 hover:border-rose-500/20">
            <div className="relative w-full h-56 bg-slate-200 dark:bg-slate-900 overflow-hidden">
                {!imgError ? (
                    <img 
                        src={image} 
                        alt={title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 dark:opacity-80 group-hover:opacity-100"
                        loading="lazy"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800">
                        <i className="fas fa-newspaper text-4xl text-slate-400 dark:text-slate-700"></i>
                    </div>
                )}
                <div className="absolute top-4 right-4 bg-rose-500 text-[10px] font-black uppercase tracking-widest text-white px-3 py-1.5 rounded-lg shadow-xl">
                    {date}
                </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 line-clamp-2 group-hover:text-rose-500 transition-colors">{title}</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium text-sm leading-relaxed mb-6 flex-grow line-clamp-3">{summary}</p>
                <div className="mt-auto flex items-center justify-between">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="btn-elite py-2 px-4 text-[10px] tracking-[0.2em]">
                        {t.ARTICLES.readMore}
                    </a>
                    <button onClick={handleShare} className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors p-2">
                        <i className={`fas ${isSharing ? 'fa-spinner fa-spin' : 'fa-share-nodes'}`}></i>
                    </button>
                </div>
            </div>
        </article>
    );
};

const Articles: React.FC = () => {
    const { t } = useLocalization();

    const localizedArticles = ARTICLES_DATA.map(a => {
        const translated = t.ARTICLES_DATA?.find(item => item.id === a.id);
        return {
            ...a,
            title: translated?.title || a.id,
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