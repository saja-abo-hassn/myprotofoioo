import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { generateProjectIdea } from '../services/geminiService';
import { marked } from 'marked';

export const ProjectIdeaGenerator: React.FC = () => {
    const { t, language } = useLocalization();
    const [selectedTech, setSelectedTech] = useState<string[]>(['Node.js']);
    const [difficulty, setDifficulty] = useState<string>('Intermediate');
    const [idea, setIdea] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const availableTech = [ "Node.js", "Nest.js", "React.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker"];

    const handleTechChange = (tech: string) => {
        setSelectedTech(prev => 
            prev.includes(tech) ? prev.filter(t => t !== tech) : [...prev, tech]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedTech.length === 0) {
            // FIX: Use translated error message.
            setError(t.PROJECT_GENERATOR.errorSelectTech);
            return;
        }
        setError(null);
        setIsLoading(true);
        setIdea('');
        try {
            const result = await generateProjectIdea(selectedTech, difficulty, language);
            setIdea(result);
        } catch (err) {
            console.error(err);
            // FIX: Use translated error message.
            setError(t.PROJECT_GENERATOR.errorGeneration);
        } finally {
            setIsLoading(false);
        }
    };

    const difficulties = [
      { id: 'Beginner', label: t.PROJECT_GENERATOR.difficulties.beginner },
      { id: 'Intermediate', label: t.PROJECT_GENERATOR.difficulties.intermediate },
      { id: 'Advanced', label: t.PROJECT_GENERATOR.difficulties.advanced }
    ];

    return (
        <div className="glass-card p-6 md:p-8 mt-16 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-2">{t.PROJECT_GENERATOR.title}</h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">{t.PROJECT_GENERATOR.subtitle}</p>

            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex flex-col gap-8">
                <div>
                    <label className="block text-lg font-semibold text-sky-400 mb-4">{t.PROJECT_GENERATOR.techLabel}</label>
                    <div className="flex flex-wrap gap-3 justify-center">
                        {availableTech.map(tech => (
                            <button
                                type="button"
                                key={tech}
                                onClick={() => handleTechChange(tech)}
                                className={`font-medium px-4 py-2 rounded-full border-2 transition-all duration-200 ${selectedTech.includes(tech) ? 'bg-sky-500 border-sky-500 text-white' : 'bg-transparent border-slate-600 text-slate-300 hover:border-sky-500 hover:text-white'}`}
                            >
                                {tech}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-lg font-semibold text-sky-400 mb-4">{t.PROJECT_GENERATOR.difficultyLabel}</label>
                    <div className="flex flex-wrap gap-3 justify-center">
                        {difficulties.map(d => (
                             <button
                                type="button"
                                key={d.id}
                                onClick={() => setDifficulty(d.id)}
                                className={`font-medium px-5 py-2 rounded-full border-2 transition-all duration-200 ${difficulty === d.id ? 'bg-teal-500 border-teal-500 text-white' : 'bg-transparent border-slate-600 text-slate-300 hover:border-teal-500 hover:text-white'}`}
                            >
                                {d.label}
                            </button>
                        ))}
                    </div>
                </div>
                
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full sm:w-auto mx-auto bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold py-3 px-10 rounded-full hover:from-sky-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? t.PROJECT_GENERATOR.generatingText : t.PROJECT_GENERATOR.buttonText}
                </button>
            </form>

            {error && <p className="text-red-400 mt-4">{error}</p>}

            {idea && (
                <div className="mt-12 text-left glass-card p-6 border-sky-500/30 animate-fade-in-up">
                    <h4 className="text-xl font-bold text-center text-sky-400 mb-6">{t.PROJECT_GENERATOR.ideaTitle}</h4>
                    <div 
                        className="markdown-content"
                        dangerouslySetInnerHTML={{ __html: marked.parse(idea) }} 
                    />
                </div>
            )}
        </div>
    );
};
