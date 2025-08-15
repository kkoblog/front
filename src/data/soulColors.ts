export type SoulColorType = '青' | '赤' | 'オレンジ' | '黄' | '緑';

export interface SoulColorData {
  color: SoulColorType;
  emoji: string;          // 色を表す絵文字
  dateRange: {
    start: { month: number; day: number };
    end: { month: number; day: number };
  };
  title: string;
  characteristics: {
    favoriteWords: string;          // 好きな言葉
    unwantedWords: string;          // 言われたくない言葉
    firstImpression: string;        // 初対面の人から見たあなた
    naturalBehavior: string;        // 息を吸うようにやってしまうこと
    landmines: string;              // 地雷（取り扱い注意点）
    impossibleThings: string;       // 概念が無いほど（イメージすらできない）、できないこと
    moneyUsage: string;             // お金の使い方
    mission: string;                // 使命
    healthManagement: string;       // 健康管理
    relationships: {                // 対人関係
      general: string;              // 基本的な対人関係
      friends: string;              // 友人関係
      family: string;               // 家族関係
      romance: string;              // 恋愛関係
    };
    troubleHandling: string;        // 悩み事
    easyJobs: string;              // 簡単にできちゃう職業
    respectedPoints: string;        // 他人からリスペクトされる点
    foodPreferences: string;        // 食事の傾向
    celebrities: string;            // タレント
  };
}

