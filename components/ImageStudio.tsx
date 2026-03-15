
import React, { useState } from 'react';
import { AspectRatio, GeneratedImage } from '../types';
import { generateRomanticImage } from '../services/geminiService';

interface ImageStudioProps {
  onKeyNeeded: () => void;
  isKeySelected: boolean;
}

const ImageStudio: React.FC<ImageStudioProps> = ({ onKeyNeeded, isKeySelected }) => {
  const [prompt, setPrompt] = useState('');
  const [ratio, setRatio] = useState<AspectRatio>('1:1');
  const [loading, setLoading] = useState(false);
  const [gallery, setGallery] = useState<GeneratedImage[]>([]);

  const ratios: { label: string; value: AspectRatio }[] = [
    { label: 'Square (1:1)', value: '1:1' },
    { label: 'Tall (3:4)', value: '3:4' },
    { label: 'Wide (4:3)', value: '4:3' },
    { label: 'Phone (9:16)', value: '9:16' },
    { label: 'Movie (16:9)', value: '16:9' },
  ];

  const handleGenerate = async () => {
    if (!isKeySelected) {
      onKeyNeeded();
      return;
    }
    if (!prompt.trim() || loading) return;

    setLoading(true);
    try {
      const url = await generateRomanticImage(prompt, ratio);
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url,
        prompt,
        aspectRatio: ratio
      };
      setGallery(prev => [newImage, ...prev]);
    } catch (error: any) {
      console.error(error);
      if (error.message?.includes('Requested entity was not found')) {
        onKeyNeeded();
      }
      alert('Failed to generate image. Please try again or check your API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-6 shadow-xl border border-pink-50">
        <h2 className="text-2xl font-romantic text-pink-600 mb-4">Romantic Vision Studio</h2>
        <p className="text-sm text-gray-500 mb-6 italic">Create the perfect romantic background or personalized card illustration.</p>
        
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">The Scene</label>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Two lovers walking on a beach at sunset with bioluminescent waves..."
              className="w-full bg-pink-50/50 border border-pink-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-pink-200 h-24 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Aspect Ratio</label>
            <div className="flex flex-wrap gap-2">
              {ratios.map((r) => (
                <button
                  key={r.value}
                  onClick={() => setRatio(r.value)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${ratio === r.value ? 'bg-pink-500 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-bold text-white transition-all shadow-lg ${loading ? 'bg-pink-300' : 'bg-gradient-to-r from-pink-500 to-rose-500 hover:shadow-pink-200 hover:-translate-y-0.5'}`}
          >
            {loading ? 'Bringing your vision to life...' : 'Generate Magic ✨'}
          </button>
        </div>
      </div>

      {gallery.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gallery.map((img) => (
            <div key={img.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-pink-50 group">
              <div className="relative overflow-hidden aspect-square flex items-center justify-center bg-gray-50">
                 <img 
                  src={img.url} 
                  alt={img.prompt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white text-xs italic line-clamp-2">{img.prompt}</p>
                </div>
              </div>
              <div className="p-3 flex justify-between items-center">
                <span className="text-[10px] font-bold text-pink-300 uppercase tracking-tighter">Gemini 3 Pro Image</span>
                <a href={img.url} download={`romantic-vision-${img.id}.png`} className="text-pink-500 hover:text-pink-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageStudio;
