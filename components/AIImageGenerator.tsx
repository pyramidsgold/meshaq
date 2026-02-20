
import React, { useState, useEffect } from 'react';
import { Loader2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface AIImageGeneratorProps {
  prompt: string;
  className?: string;
  aspectRatio?: "1:1" | "16:9" | "9:16" | "4:3" | "3:4";
}

const AIImageGenerator: React.FC<AIImageGeneratorProps> = ({ 
  prompt, 
  className = "w-full h-full",
  aspectRatio = "1:1"
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const generateImage = async () => {
      setLoading(true);
      setError(false);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // تحسين البرومبت ليكون إسلامياً مهيباً وثلاثي الأبعاد فائق الواقعية
        const enhancedPrompt = `Ultra-realistic cinematic 3D render, Islamic majesty style, ${prompt}, 
        majestic atmosphere, sacred geometry details, royal emerald green and antique gold lighting, 
        8k resolution, highly detailed textures, dramatic shadows, soft volumetric lighting.`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: enhancedPrompt }],
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio
            }
          }
        });

        if (!isMounted) return;

        let generatedBase64 = null;
        if (response.candidates && response.candidates[0].content.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              generatedBase64 = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
              break;
            }
          }
        }

        if (generatedBase64) {
          setImageUrl(generatedBase64);
        } else {
          throw new Error("No image data returned");
        }
      } catch (err) {
        console.error("AI Image Generation Error:", err);
        if (isMounted) {
          // Fallback to a placeholder image on error (e.g., 429 Quota Exceeded)
          const seed = encodeURIComponent(prompt.replace(/\s+/g, '-').substring(0, 20));
          const fallbackUrl = `https://picsum.photos/seed/${seed}/800/800`;
          setImageUrl(fallbackUrl);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    generateImage();
    return () => { isMounted = false; };
  }, [prompt, aspectRatio]);

  if (loading) {
    return (
      <div className={`${className} bg-zinc-950 flex flex-col items-center justify-center space-y-6 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-islamic-pattern opacity-10 scale-150 animate-pulse"></div>
        <div className="relative z-10">
          <Loader2 className="animate-spin text-yellow-500" size={48} />
          <div className="absolute inset-0 blur-2xl bg-yellow-500/20 animate-pulse"></div>
        </div>
        <div className="text-center space-y-2 px-4 relative z-10">
          <p className="text-[10px] font-black text-yellow-500/70 uppercase tracking-[0.4em] quran-font">جارٍ استحضار الرؤية الفنية...</p>
          <div className="flex items-center justify-center gap-2 text-[8px] text-zinc-600 font-bold uppercase tracking-widest">
            <Sparkles size={10} /> AI Synthesis in Progress
          </div>
        </div>
      </div>
    );
  }

  if (error || !imageUrl) {
    return (
      <div className={`${className} bg-zinc-900 flex items-center justify-center border border-white/5`}>
        <div className="text-center space-y-2 opacity-30">
          <ImageIcon size={40} className="mx-auto text-zinc-500" />
          <p className="text-[10px] font-bold text-zinc-600">فشل في توليد الصورة</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative group overflow-hidden ${className}`}>
      <img 
        src={imageUrl} 
        className="w-full h-full object-cover transition-all duration-1000 animate-in fade-in zoom-in-95 brightness-[0.8] group-hover:brightness-[1] group-hover:scale-105" 
        alt={prompt} 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-40"></div>
      <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-lg border border-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="text-[8px] font-black text-yellow-500/50 uppercase tracking-widest flex items-center gap-2">
          <Sparkles size={10} /> Mithaq AI Imagine
        </p>
      </div>
    </div>
  );
};

export default AIImageGenerator;