export const soulColorsData: Record<SoulColorType, SoulColorData> = {
  '青': {
    color: '青',
    emoji: '🔵',
    dateRange: {
      start: { month: 8, day: 17 },
      end: { month: 10, day: 28 }
    },
    title: '分析型・知性型・場の活性化',
    characteristics: {
      favoriteWords: '論理的／冷静／信頼できる',
      unwantedWords: '「考えすぎ」「細かすぎ」「遅い」「分かってないな～」',
      firstImpression: '突拍子もない、気分屋、よく喋る',
      naturalBehavior: '息を吸うようにやってしまうこと：情報収集、直感任せ、勢いだけの行動、人との比較',
      landmines: '嘘をつく、言葉と行動、整合性が無い行動は不信感を感じ始め、ハレーションを起こす',
      impossibleThings: '計画立てた自己成長、感情の暴走、混乱、非効率',
      moneyUsage: '投資、リサーチ・比較・費用対効果を重視',
      mission: '人や状況を整理し、個性が爆発する世界の創造',
      healthManagement: 'ハイペースで一気にこなすタイプ\n記録を取りながら健康の推移を楽しむことが得意\n周りに宣言しながら頑張る',
      relationships: {
        general: '基本的に少数精鋭、落ち着いた関係値を望むがドラマチックな展開が毎回起こってしまう',
        friends: '周りから好かれるが本人は理論的に合う相手と少数精鋭',
        family: '一定の距離が必要、厄介な喧嘩は避けがち',
        romance: '信頼＞感情の盛り上がり、一途で尽くしまくる'
      },
      troubleHandling: '言いまくる',
      easyJobs: 'MC、会計士、他人のお世話する職',
      respectedPoints: '論理力、冷静さ、確実さ',
      foodPreferences: '・食のバランスや栄養を意識する傾向\n・カロリーや成分を見て買う\n・時間を決めて食べたい\n・無駄食い・だら食いは嫌いだが好きなものはドカンと食べたい\n・偏食は少ないが好き嫌いは理屈で整理されている',
      celebrities: 'YOU、マツコ・デラックス、中居、松本人志、ガーシー、矢沢永吉、仲里依紗、中田のあっちゃん、渡部（不倫）'
    }
  },
  '赤': {
    color: '赤',
    emoji: '🔴',
    dateRange: {
      start: { month: 10, day: 29 },
      end: { month: 1, day: 7 }
    },
    title: '行動・突破型・破壊と創造',
    characteristics: {
      favoriteWords: '唯一無二／自分らしさ／あなたがいれば安心／個性、感性',
      unwantedWords: '「足並み揃えて？」「空気読んで」「あなたのこと、あの人がこう言ってるよ」「仕切らないで」「出しゃばりだよね」',
      firstImpression: '自分の話が多い、個性的、印象強い、誘いづらい',
      naturalBehavior: 'アート、創造、即行動、仕切り、目標達成',
      landmines: '記念日、お祝いの観点を粗末に扱われると危険',
      impossibleThings: '受け身、長期待機、運に身を任せる',
      moneyUsage: '即断、お気に入りのブランドに一途、大きく遣う',
      mission: '個性、感性をテーマに、力を"自分のため"から"人のため"へ変換した時に使命に到達',
      healthManagement: '継続力無し、健康のためより美しさのためなら継続し、効果的な健康管理ができる\n手っ取り早く整形手術もOK\n怒ったり、ストレスを感じた時に破壊もしくはゴミ箱行き',
      relationships: {
        general: '主導権を握りたがる傾向が強い',
        friends: '引っ張る側、率先して動く',
        family: 'リーダータイプ、家族から理解はされない',
        romance: '主導権を持ちたいが、好きになると一途、肉体関係に執着する'
      },
      troubleHandling: '言いまくる、書きまくる、考察しまくって凹む',
      easyJobs: '営業、起業家、教師、指導者、リーダー業',
      respectedPoints: '圧倒的な行動力と突破力',
      foodPreferences: '・早食いしがち、内容より誰とどんな雰囲気で食べるか\n・食事を「燃料」と捉えがち\n・ボリューム重視／肉食傾向／エネルギー源重視',
      celebrities: '木村拓哉、石原さとみ、与沢翼、品川庄司の庄司、鴨頭嘉人、ほりえもん、小島よしお'
    }
  },
  'オレンジ': {
    color: 'オレンジ',
    emoji: '🟠',
    dateRange: {
      start: { month: 1, day: 8 },
      end: { month: 3, day: 20 }
    },
    title: '共感・共鳴型・シェア',
    characteristics: {
      favoriteWords: '感じる／繊細／あなたらしい',
      unwantedWords: '「自分の意見言って」「ちゃんとやって」「あなたらしさ出して」「感情的すぎる」「曖昧」',
      firstImpression: '人当たりが良い、穏やか、誘いやすい',
      naturalBehavior: '息を吸うようにやってしまうこと：感情を感じる、直感で動く',
      landmines: '不倫、裏切り行為などはオレンジの人が自己採点した点数よりも低く見積もられたとし、修復不可能になります',
      impossibleThings: '周りを視野に入れないで動く、心無い冷たい現実、喧嘩',
      moneyUsage: 'ストーリー、世界観、おさがりでもいい',
      mission: 'シェアの力を使い、社会がワクワクで満たされる世界づくり',
      healthManagement: 'コツコツ、誰にも言わずに長期間かけて取り組む、無理はしない\n自分の中の変化を楽しむが理想の体型への執着が強い',
      relationships: {
        general: 'ユニークな人が好きで引っ張られる',
        friends: '顔が広く見えるが共鳴できる相手数名',
        family: '感情のつながり一本',
        romance: '相手に合わせる、特に意見無し、一緒にいれることが大事'
      },
      troubleHandling: '言ってくれないと悲しいと言われたら言う',
      easyJobs: '占い師、アーティスト、セラピスト、俳優',
      respectedPoints: '感性の深さ、癒しの波動、芸術性',
      foodPreferences: '・香り・見た目・器にもこだわる\n・食事は「五感の癒し」\n・自然派・発酵・ローフードなど感性に合ったものを選ぶ\n・一人でも"雰囲気重視"の丁寧な食事をする傾向',
      celebrities: '菅田将暉、狩野英孝、ジャスティンビーバー、藤本ミキティー、杉浦太陽、佐々木希、ベッキー、進撃のノア'
    }
  },
  '黄': {
    color: '黄',
    emoji: '🟡',
    dateRange: {
      start: { month: 3, day: 21 },
      end: { month: 6, day: 2 }
    },
    title: '社交型・陽気型・ワクワク君',
    characteristics: {
      favoriteWords: '楽しい／かわいい／明るい',
      unwantedWords: '「シェアして」「過程共有して」「真面目にして」「向き合って」「子どもっぽい」「軽いね」',
      firstImpression: '明るい、華、楽しい人',
      naturalBehavior: '息を吸うようにやってしまうこと：場を盛り上げる、笑わせる、人と関わる',
      landmines: 'キャパをかけすぎたり、所有物を破壊されると（お金、家、家族など）、自我が崩壊する気分になり逃避します',
      impossibleThings: '黙る、空気が重い場所にいる、責任、孤独',
      moneyUsage: '気分・ノリ・楽しさで使う傾向',
      mission: '高揚感や人の心を明るく変える希望の存在をベースに、世の中のステージを一段階上げる',
      healthManagement: '楽しく続けられるかどうかがカギ\n皆と一緒にやるダンスに参加する、伴走者をつけるなど\n楽しい人が好き、ネガティブな人は嫌い',
      relationships: {
        general: '楽しく盛り上がれる関係を重視',
        friends: '広く浅くでも盛り上がれる相手がベスト、悩み事は共有しない',
        family: '和やかさ重視',
        romance: 'ドキドキ・刺激がないと飽きる、自分が惚れていたい'
      },
      troubleHandling: '墓場まで言わない',
      easyJobs: '司会業、接客、インスタグラマー、販売員、ユーチューバー',
      respectedPoints: '盛り上げ力、明るさ、親しみやすさ',
      foodPreferences: '・食は「楽しいもの」「映えるもの」\n・スイーツ・パン・流行りものに弱い\n・食べる相手・シチュエーションも大事\n・ダイエットより「一緒に楽しむ」が優先\n・作ってあげるのが好き',
      celebrities: 'HIKAKIN、ヒカル、DAIGO、浜田雅功、美輪明宏'
    }
  },
  '緑': {
    color: '緑',
    emoji: '🟢',
    dateRange: {
      start: { month: 6, day: 3 },
      end: { month: 8, day: 16 }
    },
    title: '機能的・自己成長・ステップアップ型',  // タイトルを修正
    characteristics: {
      favoriteWords: '必要だった／助かった／ありがとう',
      unwantedWords: '「感情表現して」「もっと主張して」「頼りない」「できてないね」「はっきりしない」「ちゃんと調べたの？」',
      firstImpression: '真面目、落ち着いている、しっかり者',
      naturalBehavior: '自己成長、ステップアップ、機能性の横展開',
      landmines: 'お金の面で損をさせたり、自己成長を阻害する行為は、悪魔とみなされ修復不可能になります',
      impossibleThings: '怒り、争い、断ること、感情で決断を下す',
      moneyUsage: '人のため、生活必需品のために使う',
      mission: '機能性をテーマに、世の中の常識が覆った時に使命に到達',
      healthManagement: 'マイペース、無理しない、気分で調整\n筋トレ嫌いな人が多い\n病気になった時にものすごい勢いで改善を図る',
      relationships: {
        general: '自分を必要としてくれる人が好き（安心する）',
        friends: '誘ってほしい、友達ほぼいないが問題ない',
        family: '献身型、支え手',
        romance: '受け身傾向、尽くすことが愛情表現'
      },
      troubleHandling: '言った方が相手のためになるなら言う',
      easyJobs: '技術職、弁護士、TVタレント（与えられた役目を気持ちは置いておいて全うできる）',
      respectedPoints: '論理的、努力量、結果へのコミット',
      foodPreferences: '・和食・家庭料理が好き\n・人と一緒にほっこり食べたい\n・「体に優しい」を重視（オーガニック・無添加など）\n・孤食だと食事は雑になる、相手に合わせられたら楽',
      celebrities: '西野亮廣、広末涼子、GAKT、大谷翔平、明石家さんま、仲里依紗の夫、福田萌、辻希美、ローランド、植松努、イーロン・マスク、トランプ'
    }
  }
}; 