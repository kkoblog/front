'use client';

import { useState } from 'react';
import { DoshaType, Question, doshaQuestions } from '../data/doshaTypes';
import React from 'react';

interface Answer {
  current: number;
  childhood: number;
}

interface QuestionAnswers {
  [key: number]: Answer;
}

export default function DoshaDiagnosis() {
  const [answers, setAnswers] = useState<QuestionAnswers>({});

  const handleAnswerChange = (questionId: number, period: 'current' | 'childhood', value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        [period]: value
      }
    }));
  };

  const calculateScores = () => {
    const scores = {
      V: { physical: 0, physiological: 0, psychological: 0 },
      P: { physical: 0, physiological: 0, psychological: 0 },
      K: { physical: 0, physiological: 0, psychological: 0 }
    };

    Object.entries(answers).forEach(([questionId, answer]) => {
      const question = doshaQuestions.find(q => q.id === parseInt(questionId));
      if (question) {
        scores[question.type][question.category] += (answer.current + answer.childhood) / 2;
      }
    });

    return scores;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* 説明文の固定ヘッダー */}
      <div className="sticky top-0 bg-white p-6 shadow-lg rounded-lg mb-8 z-10">
        <h2 className="text-2xl font-bold mb-4">ドーシャチェック 問診表</h2>
        <p className="text-gray-600">
          下記の60の質問にお答えください。ご自分の体質・気質に完全にあっていると思えば4点、
          大体あっていると思えば3点、まあまああっていると思えば2点、少しだけあっていると思えば1点、
          全くあっていないと思えば0点をつけてください。
        </p>
      </div>

      {/* 質問リスト */}
      <div className="space-y-8">
        {doshaQuestions.map((question) => (
          <div key={question.id} className="bg-white p-6 rounded-lg shadow">
            <div className="mb-4">
              <span className="text-sm font-semibold text-gray-500">
                質問 {question.id}
              </span>
              <h3 className="text-lg font-medium mt-1">{question.text}</h3>
            </div>

            {/* 現在の状態 */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                現在の状態
              </label>
              <div className="flex items-center justify-between gap-2">
                {[0, 1, 2, 3, 4].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleAnswerChange(question.id, 'current', value)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all
                      ${answers[question.id]?.current === value
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'border-gray-300 hover:border-blue-500'
                      }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            {/* 幼少期の状態 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                幼少期の状態
              </label>
              <div className="flex items-center justify-between gap-2">
                {[0, 1, 2, 3, 4].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleAnswerChange(question.id, 'childhood', value)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all
                      ${answers[question.id]?.childhood === value
                        ? 'bg-green-500 text-white border-green-500'
                        : 'border-gray-300 hover:border-green-500'
                      }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 集計表 */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-bold mb-4">集計結果</h3>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div className="font-medium">カテゴリー</div>
          <div className="font-medium">ヴァータ (V)</div>
          <div className="font-medium">ピッタ (P)</div>
          <div className="font-medium">カファ (K)</div>

          {['physical', 'physiological', 'psychological'].map((category) => {
            const scores = calculateScores();
            return (
              <React.Fragment key={category}>
                <div className="text-left">{
                  category === 'physical' ? '身体面' :
                  category === 'physiological' ? '生理面' : '心理面'
                }</div>
                <div>{scores.V[category as keyof typeof scores.V]}</div>
                <div>{scores.P[category as keyof typeof scores.P]}</div>
                <div>{scores.K[category as keyof typeof scores.K]}</div>
              </React.Fragment>
            );
          })}

          <div className="font-medium text-left">合計</div>
          <div className="font-medium">
            {Object.values(calculateScores().V).reduce((a, b) => a + b, 0)}
          </div>
          <div className="font-medium">
            {Object.values(calculateScores().P).reduce((a, b) => a + b, 0)}
          </div>
          <div className="font-medium">
            {Object.values(calculateScores().K).reduce((a, b) => a + b, 0)}
          </div>
        </div>
      </div>
    </div>
  );
} 