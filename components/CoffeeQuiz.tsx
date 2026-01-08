
import React, { useState } from 'react';
import { Sparkles, Loader2, RotateCcw } from 'lucide-react';
import { getCoffeeRecommendation } from '../services/geminiService';
import { RecommendationResponse } from '../types';

const CoffeeQuiz: React.FC = () => {
  const [mood, setMood] = useState('');
  const [preference, setPreference] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResponse | null>(null);

  const moods = ['Энергичный', 'Задумчивый', 'Уставший', 'Творческий'];
  const preferences = ['Сладкий', 'Горький', 'Крепкий', 'Сливочный'];

  const handleRecommend = async () => {
    if (!mood || !preference) return;
    setLoading(true);
    try {
      const recommendation = await getCoffeeRecommendation(mood, preference);
      setResult(recommendation);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setMood('');
    setPreference('');
  };

  return (
    <div className="bg-[#2a1d15] rounded-[3rem] p-8 md:p-12 shadow-2xl max-w-4xl mx-auto border border-white/5">
      {!result ? (
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Узнай какой кофе подходит тебе больше всего</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">Ответь на два простых вопроса, и наш ИИ-бариста подберет идеальный напиток под твое настроение.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <p className="text-sm uppercase tracking-widest mb-4 text-[#7cb9b6]">Твое настроение</p>
              <div className="flex flex-wrap justify-center gap-3">
                {moods.map(m => (
                  <button
                    key={m}
                    onClick={() => setMood(m)}
                    className={`px-4 py-2 rounded-full border text-sm transition-all ${mood === m ? 'bg-[#7cb9b6] border-[#7cb9b6] text-black' : 'border-white/20 hover:border-[#7cb9b6]'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest mb-4 text-[#7cb9b6]">Твое предпочтение</p>
              <div className="flex flex-wrap justify-center gap-3">
                {preferences.map(p => (
                  <button
                    key={p}
                    onClick={() => setPreference(p)}
                    className={`px-4 py-2 rounded-full border text-sm transition-all ${preference === p ? 'bg-[#7cb9b6] border-[#7cb9b6] text-black' : 'border-white/20 hover:border-[#7cb9b6]'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleRecommend}
            disabled={!mood || !preference || loading}
            className="group bg-[#7cb9b6] text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest flex items-center space-x-3 mx-auto hover:bg-[#6aa8a5] transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            <span>{loading ? 'Ищем ваш вкус...' : 'Пройти тест'}</span>
          </button>
        </div>
      ) : (
        <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="inline-flex items-center px-4 py-1 rounded-full bg-[#7cb9b6]/10 text-[#7cb9b6] text-xs font-bold uppercase tracking-widest mb-4">
            Твой идеальный выбор
          </div>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 text-[#7cb9b6]">{result.coffeeType}</h3>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">{result.explanation}</p>
          
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {result.flavorProfile.map((note, idx) => (
              <span key={idx} className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm italic text-gray-400">
                #{note}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-[#7cb9b6] text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-[#6aa8a5] transition-all">
              Заказать этот кофе
            </button>
            <button onClick={reset} className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
              <RotateCcw className="w-4 h-4" />
              <span className="text-sm font-semibold uppercase tracking-widest">Пройти еще раз</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoffeeQuiz;
