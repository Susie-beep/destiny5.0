import React, { useState } from 'react';
import { HistoryItem, CompatibilityHistoryItem, TarotHistoryItem } from '../types';
import { X, Calendar, Heart, Sparkles, Clock } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
}

const HistoryModal: React.FC<Props> = ({ isOpen, onClose, history, onSelect }) => {
  const [activeTab, setActiveTab] = useState<'compatibility' | 'tarot'>('compatibility');

  if (!isOpen) return null;

  const filteredHistory = history.filter(item => item.type === activeTab);

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-[#F9F7F5] border border-white/60 rounded-3xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl animate-fade-in overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-white/50 border-b border-[#4A403A]/10">
          <h2 className="text-2xl font-bold text-[#4A403A] flex items-center gap-2 font-serif">
            <Clock className="text-[#9C89B8]" /> 历史记录
          </h2>
          <button onClick={onClose} className="text-[#6D597A] hover:text-[#B56576] transition-colors p-1 rounded-full hover:bg-white/50">
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#4A403A]/10 bg-white/30">
          <button
            onClick={() => setActiveTab('compatibility')}
            className={`flex-1 py-4 font-bold transition-all relative ${
              activeTab === 'compatibility' ? 'text-[#9C89B8] bg-white/20' : 'text-[#6D597A]/60 hover:text-[#6D597A]'
            }`}
          >
            缘分测试
            {activeTab === 'compatibility' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9C89B8]"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('tarot')}
            className={`flex-1 py-4 font-bold transition-all relative ${
              activeTab === 'tarot' ? 'text-[#9C89B8] bg-white/20' : 'text-[#6D597A]/60 hover:text-[#6D597A]'
            }`}
          >
            塔罗占卜
            {activeTab === 'tarot' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9C89B8]"></div>
            )}
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-[#4A3B4E]/5">
          {filteredHistory.length === 0 ? (
            <div className="text-center py-12 text-[#6D597A]/50 italic">
              暂无记录
            </div>
          ) : (
            <div className="space-y-3">
              {filteredHistory.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelect(item)}
                  className="bg-white/60 hover:bg-white border border-white/60 hover:border-[#9C89B8] rounded-2xl p-4 cursor-pointer transition-all group shadow-sm hover:shadow-md"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-[#6D597A]/70 flex items-center gap-1">
                      <Calendar size={12} /> {formatDate(item.timestamp)}
                    </span>
                    {item.type === 'compatibility' ? (
                      <span className={`text-sm font-bold ${
                        (item as CompatibilityHistoryItem).report.overallScore >= 80 ? 'text-[#B56576]' : 'text-[#9C89B8]'
                      }`}>
                         {(item as CompatibilityHistoryItem).report.overallScore}% 契合
                      </span>
                    ) : (
                      <span className="text-xs text-[#9C89B8] border border-[#9C89B8]/50 px-2 py-0.5 rounded-full">
                        已解读
                      </span>
                    )}
                  </div>

                  {item.type === 'compatibility' ? (
                    <div>
                      <div className="flex items-center gap-2 text-[#4A403A] font-bold mb-1">
                        <Heart size={14} className="text-[#B56576]" fill="currentColor" />
                        <span>缘分测试结果</span>
                      </div>
                      <p className="text-sm text-[#4A403A]/70 line-clamp-2">
                        {(item as CompatibilityHistoryItem).report.summary}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 text-[#4A403A] font-bold mb-2">
                        <Sparkles size={14} className="text-[#9C89B8]" />
                        <span className="text-sm">
                           {(item as TarotHistoryItem).cards.map(c => c.name.split(' ')[0]).join(' + ')}
                        </span>
                      </div>
                      <p className="text-sm text-[#4A403A]/70 line-clamp-2">
                        {(item as TarotHistoryItem).interpretation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;