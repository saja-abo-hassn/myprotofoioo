
import React, { useState } from 'react';
import { VIDEOS_DATA } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-12 text-center relative">
    {title}
    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></span>
  </h2>
);

const VideoCard: React.FC<{
    id: string;
    title: string;
    description: string;
    youtubeId: string;
}> = ({ id, title, description, youtubeId }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    
    // We use the exact embed code structure provided, injected as raw HTML
    // to ensure 'referrerpolicy' and 'allow' attributes are respected exactly 
    // without React's prop sanitization interfering.
    // Added 'autoplay=1' so the video starts immediately after the user clicks the facade.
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
        <div className="glass-card overflow-hidden flex flex-col h-full transform transition-all duration-300 hover:scale-[1.02] hover:border-sky-500/30 group">
            {/* Browser Window Frame Effect */}
            <div className="px-4 py-3 bg-slate-900/80 border-b border-white/10 flex items-center gap-2">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm"></div>
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm"></div>
                </div>
                <div className="ml-auto text-[10px] text-slate-500 font-mono tracking-wider opacity-60">youtube.com</div>
            </div>
            
            {/* Video Container */}
            <div className="relative aspect-video w-full bg-slate-950 border-b border-slate-800/50 group/video">
                {!isPlaying ? (
                    <button 
                        onClick={() => setIsPlaying(true)}
                        className="absolute inset-0 w-full h-full group/play focus:outline-none cursor-pointer"
                        aria-label={`Play video: ${title}`}
                    >
                        {/* Thumbnail Image */}
                        <img 
                            src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
                            alt={title}
                            className="w-full h-full object-cover opacity-80 group-hover/play:opacity-100 transition-opacity duration-300"
                            loading="lazy"
                        />
                        
                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-[#FF0000] rounded-full flex items-center justify-center shadow-2xl group-hover/play:scale-110 transition-transform duration-300 ring-4 ring-white/10">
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
            
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-sky-400 transition-colors">{title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-grow">{description}</p>
                <div className="mt-auto pt-4 border-t border-slate-800/50">
                    <a 
                        href={`https://www.youtube.com/watch?v=${youtubeId}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-[#FF0000] font-semibold transition-colors group/link"
                    >
                        <i className="fab fa-youtube text-xl group-hover/link:scale-110 transition-transform"></i>
                        <span>Watch on YouTube</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

const Videos: React.FC = () => {
    const { t } = useLocalization();

    const localizedVideos = VIDEOS_DATA.map(v => {
        const translated = t.VIDEOS_DATA.find(tv => tv.id === v.id);
        return {
            ...v,
            title: translated?.title || '',
            description: translated?.description || '',
        };
    });

    return (
        <section id="videos" className="py-24 section-animate relative">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-sky-500/5 to-transparent -z-10 pointer-events-none"></div>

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
                        className="inline-flex items-center gap-3 bg-[#FF0000]/10 hover:bg-[#FF0000]/20 text-red-500 font-bold py-3 px-8 rounded-full border border-red-500/30 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/10"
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
