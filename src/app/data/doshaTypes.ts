export type DoshaType = 'V' | 'P' | 'K';

export interface Question {
  id: number;
  category: 'physical' | 'physiological' | 'psychological';
  type: DoshaType;
  text: string;
}

export const doshaQuestions: Question[] = [
  // ヴァータ (V) - 身体面
  { id: 1, category: 'physical', type: 'V', text: '痩せ型である。' },
  { id: 2, category: 'physical', type: 'V', text: '身長のわりに、手足が長い、あるいは、短い。' },
  { id: 3, category: 'physical', type: 'V', text: '手足の静脈が浮き出ている。' },
  { id: 4, category: 'physical', type: 'V', text: '歯の大きさが不揃いで、並びもよくない。' },
  { id: 5, category: 'physical', type: 'V', text: '肌が乾燥してカサつきやすい。' },
  { id: 6, category: 'physical', type: 'V', text: '目は小さめで細く、きょろきょろしている。' },

  // ヴァータ (V) - 生理面
  { id: 7, category: 'physiological', type: 'V', text: '胃腸が弱く、食欲にムラがある。' },
  { id: 8, category: 'physiological', type: 'V', text: '人よりも歩くのが速く、動作も素早い。' },
  { id: 9, category: 'physiological', type: 'V', text: '早口で、おしゃべりだ。' },
  { id: 10, category: 'physiological', type: 'V', text: '寒がりで、手足が冷える。' },
  { id: 11, category: 'physiological', type: 'V', text: 'お腹にガスがたまりやすく、便秘しがちである。' },
  { id: 12, category: 'physiological', type: 'V', text: '寝つきが悪いことがあり、眠りも浅い。' },
  { id: 13, category: 'physiological', type: 'V', text: '関節がポキポキ、あるいはブチブチなることがある。' },

  // ヴァータ (V) - 心理面
  { id: 14, category: 'psychological', type: 'V', text: '新しいことを覚えるのも速いが、忘れるのも速い。' },
  { id: 15, category: 'psychological', type: 'V', text: '決断力がなく、過ぎたことでクヨクヨする。' },
  { id: 16, category: 'psychological', type: 'V', text: 'お金を儲けるのもうまいが、使うのも早い。' },
  { id: 17, category: 'psychological', type: 'V', text: '他人に気軽に話しかけ、すぐ仲良くなれる。' },
  { id: 18, category: 'psychological', type: 'V', text: 'アイデアがよく浮かび、創造的である。' },
  { id: 19, category: 'psychological', type: 'V', text: '新しい環境にたやすく溶け込み、影響されやすい。' },
  { id: 20, category: 'psychological', type: 'V', text: '好奇心が強く何事にも興味を示すが、長続きしない。' },

  // ピッタ (P) - 身体面
  { id: 21, category: 'physical', type: 'P', text: '中肉中背である。' },
  { id: 22, category: 'physical', type: 'P', text: 'ホクロが多く、シミ・ソバカスができやすい。' },
  { id: 23, category: 'physical', type: 'P', text: '顔や鼻の頭が赤みがかっている。' },
  { id: 24, category: 'physical', type: 'P', text: '毛髪やそのほかの体毛が少なく、柔らかい。' },
  { id: 25, category: 'physical', type: 'P', text: '肌の色が濃く、日焼けしやすい。' },
  { id: 26, category: 'physical', type: 'P', text: '眼差しが鋭く、目は充血しやすい。' },

  // ピッタ (P) - 生理面
  { id: 27, category: 'physiological', type: 'P', text: '食欲が旺盛で、空腹に耐えられない。' },
  { id: 28, category: 'physiological', type: 'P', text: '行動は正確で、無駄がない。' },
  { id: 29, category: 'physiological', type: 'P', text: '話すのがうまいといわれる。' },
  { id: 30, category: 'physiological', type: 'P', text: '汗かきで、暑が苦手である。' },
  { id: 31, category: 'physiological', type: 'P', text: '便通は一日二回以上あり、柔らかめだ。' },
  { id: 32, category: 'physiological', type: 'P', text: '胸焼けや口内炎、そのほかの炎症が起こりやすい。' },
  { id: 33, category: 'physiological', type: 'P', text: '冷たい飲み物や食べ物が好きだ。' },

  // ピッタ (P) - 心理面
  { id: 34, category: 'psychological', type: 'P', text: '物事に異常に挑戦していくところがある。' },
  { id: 35, category: 'psychological', type: 'P', text: '気が短く、イライラすることがよくある。' },
  { id: 36, category: 'psychological', type: 'P', text: '本当に価値があると思うものに惜しみなく出費することがある。' },
  { id: 37, category: 'psychological', type: 'P', text: 'リーダーになる意欲がある。' },
  { id: 38, category: 'psychological', type: 'P', text: '物事は伝統的に、順序よく行いたいほうだ。' },
  { id: 39, category: 'psychological', type: 'P', text: '完全主義者といわれ、他人への評価もきびしい。' },
  { id: 40, category: 'psychological', type: 'P', text: '他人からの評判が気になる。' },

  // カファ (K) - 身体面
  { id: 41, category: 'physical', type: 'K', text: 'がっしりした体型をしていて、腕力が強い。' },
  { id: 42, category: 'physical', type: 'K', text: '太りやすい体質である。' },
  { id: 43, category: 'physical', type: 'K', text: '毛髪は黒くて、フサフサしている。' },
  { id: 44, category: 'physical', type: 'K', text: '歯は白くて、並びがよい。' },
  { id: 45, category: 'physical', type: 'K', text: '肌は柔らかく滑らかで、色白である。' },
  { id: 46, category: 'physical', type: 'K', text: '目は大きめで、やさしい眼差しをしている。' },

  // カファ (K) - 生理面
  { id: 47, category: 'physiological', type: 'K', text: '食欲は安定していて、食事を抜いても我慢できる。' },
  { id: 48, category: 'physiological', type: 'K', text: '歩き方や食べ方、動作全般がゆっくりしている。' },
  { id: 49, category: 'physiological', type: 'K', text: 'ゆっくり話し、口数も少ない。' },
  { id: 50, category: 'physiological', type: 'K', text: '湿気が多くて寒い気候が苦手で、すぐに鼻水がでる。' },
  { id: 51, category: 'physiological', type: 'K', text: '一日一回規則的な便通がある。' },
  { id: 52, category: 'physiological', type: 'K', text: '関節はがっしりしていて、なめらかに動く。' },
  { id: 53, category: 'physiological', type: 'K', text: 'どこでもぐっすり寝ることができる。' },

  // カファ (K) - 心理面
  { id: 54, category: 'psychological', type: 'K', text: '覚えるのは遅いが、一度覚えるとなかなか忘れない。' },
  { id: 55, category: 'psychological', type: 'K', text: '同情心に富み、困った人には助けないではいられない。' },
  { id: 56, category: 'psychological', type: 'K', text: 'お金を使うより、貯める方が好きだ。' },
  { id: 57, category: 'psychological', type: 'K', text: '人見知りするほうだが、一旦友情が芽生えると長続きする。' },
  { id: 58, category: 'psychological', type: 'K', text: 'なかなか新しいことを始めないが、始めたことは集中できる。' },
  { id: 59, category: 'psychological', type: 'K', text: 'マイペースで、環境に溶け込むのは遅い。' },
  { id: 60, category: 'psychological', type: 'K', text: '長時間の労働や運動に耐えることができる' }
]; 