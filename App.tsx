import React, { useState, useEffect } from 'react';
import StarryBackground from './components/StarryBackground';
import CompatibilityForm from './components/CompatibilityForm';
import CompatibilityResult from './components/CompatibilityResult';
import TarotReader from './components/TarotReader';
import HistoryModal from './components/HistoryModal';
import { PersonData, CompatibilityReport, Dimension, HistoryItem, TarotCard, TarotHistoryItem, CompatibilityHistoryItem } from './types';
import { analyzeCompatibility } from './services/deepseekService';
import { Sparkles, AlertCircle, History } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'compatibility' | 'tarot'>('compatibility');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [report, setReport] = useState<CompatibilityReport | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('celestial_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [restoredTarotItem, setRestoredTarotItem] = useState<TarotHistoryItem | null>(null);

  useEffect(() => {
    localStorage.setItem('celestial_history', JSON.stringify(history));
  }, [history]);

  const addToHistory = (item: HistoryItem) => {
    setHistory(prev => [item, ...prev]);
  };

  const handleCompatibilitySubmit = async (p1: PersonData, p2: PersonData, dimensions: Dimension[]) => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeCompatibility(p1, p2, dimensions);
      setReport(result);
      
      const historyItem: CompatibilityHistoryItem = {
        id: crypto.randomUUID(),
        type: 'compatibility',
        timestamp: Date.now(),
        p1,
        p2,
        dimensions,
        report: result
      };
      addToHistory(historyItem);

    } catch (err) {
      setError("星象模糊，连接不稳，请稍后再试。");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTarotSave = (cards: TarotCard[], interpretation: string) => {
     const historyItem: TarotHistoryItem = {
         id: crypto.randomUUID(),
         type: 'tarot',
         timestamp: Date.now(),
         cards,
         interpretation
     };
     addToHistory(historyItem);
  };

  const resetCompatibility = () => {
    setReport(null);
    setError(null);
  };

  const handleHistorySelect = (item: HistoryItem) => {
      setIsHistoryOpen(false);
      if (item.type === 'compatibility') {
          setView('compatibility');
          setReport((item as CompatibilityHistoryItem).report);
      } else {
          setView('tarot');
          setRestoredTarotItem(item as TarotHistoryItem);
      }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-[#9C89B8] selection:text-white">
      <StarryBackground />
      
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass-panel border-x-0 border-t-0 border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
             <div className="flex items-center gap-2">
                <div className="bg-[#9C89B8] p-2 rounded-lg text-white shadow-sm">
                    <Sparkles className="h-5 w-5" />
                </div>
                <span className="hidden md:block text-xl font-bold tracking-wider text-[#4A403A] font-cinzel">
                    缘分指数:MBTI|星座|生肖|血型|八字|职业
                </span>
                <span className="md:hidden text-lg font-bold text-[#4A403A] font-cinzel">缘分指数:MBTI|星座|生肖|血型|八字|职业</span>
             </div>
             <div className="flex items-center gap-3 md:gap-4">
                 <button 
                    onClick={() => { setView('compatibility'); setRestoredTarotItem(null); }}
                    className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full transition-all text-xs md:text-sm font-bold tracking-wide ${view === 'compatibility' ? 'bg-[#9C89B8] text-white shadow-md' : 'text-[#6D597A] hover:text-[#9C89B8] hover:bg-white/50'}`}
                 >
                    缘分测试
                 </button>
                 <button 
                    onClick={() => setView('tarot')}
                    className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full transition-all text-xs md:text-sm font-bold tracking-wide ${view === 'tarot' ? 'bg-[#9C89B8] text-white shadow-md' : 'text-[#6D597A] hover:text-[#9C89B8] hover:bg-white/50'}`}
                 >
                    塔罗占卜
                 </button>
                 <div className="w-px h-6 bg-[#4A3B4E]/10 mx-1"></div>
                 <button 
                    onClick={() => setIsHistoryOpen(true)}
                    className="p-2 rounded-full hover:bg-white/50 text-[#6D597A] hover:text-[#9C89B8] transition-colors"
                    title="历史记录"
                 >
                    <History size={20} />
                 </button>
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-24 pb-12 relative px-4">
        {error && (
            <div className="max-w-2xl mx-auto mb-8 p-4 bg-[#E5989B]/10 border border-[#E5989B] rounded-xl flex items-center gap-3 text-[#B56576] animate-fade-in shadow-sm">
                <AlertCircle />
                {error}
            </div>
        )}

        {view === 'compatibility' && (
            <>
                {!report ? (
                    <div className="animate-fade-in">
                        <div className="text-center mb-10 relative z-10">
                            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-[#4A403A] font-serif">
                                命运契合度分析
                            </h1>
                            <p className="text-lg text-[#6D597A] max-w-2xl mx-auto font-light">
                                聆听星辰与八字的低语，探索灵魂深处的共鸣。
                            </p>
                        </div>
                        <CompatibilityForm onSubmit={handleCompatibilitySubmit} isLoading={loading} />
                    </div>
                ) : (
                    <CompatibilityResult report={report} onReset={resetCompatibility} />
                )}
            </>
        )}

        {view === 'tarot' && (
            <TarotReader 
                onSaveHistory={handleTarotSave} 
                initialHistoryItem={restoredTarotItem}
            />
        )}
      </main>

      <footer className="relative z-10 text-center py-6 text-[#6D597A] text-sm">
        <p>© {new Date().getFullYear()} 缘分指南. 宇宙能量驱动.</p>
      </footer>

      <HistoryModal 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        history={history}
        onSelect={handleHistorySelect}
      />
    </div>
  );
};

export default App;