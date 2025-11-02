import React from 'react';
import { ARTICLES_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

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
    const { t } = useLocalization();

    return (
        <div className="glass-card flex flex-col overflow-hidden group h-full transition-transform transform hover:-translate-y-1">
            <div className="relative">
                <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 group-hover:opacity-0"></div>
                <span className="absolute top-4 right-4 bg-slate-900/50 backdrop-blur-sm text-xs font-semibold text-slate-300 px-3 py-1.5 rounded-full border border-slate-700">
                    {date}
                </span>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-100 mb-3">{title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-grow">{summary}</p>
                <div className="mt-auto">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="text-sky-400 font-semibold hover:text-sky-300 transition-colors duration-300 inline-flex items-center">
                        {t.ARTICLES.readMore}
                        <i className="ms-2 fab fa-linkedin"></i>
                    </a>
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