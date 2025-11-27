
import React, { useState } from 'react';
import { PersonData, Gender, MBTI, BloodType, Dimension } from '../types';
import { ZODIAC_SIGNS, CHINESE_ZODIAC } from '../constants';
import { Sparkles, Heart } from 'lucide-react';

interface Props {
  onSubmit: (p1: PersonData, p2: PersonData, dimensions: Dimension[]) => void;
  isLoading: boolean;
}

const initialPerson: PersonData = {
  birthDate: '',
  birthTime: '',
  gender: '',
  mbti: '',
  bloodType: '',
  career: '',
  zodiac: '',
  shengxiao: ''
};

const CompatibilityForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [p1, setP1] = useState<PersonData>({ ...initialPerson });
  const [p2, setP2] = useState<PersonData>({ ...initialPerson });
  const [selectedDimensions, setSelectedDimensions] = useState<Set<Dimension>>(new Set(['mbti']));

  const toggleDimension = (dim: Dimension) => {
    const newSet = new Set(selectedDimensions);
    if (newSet.has(dim)) {
      newSet.delete(dim);
    } else {
      newSet.add(dim);
    }
    setSelectedDimensions(newSet);
  };

  const handleChange = (
    personKey: 1 | 2,
    field: keyof PersonData,
    value: string
  ) => {
    const setter = personKey === 1 ? setP1 : setP2;
    setter((prev) => ({ ...prev, [field]: value }));
  };

  const getGenderLabel = (g: Gender) => {
      switch(g) {
          case Gender.Male: return '男';
          case Gender.Female: return '女';
          case Gender.Other: return '其他';
          default: return g;
      }
  };

  const dimensionButtons: { id: Dimension; label: string }[] = [
    { id: 'mbti', label: 'MBTI' },
    { id: 'zodiac', label: '星座' },
    { id: 'shengxiao', label: '生肖' },
    { id: 'bloodType', label: '血型' },
    { id: 'bazi', label: '八字' },
    { id: 'career', label: '职业' },
  ];

  // Shared Input Style (Light Mode)
  const inputClass = "w-full bg-white/60 border border-white/80 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#9C89B8] focus:border-transparent focus:outline-none text-[#4A403A] placeholder-[#4A403A]/40 shadow-sm transition-all";
  const labelClass = "block text-xs font-bold uppercase text-[#6D597A] mb-1 tracking-wider";

  const renderInputs = (person: PersonData, key: 1 | 2) => (
    <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 h-full transition-all duration-300 hover:bg-white/60">
      <h3 className="text-2xl font-bold text-center text-[#4A403A] border-b border-[#4A403A]/10 pb-2 mb-2 font-serif">
        {key === 1 ? '你 (You)' : 'Ta'}
      </h3>
      
      {/* Gender is always shown */}
      <div>
         <label className={labelClass}>性别</label>
         <select 
            value={person.gender}
            onChange={(e) => handleChange(key, 'gender', e.target.value as Gender)}
            className={inputClass}
          >
            <option value="">请选择</option>
            {Object.values(Gender).map(g => <option key={g} value={g} className="bg-white text-[#4A403A]">{getGenderLabel(g)}</option>)}
         </select>
      </div>

      {selectedDimensions.has('mbti') && (
        <div>
           <label className={labelClass}>MBTI 人格</label>
           <select 
              value={person.mbti}
              onChange={(e) => handleChange(key, 'mbti', e.target.value as MBTI)}
              className={inputClass}
            >
              <option value="">请选择</option>
              {Object.values(MBTI).map(m => <option key={m} value={m} className="bg-white text-[#4A403A]">{m}</option>)}
           </select>
        </div>
      )}

      {selectedDimensions.has('zodiac') && (
        <div>
           <label className={labelClass}>星座</label>
           <select 
              value={person.zodiac}
              onChange={(e) => handleChange(key, 'zodiac', e.target.value)}
              className={inputClass}
            >
              <option value="">请选择</option>
              {ZODIAC_SIGNS.map(z => <option key={z} value={z} className="bg-white text-[#4A403A]">{z}</option>)}
           </select>
        </div>
      )}

      {selectedDimensions.has('shengxiao') && (
        <div>
           <label className={labelClass}>生肖</label>
           <select 
              value={person.shengxiao}
              onChange={(e) => handleChange(key, 'shengxiao', e.target.value)}
              className={inputClass}
            >
              <option value="">请选择</option>
              {CHINESE_ZODIAC.map(s => <option key={s} value={s} className="bg-white text-[#4A403A]">{s}</option>)}
           </select>
        </div>
      )}

      {selectedDimensions.has('bloodType') && (
        <div>
           <label className={labelClass}>血型</label>
           <select 
              value={person.bloodType}
              onChange={(e) => handleChange(key, 'bloodType', e.target.value as BloodType)}
              className={inputClass}
            >
              <option value="">请选择</option>
              {Object.values(BloodType).map(b => <option key={b} value={b} className="bg-white text-[#4A403A]">{b}型</option>)}
           </select>
        </div>
      )}

      {selectedDimensions.has('bazi') && (
        <div className="grid grid-cols-2 gap-2">
          <div className="col-span-2">
            <label className={labelClass}>八字所需 (出生日期)</label>
            <input
              type="date"
              value={person.birthDate}
              onChange={(e) => handleChange(key, 'birthDate', e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>出生时间</label>
            <input
              type="time"
              value={person.birthTime}
              onChange={(e) => handleChange(key, 'birthTime', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      )}

      {selectedDimensions.has('career') && (
        <div>
          <label className={labelClass}>职业</label>
          <input
            type="text"
            value={person.career}
            onChange={(e) => handleChange(key, 'career', e.target.value)}
            className={inputClass}
            placeholder="例如：工程师"
          />
        </div>
      )}
    </div>
  );

  const isFormValid = () => {
      if (selectedDimensions.size === 0) return false;
      
      // Helper to check if a person has valid data for selected dimensions
      const checkPerson = (p: PersonData) => {
          if (!p.gender) return false; // Gender is mandatory
          if (selectedDimensions.has('mbti') && !p.mbti) return false;
          if (selectedDimensions.has('zodiac') && !p.zodiac) return false;
          if (selectedDimensions.has('shengxiao') && !p.shengxiao) return false;
          if (selectedDimensions.has('bloodType') && !p.bloodType) return false;
          if (selectedDimensions.has('bazi') && !p.birthDate) return false; 
          if (selectedDimensions.has('career') && !p.career.trim()) return false;
          return true;
      };

      return checkPerson(p1) && checkPerson(p2);
  };

  return (
   <div className="max-w-4xl mx-auto w-full p-4 relative z-10">
      
      {/* Dimension Selectors */}
      <div className="mb-8 flex flex-wrap justify-center gap-3">
          {dimensionButtons.map((btn) => (
              <button
                key={btn.id}
                onClick={() => toggleDimension(btn.id)}
                className={`px-5 py-2 rounded-full border shadow-sm transition-all duration-300 text-sm font-bold ${
                    selectedDimensions.has(btn.id)
                    ? 'bg-[#9C89B8] border-[#9C89B8] text-white shadow-lg transform scale-105'
                    : 'bg-white/50 border-white/50 text-[#6D597A] hover:bg-white hover:border-[#9C89B8] hover:text-[#9C89B8]'
                }`}
              >
                  {btn.label}
              </button>
          ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        {/* Connector Heart for Desktop */}
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 justify-center items-center pointer-events-none">
             <div className="bg-white/80 p-3 rounded-full border border-[#B56576]/20 shadow-lg backdrop-blur-sm">
                <Heart className="text-[#B56576] w-8 h-8 animate-pulse" fill="currentColor" />
             </div>
        </div>

        {renderInputs(p1, 1)}
        {renderInputs(p2, 2)}
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={() => onSubmit(p1, p2, Array.from(selectedDimensions))}
          disabled={isLoading || !isFormValid()}
          className="btn-primary group relative inline-flex items-center justify-center px-10 py-3 text-lg font-bold transition-all duration-200 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#9C89B8] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
        >
          <span className="relative flex items-center gap-2">
            {isLoading ? (
                <>
                 <Sparkles className="animate-spin w-5 h-5" /> 命运演算中...
                </>
            ) : (
                <>
                <Sparkles className="w-5 h-5" /> 揭示命运
                </>
            )}
          </span>
        </button>
        {!isFormValid() && selectedDimensions.size === 0 && (
             <p className="text-[#B56576] text-sm mt-2 font-medium">请至少选择一项评估维度</p>
        )}
        {!isFormValid() && selectedDimensions.size > 0 && (
             <p className="text-[#B56576] text-sm mt-2 font-medium">请完善双方已选维度的信息 (包括性别)</p>
        )}
      </div>
    </div>
  );
};

export default CompatibilityForm;
