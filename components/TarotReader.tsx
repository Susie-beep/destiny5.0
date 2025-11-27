
import React, { useState, useEffect } from 'react';
import { TarotCard, TarotHistoryItem } from '../types';
import { MAJOR_ARCANA } from '../constants';
import { interpretTarotReading } from '../services/deepseekService';
import { Sparkles, RotateCcw } from 'lucide-react';

interface Props {
  onSaveHistory: (cards: TarotCard[], interpretation: string) => void;
  initialHistoryItem?: TarotHistoryItem | null;
}

const WAITE_URLS: Record<number, string> = {
  0: "/tarot-cards/0-the-fool.jpg",
  1: "/tarot-cards/1-the-magician",
  2: "/tarot-cards/2-the-high-priestess",
  3: "/tarot-cards/3-the-empress",
  4: "/tarot-cards/4-the-emperor",
  5: "/tarot-cards/5-the-hierophant",
  6: "/tarot-cards/6-the-lovers",
  7: "/tarot-cards/7-the-chariot",
  8: "/tarot-cards/8-strength",
  9: "/tarot-cards/9-the-hermit",
  10: "/tarot-cards/10-wheel-of-fortune",
  11: "/tarot-cards/11-justice",
  12: "/tarot-cards/12-the-hanged-man",
  13: "/tarot-cards/13-death",
  14: "/tarot-cards/14-temperance",
  15: "/tarot-cards/15-the-devil",
  16: "/tarot-cards/16-the-tower",
  17: "/tarot-cards/17-the-star",
  18: "/tarot-cards/18-the-moon",
  19: "/tarot-cards/19-the-sun",
  20: "/tarot-cards/20-judgement",
  21: "/tarot-cards/21-the-world",
};

// Classic Rider-Waite Card Back
const CARD_BACK_URL = "/tarot-cards/card-back.jpg";

type CardStatus = 'deck' | 'selected' | 'revealed';

interface PlayableCard extends TarotCard {
    uniqueId: string;
    status: CardStatus;
    slotIndex?: number; // 0, 1, 2 if selected
    isFlipped: boolean; // Controls the CSS flip animation independently of status
}

