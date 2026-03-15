
import React, { useState, useRef } from 'react';
import { ICONS } from '../constants';
import { analyzeRiceLeaf } from '../services/geminiService';
import { DiseaseAnalysis } from '../types';
import { useLanguage } from '../context/LanguageContext';

const DiseaseDetection: React.FC = () => {
  const { t } = useLanguage();
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiseaseAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const base64Data = image.split(',')[1];
      const analysis = await analyzeRiceLeaf(base64Data);
      setResult(analysis);
    } catch (err: any) {
      setError(err.message || "Failed to analyze image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold font-display text-stone-900 mb-4">{t.detect.title}</h2>
        <p className="text-stone-600">{t.detect.subtitle}</p>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 shadow-xl overflow-hidden">
        <div className="p-8 md:p-12">
          {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-stone-300 rounded-2xl p-12 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
            >
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <ICONS.Camera className="w-8 h-8 text-emerald-600" />
              </div>
              <p className="text-stone-700 font-medium text-lg">{t.detect.upload}</p>
              <p className="text-stone-500 text-sm mt-2">{t.detect.tip}</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative group rounded-2xl overflow-hidden bg-stone-100 flex justify-center items-center h-[400px]">
                <img src={image} alt="Crop Leaf" className="max-h-full object-contain" />
                {!loading && !result && (
                  <button 
                    onClick={() => setImage(null)}
                    className="absolute top-4 right-4 bg-white/90 text-red-600 p-2 rounded-full shadow-lg hover:bg-white"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {!result && !loading && (
                <button 
                  onClick={processImage}
                  className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>{t.detect.start}</span>
                  <ICONS.ArrowRight className="w-5 h-5" />
                </button>
              )}

              {loading && (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-emerald-200 border-t-emerald-600 mb-4"></div>
                  <p className="text-stone-600 font-medium">{t.detect.scanning}</p>
                </div>
              )}

              {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 flex items-center space-x-3">
                  <span className="font-bold text-lg">⚠️</span>
                  <span>{error}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {result && (
          <div className="border-t border-stone-100 bg-stone-50 p-8 md:p-12 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center space-x-3 mb-6">
              <div className={`p-2 rounded-lg ${result.status === 'healthy' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                <ICONS.Check className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-display text-stone-900">
                  {result.status === 'healthy' ? t.detect.healthy : result.diseaseName}
                </h3>
                <p className="text-stone-500 text-sm">{t.detect.confidence}: {(result.confidence * 100).toFixed(0)}%</p>
              </div>
            </div>

            <p className="text-stone-700 leading-relaxed mb-8 italic">
              "{result.summary}"
            </p>

            {result.status === 'diseased' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                  <h4 className="font-bold text-stone-900 mb-3 flex items-center space-x-2">
                    <span className="text-amber-500">●</span>
                    <span>{t.detect.causes}</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    {result.causes?.map((c, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span>•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                  <h4 className="font-bold text-stone-900 mb-3 flex items-center space-x-2">
                    <span className="text-emerald-500">●</span>
                    <span>{t.detect.treatments}</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    {result.treatments?.map((t, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span>•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                  <h4 className="font-bold text-stone-900 mb-3 flex items-center space-x-2">
                    <span className="text-blue-500">●</span>
                    <span>{t.detect.preventions}</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    {result.preventions?.map((p, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span>•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <button 
              onClick={() => { setImage(null); setResult(null); }}
              className="mt-10 text-emerald-700 font-semibold hover:underline"
            >
              {t.detect.another}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseaseDetection;
