import React from 'react';
import { CompatibilityReport } from '../types';
import { RadialBarChart, RadialBar, Legend, ResponsiveContainer, Tooltip, PolarAngleAxis } from 'recharts';
import { Star, Zap, Briefcase, Activity, Heart, Moon, Sparkles, Rabbit } from 'lucide-react';

interface Props {
  report: CompatibilityReport;
  onReset: () => void;
}

const CompatibilityResult: React.FC<Props> = ({ report, onReset }) => {
  
  // Light Morandi Palette for Chart
  const rawData = [
    { name: '星座', uv: report.breakdown.zodiac?.score || 0, fill: '#9C89B8', key: 'zodiac', desc: report.breakdown.zodiac?.description || '', icon: Moon }, 
    { name: 'MBTI', uv: report.breakdown.mbti?.score || 0, fill: '#E5989B', key: 'mbti', desc: report.breakdown.mbti?.description || '', icon: Activity },
    { name: '生肖', uv: report.breakdown.shengxiao?.score || 0, fill: '#B56576', key: 'shengxiao', desc: report.breakdown.shengxiao?.description || '', icon: Rabbit }, 
    { name: '血型', uv: report.breakdown.bloodType?.score || 0, fill: '#FFCDB2', key: 'bloodType', desc: report.breakdown.bloodType?.description || '', icon: Heart }, 
    { name: '八字', uv: report.breakdown.bazi?.score || 0, fill: '#B8BEDD', key: 'bazi', desc: report.breakdown.bazi?.description || '', icon: Star },
    { name: '事业', uv: report.breakdown.career?.score || 0, fill: '#6D597A', key: 'career', desc: report.breakdown.career?.description || '', icon: Briefcase },
  ];

  const activeData = rawData.filter(d => d.uv > 0);

  const getScoreColor = (score: number) => {
      if (score >= 90) return 'text-[#B56576]'; // Deep Rose
      if (score >= 70) return 'text-[#9C89B8]'; // Lavender
      if (score >= 50) return 'text-[#E5989B]'; // Soft Pink
      return 'text-[#6D597A]'; // Muted Purple
  };

  const Card = ({ title, score, text, icon: Icon }: any) => (
    <div className="glass-panel p-6 rounded-2xl hover:bg-white/70 transition-colors shadow-sm border border-white/40">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
            <div className="p-2 bg-white rounded-lg text-[#9C89B8] shadow-sm">
                <Icon size={20} />
            </div>
            <h4 className="font-bold text-lg text-[#4A403A] font-serif">{title}</h4>
        </div>
        <span className={`font-mono text-xl font-bold ${getScoreColor(score)}`}>{score}%</span>
      </div>
      <p className="text-[#4A403A]/80 text-sm leading-relaxed text-justify">{text}</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto w-full p-4 relative z-10 animate-fade-in">
        <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-[#4A403A] mb-4 font-serif">
                天命揭晓
            </h2>
            <div className="inline-block glass-panel px-8 py-4 rounded-full border border-white/60 bg-white/20">
                <span className="text-[#6D597A] uppercase tracking-widest text-xs font-bold block mb-1">综合契合度</span>
                <span className={`text-6xl font-bold ${getScoreColor(report.overallScore)}`}>{report.overallScore}%</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Chart Column */}
            {activeData.length > 0 && (
                <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center md:col-span-1 min-h-[300px]">
                     <ResponsiveContainer width="100%" height={300}>
                        <RadialBarChart innerRadius="20%" outerRadius="100%" data={activeData} startAngle={180} endAngle={0} barSize={20}>
                            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                            <RadialBar
                                label={{ position: 'insideStart', fill: '#4A3B4E', fontSize: '10px' }}
                                background={{ fill: '#F9F7F5' }}
                                dataKey="uv"
                            />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5989B', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', color: '#4A403A' }}
                                itemStyle={{ color: '#4A403A' }}
                            />
                            <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{top: 0, left: 0}} />
                        </RadialBarChart>
                    </ResponsiveContainer>
                </div>
            )}

            {/* Summary Column */}
            <div className={`${activeData.length > 0 ? 'md:col-span-2' : 'md:col-span-3'} glass-panel rounded-2xl p-8 flex flex-col justify-center`}>
                 <h3 className="text-2xl font-bold text-[#4A403A] mb-4 flex items-center gap-2 font-serif">
                    <Sparkles className="text-[#9C89B8]" />
                    大师批注
                 </h3>
                 <p className="text-lg text-[#4A403A]/90 leading-relaxed italic border-l-4 border-[#E5989B] pl-6 py-2">
                    "{report.summary}"
                 </p>
                 <div className="mt-6 pt-6 border-t border-[#4A403A]/10">
                     <h4 className="font-bold text-[#B56576] mb-2 uppercase text-xs tracking-wider">建议</h4>
                     <p className="text-[#4A403A]/80 leading-relaxed">{report.advice}</p>
                 </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeData.map((item) => (
                 <Card key={item.key} title={item.name} score={item.uv} text={item.desc} icon={item.icon} />
            ))}
        </div>

        <div className="mt-12 text-center">
            <button 
                onClick={onReset}
                className="px-8 py-3 border-2 border-[#9C89B8] text-[#9C89B8] font-bold rounded-full hover:bg-[#9C89B8] hover:text-white transition-all shadow-lg"
            >
                开始新的分析
            </button>
        </div>
    </div>
  );
};

export default CompatibilityResult;