const TarotReader: React.FC<Props> = ({ onSaveHistory, initialHistoryItem }) => {
  const [stage, setStage] = useState<'drawing' | 'interpreting' | 'result'>('drawing');
  const [cards, setCards] = useState<PlayableCard[]>([]);
  const [interpretation, setInterpretation] = useState<string>('');

  // Initialize deck
  useEffect(() => {
    if (initialHistoryItem) {
        // Restore history
        const restored = initialHistoryItem.cards.map((c, i) => ({
            ...c,
            uniqueId: `hist-${i}`,
            status: 'revealed' as CardStatus,
            slotIndex: i,
            isFlipped: true,
            url: WAITE_URLS[c.id]
        }));
        setCards(restored);
        setInterpretation(initialHistoryItem.interpretation);
        setStage('result');
    } else {
        resetDeck();
    }
  }, [initialHistoryItem]);

  const resetDeck = () => {
    // Create a deck of 22 cards
    const newDeck: PlayableCard[] = MAJOR_ARCANA.map((c) => ({
        ...c,
        uniqueId: crypto.randomUUID(),
        status: 'deck' as CardStatus,
        isReversed: Math.random() > 0.5,
        isFlipped: false,
        url: WAITE_URLS[c.id]
    })).sort(() => 0.5 - Math.random());
    
    setCards(newDeck);
    setInterpretation('');
    setStage('drawing');
  };

  const handleCardClick = (card: PlayableCard) => {
    if (card.status !== 'deck') return;
    
    // Check how many selected
    const selectedCount = cards.filter(c => c.status !== 'deck').length;
    if (selectedCount >= 3) return;

    // Update status to 'selected' and immediately flip the card
    setCards(prev => prev.map(c => {
        if (c.uniqueId === card.uniqueId) {
            return { ...c, status: 'selected', slotIndex: selectedCount, isFlipped: true };
        }
        return c;
    }));
  };

  const handleInterpret = async () => {
    setStage('interpreting');
    const selected = cards.filter(c => c.status === 'selected' || c.status === 'revealed').sort((a,b) => (a.slotIndex || 0) - (b.slotIndex || 0));
    
    // Ensure status is revealed and flipped
    setCards(prev => prev.map(c => c.status === 'selected' ? { ...c, status: 'revealed', isFlipped: true } : c));

    try {
        const text = await interpretTarotReading(selected);
        setInterpretation(text);
        onSaveHistory(selected, text);
        setStage('result');
    } catch (e) {
        setInterpretation("星象连接中断，请重试。");
        setStage('result'); 
    }
  };

  const selectedCards = cards.filter(c => c.status !== 'deck').sort((a,b) => (a.slotIndex || 0) - (b.slotIndex || 0));
  
  // -- CSS Positioning Logic for Fan --
  // Fan Constants
  const ARC_RADIUS = 800; // px
  const SPREAD_ANGLE = 60; // degrees total spread
  
  const getCardStyle = (card: PlayableCard, index: number, totalInDeck: number) => {
    if (card.status === 'deck') {
        // Calculate position in the arc
        const centerIndex = (totalInDeck - 1) / 2;
        const anglePerCard = SPREAD_ANGLE / (totalInDeck || 1);
        const angle = (index - centerIndex) * anglePerCard;
        const radian = (angle * Math.PI) / 180;
        
        // Simple Arc Translation
        const x = Math.sin(radian) * ARC_RADIUS * 0.6; // Scale x spread
        const y = (Math.cos(radian) * ARC_RADIUS * 0.4) - ARC_RADIUS * 0.4; // Curve

        return {
            transform: `translate(calc(-50% + ${x}px), ${y + 50}px) rotate(${angle}deg)`,
            bottom: '10%',
            left: '50%',
            zIndex: index,
            position: 'absolute' as const,
        };
    } else if (card.status === 'selected' || card.status === 'revealed') {
        // Top Slots Positions (Fixed percentages)
        const slot = card.slotIndex || 0;
        const leftPositions = ['20%', '50%', '80%'];
        // Remove rotation when selected so they are straight
        
        return {
            transform: `translate(-50%, 0) rotate(0deg) scale(1.1)`,
            top: '30%', 
            left: leftPositions[slot],
            zIndex: 100 + slot,
            position: 'absolute' as const,
        };
    }
    return {};
  };

  // --- RESULT VIEW (Scrollable) ---
  if (stage === 'result') {
      return (
          <div className="w-full h-full overflow-y-auto custom-scrollbar animate-fade-in pb-20">
              <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col items-center">
                  
                  {/* Header Actions */}
                  <div className="w-full flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold text-[#4A403A] font-serif flex items-center gap-2">
                          <Sparkles className="text-[#9C89B8]" /> 
                          命运指引
                      </h2>
                      <button 
                        onClick={resetDeck} 
                        className="px-4 py-2 rounded-full border border-[#6D597A]/20 text-[#6D597A] hover:bg-[#6D597A] hover:text-white transition-all text-sm flex items-center gap-2"
                      >
                          <RotateCcw size={14} /> 重新占卜
                      </button>
                  </div>

                  {/* Cards Display (Top of Scroll) */}
                  <div className="flex justify-center items-center gap-4 md:gap-8 mb-8 w-full">
                      {selectedCards.map((card, idx) => (
                          <div 
                             key={card.uniqueId} 
                             className="relative w-24 h-40 md:w-36 md:h-60 rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-300 border-[3px] border-[#fff]"
                          >
                               <img 
                                 src={card.url} 
                                 alt={card.name} 
                                 className={`w-full h-full object-cover rounded-lg ${card.isReversed ? 'rotate-180' : ''}`} 
                               />
                               <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-max text-center">
                                   <p className="text-[#4A3B4E] text-xs md:text-sm font-serif font-bold bg-white/80 px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm">
                                     {card.name}
                                   </p>
                                   <p className="text-[#B56576] text-[10px] md:text-xs">
                                     {card.isReversed ? '(逆位)' : '(正位)'}
                                   </p>
                               </div>
                          </div>
                      ))}
                  </div>

                  {/* Interpretation Content (Scrolls with Cards) */}
                  <div className="w-full glass-panel rounded-2xl p-6 md:p-10 border border-white/60 bg-white/40">
                        <div className="prose prose-slate max-w-none">
                            <h3 className="text-xl font-bold text-[#6D597A] mb-4 font-serif">大师解读</h3>
                            <div className="text-lg leading-relaxed font-serif whitespace-pre-wrap text-[#4A403A]">
                                {interpretation}
                            </div>
                        </div>
                  </div>
              </div>
          </div>
      );
  }

  // --- DRAWING / INTERPRETING VIEW (Interactive Fan) ---
  return (
    <div className="w-full h-[calc(100vh-120px)] relative overflow-hidden flex flex-col items-center">
        
        {/* Instructions / Action Overlay - Fixed Top Position */}
        <div className="absolute top-[12%] z-20 text-center w-full px-4 animate-fade-in pointer-events-none">
            {stage === 'drawing' && selectedCards.length < 3 && (
                <>
                <h2 className="text-3xl font-bold text-[#4A403A] font-serif mb-2 text-shadow-sm">抽取你的命运牌阵</h2>
                <p className="text-[#9C89B8] text-lg font-bold">
                    请集中精神，凭直觉点击 <span className="font-bold text-[#B56576] text-xl mx-1">{3 - selectedCards.length}</span> 张牌
                </p>
                </>
            )}
            {selectedCards.length === 3 && (
                stage === 'drawing' ? (
                    <button 
                        onClick={handleInterpret}
                        className="pointer-events-auto mt-2 px-10 py-4 btn-primary rounded-full font-bold text-white shadow-xl animate-bounce flex items-center gap-2 mx-auto text-lg hover:scale-105 transition-transform"
                    >
                        <Sparkles size={20} /> 点我解读
                    </button>
                ) : (
                    <button 
                        disabled
                        className="pointer-events-auto mt-2 px-10 py-4 btn-primary rounded-full font-bold text-white shadow-xl flex items-center gap-2 mx-auto text-lg transition-transform"
                    >
                        <Sparkles className="animate-spin" size={20} /> 链接宇宙意识……
                    </button>
                )
            )}
        </div>

        {/* Card Rendering Area (Absolute) */}
        <div className="absolute inset-0 w-full h-full">
            {cards.map((card, i) => {
                // Determine style based on status
                const deckCards = cards.filter(c => c.status === 'deck');
                const deckIndex = deckCards.findIndex(c => c.uniqueId === card.uniqueId);
                
                const style = getCardStyle(card, deckIndex, deckCards.length);
                
                // Show face if flipped or previously revealed (history)
                const isFaceUp = card.isFlipped || card.status === 'revealed';

                return (
                    <div
                        key={card.uniqueId}
                        onClick={() => handleCardClick(card)}
                        style={style}
                        className={`
                            w-24 h-40 md:w-32 md:h-52 rounded-xl shadow-xl 
                            transition-all duration-700 ease-in-out cursor-pointer
                            transform-style-3d group perspective-1000
                            ${card.status === 'deck' ? 'hover:-translate-y-6 hover:scale-110 hover:shadow-purple-500/20' : ''}
                            ${isFaceUp ? 'rotate-y-180' : ''}
                        `}
                    >
                        {/* Card Back - Enhanced with Morandi Filter */}
                        <div className="absolute inset-0 backface-hidden w-full h-full rounded-xl overflow-hidden bg-white border-[6px] border-white shadow-sm">
                             <img 
                                src={CARD_BACK_URL} 
                                alt="Back" 
                                // Hue-rotate 90 makes blue -> Purple/Pink. Sepia warms it up. 
                                className="w-full h-full object-cover filter hue-rotate-90 sepia-[0.3]"
                             />
                        </div>

                        {/* Card Front */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 w-full h-full bg-[#F9F7F5] rounded-xl overflow-hidden border-[6px] border-[#fff]">
                             <img src={card.url} alt={card.name} className={`w-full h-full object-cover ${card.isReversed ? 'rotate-180' : ''}`} />
                        </div>
                    </div>
                );
            })}
        </div>

        
    </div>
  );
};

export default TarotReader;
