import { SoulColorType, soulColorsData } from '@/data/soulColors';

function isDateInRange(
  date: { month: number; day: number },
  start: { month: number; day: number },
  end: { month: number; day: number }
): boolean {
  // 日付を数値化して比較（月を100倍して日を足す）
  const dateNum = date.month * 100 + date.day;
  const startNum = start.month * 100 + start.day;
  const endNum = end.month * 100 + end.day;

  // 年をまたがないケース（例：6/3〜8/16）
  if (startNum <= endNum) {
    return dateNum >= startNum && dateNum <= endNum;
  }
  
  // 年をまたぐケース（例：10/29〜1/7）
  // この場合、指定された日付が開始日以降、または終了日以前であればtrue
  return dateNum >= startNum || dateNum <= endNum;
}

export function calculateSoulColor(birthDate: Date): SoulColorType {
  const month = birthDate.getMonth() + 1; // JavaScriptの月は0から始まるため+1
  const day = birthDate.getDate();

  // 日付範囲の定義（画像の範囲に合わせて）
  const ranges = [
    { color: '青', start: { month: 8, day: 17 }, end: { month: 10, day: 28 } },
    { color: '赤', start: { month: 10, day: 29 }, end: { month: 1, day: 7 } },
    { color: 'オレンジ', start: { month: 1, day: 8 }, end: { month: 3, day: 20 } },
    { color: '黄', start: { month: 3, day: 21 }, end: { month: 6, day: 2 } },
    { color: '緑', start: { month: 6, day: 3 }, end: { month: 8, day: 16 } }
  ];

  for (const range of ranges) {
    if (isDateInRange(
      { month, day },
      range.start,
      range.end
    )) {
      return range.color as SoulColorType;
    }
  }

  throw new Error('Invalid birth date');
} 