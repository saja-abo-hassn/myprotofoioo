import React, { useState } from 'react';
import { VIDEOS_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tighter mb-12 text-center relative text-glow">
    {title}
  </h2>
);

const VideoCard: React.FC<{
    id: string;
    title: string;
    description: string;
    youtubeId: string;
}> = ({ id, title, description, youtubeId }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    
    const embedHtml = `
      <iframe 
        width="100%" 
        height="100%" 
        src="https://www.youtube.com/embed/${youtubeId}?autoplay=1" 
        title="${title}" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerpolicy="strict-origin-when-cross-origin" 
        allowfullscreen
        style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
      ></iframe>
    `;

    return (
        <div className="bento-box overflow-hidden flex flex-col h-full transform transition-all duration-500 border border-slate-900/5 dark:border-white/5 hover:border-sky-500/30 group">
            <div className="px-4 py-3 bg-slate-900/5 dark:bg-slate-900 border-b border-slate-900/5 dark:border-white/5 flex items-center justify-between">
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900/30 dark:text-white/30">Laboratory v2.6</div>
            </div>
            
            <div className="relative aspect-video w-full bg-slate-200 dark:bg-slate-950">
                {!isPlaying ? (
                    <button 
                        onClick={() => setIsPlaying(true)}
                        className="absolute inset-0 w-full h-full group/play focus:outline-none"
                    >
                        <img 
                            src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
                            alt={title}
                            className="w-full h-full object-cover opacity-80 dark:opacity-60 group-hover/play:opacity-100 dark:group-hover/play:opacity-90 transition-all duration-700 group-hover/play:scale-105"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 dark:bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/40 dark:border-white/20 group-hover/play:bg-sky-500 transition-all duration-300">
                                <i className="fas fa-play text-white text-xl ml-1"></i>
                            </div>
                        </div>
                    </button>
                ) : (
                    <div 
                        className="w-full h-full animate-fade-in-up"
                        style={{ animationDuration: '300ms' }}
                        dangerouslySetInnerHTML={{ __html: embedHtml }}
                    />
                )}
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-sky-500 transition-colors">{title}</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium text-sm leading-relaxed mb-6 flex-grow">{description}</p>
                <div className="mt-auto pt-6 border-t border-slate-900/5 dark:border-white/5">
                    <a 
                        href={`https://www.youtube.com/watch?v=${youtubeId}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn-elite w-full justify-center text-[10px]"
                    >
                        <i className="fab fa-youtube text-lg text-red-500"></i>
                        <span>Source Intel</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

const Videos: React.FC = () => {
    const { t } = useLocalization();

    const localizedVideos = VIDEOS_DATA.map(v => {
        const translated = t.VIDEOS_DATA?.find(tv => tv.id === v.id);
        return {
            ...v,
            title: translated?.title || v.id,
            description: translated?.description || '',
        };
    });

    return (
        <section id="videos" className="py-24 section-animate">
            <div className="container mx-auto px-6">
                <SectionTitle title={t.VIDEOS.title} />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {localizedVideos.map((video) => (
                        <VideoCard
                            key={video.id}
                            id={video.id}
                            title={video.title}
                            description={video.description}
                            youtubeId={video.youtubeId}
                        />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a 
                        href="https://www.youtube.com/@EzzAldeenDev" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn-elite px-10 py-5 bg-red-600/5 dark:bg-red-600/10 hover:bg-red-600 border-red-600/20 text-red-600 hover:text-white"
                    >
                        <i className="fab fa-youtube text-2xl"></i>
                        {t.VIDEOS.viewChannel}
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Videos;