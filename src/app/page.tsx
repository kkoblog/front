'use client';

import { useState } from 'react';
import { calculateSoulColor } from '@/utils/soulColorCalculator';
import { soulColorsData, SoulColorType, SoulColorData } from '@/data/soulColors';
import DoshaDiagnosis from './components/DoshaDiagnosis';

type DiagnosisType = '魂の色' | '食・体質' | '嗅覚' | null;

function SoulColorDiagnosis() {
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [soulColor, setSoulColor] = useState<SoulColorType | null>(null);
  const [month, setMonth] = useState<string>('');
  const [day, setDay] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (newMonth: string, newDay: string) => {
    const monthNum = parseInt(newMonth);
    const dayNum = parseInt(newDay);

    if (monthNum >= 1 && monthNum <= 12 && dayNum >= 1 && dayNum <= 31) {
      const date = new Date(2024, monthNum - 1, dayNum);
      setBirthDate(date);
      try {
        const color = calculateSoulColor(date);
        setSoulColor(color);
      } catch (error) {
        setSoulColor(null);
      }
    } else {
      setSoulColor(null);
    }
  };

  const handleSubmit = async () => {
    if (soulColor) {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsLoading(false);
      setShowResult(true);
    }
  };

  if (showResult && soulColor) {
    return (
      <div className="space-y-8 animate-fadeIn">
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <div className="text-center mb-12">
            <div className="text-6xl mb-4">{soulColorsData[soulColor].emoji}</div>
            <h2 className="text-3xl font-bold mb-2">
              あなたの魂の色は「{soulColor}」です
            </h2>
            <h3 className="text-xl text-gray-600">
              {soulColorsData[soulColor].title}
            </h3>
          </div>
          
          <div className="space-y-8">
            <Section 
              title="好きな言葉" 
              content={soulColorsData[soulColor].characteristics.favoriteWords}
              emoji="💭"
            />
            <Section 
              title="言われたくない言葉" 
              content={soulColorsData[soulColor].characteristics.unwantedWords}
              emoji="🚫"
            />
            <Section 
              title="初対面の人から見たあなた" 
              content={soulColorsData[soulColor].characteristics.firstImpression}
              emoji="👥"
            />
            <Section 
              title="息を吸うようにやってしまうこと" 
              content={soulColorsData[soulColor].characteristics.naturalBehavior}
              emoji="🌟"
            />
            <Section 
              title="地雷（取り扱い注意点）" 
              content={soulColorsData[soulColor].characteristics.landmines}
              emoji="💣"
            />
            <Section 
              title="概念が無いほど（イメージすらできない）、できないこと" 
              content={soulColorsData[soulColor].characteristics.impossibleThings}
              emoji="❌"
            />
            <Section 
              title="お金の使い方" 
              content={soulColorsData[soulColor].characteristics.moneyUsage}
              emoji="💰"
            />
            <Section 
              title="使命" 
              content={soulColorsData[soulColor].characteristics.mission}
              emoji="🎯"
            />
            <Section 
              title="健康管理" 
              content={soulColorsData[soulColor].characteristics.healthManagement}
              emoji="💪"
            />
            <Section 
              title="対人関係" 
              content={
                <RelationshipsSection 
                  relationships={soulColorsData[soulColor].characteristics.relationships} 
                />
              }
              emoji="👥"
            />
            <Section 
              title="悩み事への対処" 
              content={soulColorsData[soulColor].characteristics.troubleHandling}
              emoji="🤔"
            />
            <Section 
              title="簡単にできちゃう職業" 
              content={soulColorsData[soulColor].characteristics.easyJobs}
              emoji="💼"
            />
            <Section 
              title="他人からリスペクトされる点" 
              content={soulColorsData[soulColor].characteristics.respectedPoints}
              emoji="✨"
            />
            <Section 
              title="食事の傾向" 
              content={soulColorsData[soulColor].characteristics.foodPreferences}
              emoji="🍽️"
            />
            <Section 
              title="同じ魂の色の有名人" 
              content={soulColorsData[soulColor].characteristics.celebrities}
              emoji="👥"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fadeIn">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
        <h2 className="text-2xl font-bold mb-8">🎂 あなたの誕生日を教えてください</h2>
        <div className="flex items-center gap-4 max-w-md mx-auto">
          <div className="flex-1">
            <select
              value={month}
              onChange={(e) => {
                const newMonth = e.target.value;
                setMonth(newMonth);
                handleDateChange(newMonth, day);
              }}
              className="w-full p-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            >
              <option value="">月</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                <option key={m} value={m}>{m}月</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <select
              value={day}
              onChange={(e) => {
                const newDay = e.target.value;
                setDay(newDay);
                handleDateChange(month, newDay);
              }}
              className="w-full p-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            >
              <option value="">日</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                <option key={d} value={d}>{d}日</option>
              ))}
            </select>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          disabled={!soulColor || isLoading}
          className={`mt-8 px-8 py-4 text-lg font-semibold rounded-full transition-all transform hover:scale-105 relative
            ${isLoading 
              ? 'bg-blue-400 cursor-wait' 
              : soulColor 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
          {isLoading ? (
            <>
              <span className="opacity-0">診断する</span>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex items-center gap-2">
                  <span className="text-white">診断中</span>
                  <span className="text-white animate-pulse">...</span>
                </div>
              </div>
            </>
          ) : (
            '診断する'
          )}
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedDiagnosis, setSelectedDiagnosis] = useState<DiagnosisType>(null);

  const diagnosisTypes = [
    { type: '魂の色', emoji: '🎨', description: '誕生日から魂の色を診断します' },
    { type: '食・体質', emoji: '🍽️', description: '質問に答えてあなたの体質タイプを診断します' },
    { type: '嗅覚', emoji: '👃', description: '準備中...' },
  ] as const;

  return (
    <main className="min-h-screen p-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto">
        {!selectedDiagnosis ? (
          <div className="text-center space-y-8 animate-fadeIn">
            <h1 className="text-4xl font-bold mb-2">パーソナリティ診断</h1>
            <p className="text-gray-600 mb-12">あなたの個性を見つけましょう</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {diagnosisTypes.map(({ type, emoji, description }) => (
                <button
                  key={type}
                  onClick={() => setSelectedDiagnosis(type as DiagnosisType)}
                  className={`p-8 rounded-2xl shadow-lg bg-white hover:bg-gray-50 transition-all transform hover:scale-105
                    ${type === '嗅覚' ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={type === '嗅覚'}
                >
                  <div className="text-5xl mb-4">{emoji}</div>
                  <div className="text-xl font-semibold mb-2">{type}診断</div>
                  <div className="text-gray-600 text-sm">{description}</div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <button
              onClick={() => setSelectedDiagnosis(null)}
              className="mb-4 px-4 py-2 text-blue-600 hover:text-blue-800 flex items-center gap-2 rounded-lg hover:bg-blue-50 transition-all"
            >
              ← 診断メニューに戻る
            </button>
            {selectedDiagnosis === '魂の色' && <SoulColorDiagnosis />}
            {selectedDiagnosis === '食・体質' && <DoshaDiagnosis />}
          </div>
        )}
      </div>
    </main>
  );
}

function Section({ title, content, emoji }: { title: string; content: string | React.ReactNode; emoji: string }) {
  return (
    <div className="border-b pb-6">
      <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <span>{emoji}</span>
        <span>{title}</span>
      </h4>
      {typeof content === 'string' ? (
        <p className="text-gray-700 whitespace-pre-line leading-relaxed">{content}</p>
      ) : (
        content
      )}
    </div>
  );
}

function RelationshipsSection({ relationships }: { relationships: SoulColorData['characteristics']['relationships'] }) {
  return (
    <div className="space-y-4">
      <p className="text-gray-700">{relationships.general}</p>
      <ul className="space-y-2">
        <li className="flex items-center gap-2">
          <span className="text-blue-500">👥</span>
          <span>友人関係：{relationships.friends}</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="text-blue-500">👨‍👩‍👦</span>
          <span>家族関係：{relationships.family}</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="text-blue-500">❤️</span>
          <span>恋愛関係：{relationships.romance}</span>
        </li>
      </ul>
    </div>
  );
}
