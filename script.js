// ===========================================
// 脳トレ ドリル - メインスクリプト
// 計算ドリル
// ===========================================

// --- 定数 ---
var TOTAL_QUESTIONS = 10;

// --- 計算ドリル 難易度設定 ---
var CALC_DIFFICULTY_CONFIG = {
  easy: { label: '🌸 やさしい', num1Min: 1, num1Max: 9, num2Min: 1, num2Max: 9, choiceCount: 5, choiceRange: 3, answerMin: 2, answerMax: 18 },
  normal: { label: '🌻 ふつう', num1Min: 10, num1Max: 50, num2Min: 1, num2Max: 9, choiceCount: 5, choiceRange: 5, answerMin: 11, answerMax: 59 },
  hard: { label: '🔥 むずかしい', num1Min: 10, num1Max: 50, num2Min: 10, num2Max: 50, choiceCount: 5, choiceRange: 8, answerMin: 20, answerMax: 100 }
};

// --- 記憶チャレンジ 難易度設定 ---
var MEMORY_DIFFICULTY_CONFIG = {
  easy: { label: '🌸 超かんたん', correctCount: 1, choiceCount: 4, wordCount: 1, numCount: 0, instant: true },
  normal: { label: '🌻 かんたん', correctCount: 2, choiceCount: 4, wordCount: 2, numCount: 0, instant: false },
  hard: { label: '🔥 ふつう', correctCount: 3, choiceCount: 6, wordCount: 2, numCount: 1, instant: false }
};

// --- 間違い探し 難易度設定 ---
var ODD_ONE_DIFFICULTY_CONFIG = {
  easy: { label: '🌸 まちがいさがし', questionCount: 10 }
};

// --- 間違い探し データ ---
// --- 間違い探し カテゴリデータ ---
// --- 間違い探し カテゴリデータ ---
const oddCategories = {
  fruits: ["りんご", "みかん", "ぶどう", "もも", "なし", "いちご", "すいか", "メロン", "キウイ", "さくらんぼ"],
  animals: ["いぬ", "ねこ", "うさぎ", "ぞう", "きりん", "さる", "とら", "くま", "ライオン", "パンダ"],
  colors: ["あか", "あお", "きいろ", "みどり", "むらさき", "しろ", "くろ", "ピンク", "茶色", "オレンジ"],
  vehicles: ["くるま", "でんしゃ", "ひこうき", "ふね", "バス", "じてんしゃ", "タクシー", "パトカー", "救急車"],
  vegetables: ["にんじん", "だいこん", "キャベツ", "トマト", "じゃがいも", "たまねぎ", "きゅうり", "なす", "ピーマン"],
  stationery: ["えんぴつ", "けしごむ", "ノート", "はさみ", "じょうぎ", "ボールペン", "のり", "ホッチキス"],
  furniture: ["つくえ", "いす", "ベッド", "タンス", "ソファー", "テーブル", "本棚", "テレビ台"],
  nature: ["たいよう", "つき", "ほし", "くも", "にじ", "かみなり", "夕焼け", "山", "川", "海"],
  body: ["手", "足", "頭", "目", "耳", "口", "鼻"],
  clothing: ["帽子", "シャツ", "ズボン", "靴下", "靴", "手袋", "マフラー"],
  scene: ["お正月", "クリスマス", "運動会", "遠足", "お祭り"]
};

// --- ストループモード データ ---
const stroopColors = [
  { name: "赤", value: "red", label: "赤" },
  { name: "青", value: "blue", label: "青" },
  { name: "緑", value: "green", label: "緑" },
  { name: "黄", value: "gold", label: "黄" }
];

// --- 漢字問題（穴埋め・意味当て）データ ---
const kanjiFillList = [
  // 行動
  { word: "一石二鳥", missingIndex: 2, meaning: "一つの行動で二つの利益を得ること", category: "行動", level: "easy", reading: "いっせきにちょう" },
  { word: "一網打尽", missingIndex: 2, meaning: "悪者を一度にすべて捕まえること", category: "行動", level: "normal" },
  { word: "悪戦苦闘", missingIndex: 2, meaning: "困難の中で死に物狂いで頑張ること", category: "行動", level: "easy", reading: "あくせんくとう" },
  { word: "暗中模索", missingIndex: 2, meaning: "手がかりがないまま、あれこれ探してみること", category: "行動", level: "normal" },
  { word: "試行錯誤", missingIndex: 2, meaning: "何度も失敗しながら、良い方法を見つけ出すこと", category: "行動", level: "normal" },
  { word: "右往左往", missingIndex: 2, meaning: "慌てふためいて、あっちへ行ったりこっちへ来たりすること", category: "行動", level: "easy", reading: "うおうさおう" },
  { word: "東奔西走", missingIndex: 2, meaning: "あちこち忙しく駆け回ること", category: "行動", level: "normal" },
  { word: "臨機応変", missingIndex: 2, meaning: "その時の状況に合わせて、適切な行動をとること", category: "行動", level: "normal" },
  { word: "粉骨砕身", missingIndex: 2, meaning: "骨が粉になるほど、力が尽きるまで努力すること", category: "行動", level: "normal" },
  { word: "単刀直入", missingIndex: 2, meaning: "前置きなどを省いて、いきなり本題に入ること", category: "行動", level: "easy", reading: "たんとうちょくにゅう" },
  { word: "猪突猛進", missingIndex: 2, meaning: "目標に向かって、周りを気にせずまっすぐに突き進むこと", category: "行動", level: "normal" },
  { word: "大胆不敵", missingIndex: 2, meaning: "度胸があって、物事に全く恐れないこと", category: "行動", level: "normal" },
  { word: "傍若無人", missingIndex: 2, meaning: "周りの人のことを気にせず、勝手気ままに振る舞うこと", category: "行動", level: "normal" },
  { word: "本末転倒", missingIndex: 2, meaning: "大切なことと、そうでないことが逆になってしまうこと", category: "行動", level: "easy", reading: "ほんまつてんとう" },
  { word: "画竜点睛", missingIndex: 2, meaning: "物事を完成させるための、最後の重要な仕上げ", category: "行動", level: "normal" },
  { word: "馬耳東風", missingIndex: 2, meaning: "人の意見や注意を全く聞かずに聞き流すこと", category: "行動", level: "normal" },
  { word: "半信半疑", missingIndex: 2, meaning: "半分は信じているが、半分は疑っている状態", category: "行動", level: "easy", reading: "はんしんはんぎ" },
  { word: "有象無象", missingIndex: 2, meaning: "たくさんいる、取るに足らない平凡な人々", category: "行動", level: "normal" },
  // スピード
  { word: "電光石火", missingIndex: 1, meaning: "動作などが非常にすばやいこと", category: "スピード", level: "normal" },
  { word: "疾風迅雷", missingIndex: 2, meaning: "風や雷のように素早く激しいこと", category: "スピード", level: "normal" },
  { word: "神出鬼没", missingIndex: 1, meaning: "どこからともなく現れて素早く消えること", category: "スピード", level: "normal" },
  { word: "光陰矢如", missingIndex: 2, meaning: "月日がたつのは矢のように早いということ", category: "スピード", level: "normal" },
  { word: "一朝一夕", missingIndex: 2, meaning: "ごく短い期間のこと。すぐにはできないことの例え", category: "スピード", level: "normal" },
  { word: "三日坊主", missingIndex: 2, meaning: "飽きっぽくて、物事が長続きしないこと", category: "スピード", level: "easy", reading: "みっかぼうず" },
  { word: "瞬息万変", missingIndex: 2, meaning: "一瞬のうちに様々に変化すること", category: "スピード", level: "normal" },
  // 人・人間関係
  { word: "十人十色", missingIndex: 2, meaning: "考え方や好みが人それぞれ違うこと", category: "人", level: "easy", reading: "じゅうにんといろ" },
  { word: "異口同音", missingIndex: 2, meaning: "多くの人がみんな同じことを言うこと", category: "人", level: "normal" },
  { word: "以心伝心", missingIndex: 2, meaning: "言葉にしなくても心が通じ合うこと", category: "人", level: "easy", reading: "いしんでんしん" },
  { word: "一期一会", missingIndex: 2, meaning: "一生に一度きりの出会い", category: "人", level: "easy", reading: "いちごいちえ" },
  { word: "意気投合", missingIndex: 2, meaning: "お互いの気持ちがぴったり合うこと", category: "人", level: "easy", reading: "いきとうごう" },
  { word: "切磋琢磨", missingIndex: 2, meaning: "仲間と励ましきそい合って努力すること", category: "人", level: "normal" },
  { word: "喜怒哀楽", missingIndex: 2, meaning: "喜び、怒り、悲しみ、楽しみなどの人間の感情", category: "人", level: "easy", reading: "きどあいらく" },
  { word: "大器晩成", missingIndex: 2, meaning: "偉大な人は、後になってから立派になるということ", category: "人", level: "normal" },
  { word: "呉越同舟", missingIndex: 2, meaning: "仲が悪い者同士が同じ場所にいること。または協力すること", category: "人", level: "normal" },
  { word: "共存共栄", missingIndex: 2, meaning: "お互いに助け合って、共に栄えること", category: "人", level: "normal" },
  { word: "適材適所", missingIndex: 2, meaning: "その人の能力に合った地位や仕事を任せること", category: "人", level: "easy", reading: "てきざいてきしょ" },
  { word: "弱肉強食", missingIndex: 2, meaning: "強い者が弱い者を犠牲にして栄えること", category: "人", level: "easy", reading: "じゃくにくきょうしょく" },
  { word: "和洋折衷", missingIndex: 2, meaning: "日本風と西洋風の良いところを取り合わせること", category: "人", level: "normal" },
  { word: "八方美人", missingIndex: 2, meaning: "誰に対しても愛想よく振る舞う人", category: "人", level: "easy", reading: "はっぽうびじん" },
  { word: "一蓮托生", missingIndex: 2, meaning: "結果がどうなろうと、行動や運命を共にすること", category: "人", level: "normal" },
  { word: "老若男女", missingIndex: 2, meaning: "年齢や性別に関わらず、全ての人", category: "人", level: "easy", reading: "ろうにゃくなんにょ" },
  { word: "善男善女", missingIndex: 2, meaning: "仏教を信仰する、善良な男女", category: "人", level: "normal" },
  // 状態・状況
  { word: "温故知新", missingIndex: 2, meaning: "昔の事を調べて新しい知識を得ること", category: "状態", level: "normal" },
  { word: "日進月歩", missingIndex: 2, meaning: "途切れることなく進歩し続けること", category: "状態", level: "normal" },
  { word: "完全無欠", missingIndex: 2, meaning: "足りないところが全くないこと", category: "状態", level: "easy", reading: "かんぜんむけつ" },
  { word: "千差万別", missingIndex: 2, meaning: "さまざまに違っていること", category: "状態", level: "normal" },
  { word: "絶体絶命", missingIndex: 2, meaning: "どうにも逃げられない危険な状態", category: "状態", level: "easy", reading: "ぜったいぜつめい" },
  { word: "一触即発", missingIndex: 2, meaning: "少しでも触れたら爆発しそうな、非常に危険な状態", category: "状態", level: "normal" },
  { word: "危機一髪", missingIndex: 2, meaning: "髪の毛一本ほどの違いで危険な目に遭いそうな状態", category: "状態", level: "easy", reading: "ききいっぱつ" },
  { word: "四面楚歌", missingIndex: 2, meaning: "周りすべてが敵で、助けてくれる人が誰もいないこと", category: "状態", level: "normal" },
  { word: "前代未聞", missingIndex: 2, meaning: "これまで一度も聞いたことがないような珍しいこと", category: "状態", level: "normal" },
  { word: "空前絶後", missingIndex: 2, meaning: "過去にもなく、未来にもないだろうと思われる珍しいこと", category: "状態", level: "normal" },
  { word: "一刀両断", missingIndex: 2, meaning: "刀で真っ二つに切るように、思い切って物事を決断・処理すること", category: "状態", level: "normal" },
  { word: "縦横無尽", missingIndex: 2, meaning: "自由自在に、思う存分に物事を行う様子", category: "状態", level: "normal" },
  { word: "千載一遇", missingIndex: 2, meaning: "千年に一度しか出会えないような、めったにない良い機会", category: "状態", level: "normal" },
  { word: "万能薬的", missingIndex: 2, meaning: "どんなことにも効果があるようす", category: "状態", level: "normal" },
  { word: "一気呵成", missingIndex: 2, meaning: "一息に文章を書き上げたり、物事を一気にやり遂げること", category: "状態", level: "normal" },
  { word: "百発百中", missingIndex: 2, meaning: "撃った矢や弾がすべて当たること。予想がすべて当たること", category: "状態", level: "easy", reading: "ひゃっぱつひゃくちゅう" },
  { word: "一挙両得", missingIndex: 2, meaning: "一つの行動で二つの利益を得ること（一石二鳥と同じ）", category: "状態", level: "normal" },
  { word: "一進一退", missingIndex: 2, meaning: "進んだり退いたりすること。良くなったり悪くなったりすること", category: "状態", level: "easy", reading: "いっしんいったい" },
  // 自然・風景
  { word: "花鳥風月", missingIndex: 2, meaning: "自然の美しい景色のこと", category: "自然", level: "normal" },
  { word: "春夏秋冬", missingIndex: 2, meaning: "一年中のすべてのきせつ", category: "自然", level: "easy", reading: "しゅんかしゅうとう" },
  { word: "山紫水明", missingIndex: 2, meaning: "山や川の景色が美しく清らかなこと", category: "自然", level: "normal" },
  { word: "晴耕雨読", missingIndex: 2, meaning: "晴れた日は畑を耕し、雨の日は本を読むこと", category: "自然", level: "normal" },
  { word: "風林火山", missingIndex: 2, meaning: "戦いの時の行動の指針。風や林、火、山のような動き", category: "自然", level: "normal" },
  { word: "満天星斗", missingIndex: 2, meaning: "空いっぱいに輝く星", category: "自然", level: "normal" },
  { word: "風光明媚", missingIndex: 2, meaning: "自然の景色が清らかで美しいこと", category: "自然", level: "normal" },
  { word: "天衣無縫", missingIndex: 2, meaning: "わざとらしさがなく、自然で美しいこと。天人の服は縫い目がないことから", category: "自然", level: "normal" },
  { word: "森羅万象", missingIndex: 2, meaning: "世の中に存在する、あらゆる事物のこと", category: "自然", level: "normal" },
  { word: "千山万水", missingIndex: 2, meaning: "多くの山や川。山や川がどこまでも続いている様子", category: "自然", level: "normal" },
  // 自己・性格
  { word: "自画自賛", missingIndex: 2, meaning: "自分で自分のことをほめること", category: "自己", level: "easy", reading: "じがじさん" },
  { word: "孤軍奮闘", missingIndex: 2, meaning: "助けがない中で一人で頑張ること", category: "自己", level: "normal" },
  { word: "有言実行", missingIndex: 2, meaning: "言葉に出したことは必ずやり遂げること", category: "自己", level: "easy", reading: "ゆうげんじっこう" },
  { word: "独立独歩", missingIndex: 2, meaning: "他人に頼らず、自分の力で信じる道を進むこと", category: "自己", level: "normal" },
  { word: "我田引水", missingIndex: 2, meaning: "自分の都合の良いようにだけ考えたり、行動したりすること", category: "自己", level: "normal" },
  { word: "自暴自棄", missingIndex: 2, meaning: "やけになって、自分自身を投げやりにしてしまうこと", category: "自己", level: "easy", reading: "じぼうじき" },
  { word: "自業自得", missingIndex: 2, meaning: "自分の悪い行いの報いを、自分自身が受けること", category: "自己", level: "easy", reading: "じごうじとく" },
  { word: "悠々自適", missingIndex: 2, meaning: "世間のことに縛られず、自分の好きなようにのんびりと暮らすこと", category: "自己", level: "normal" },
  { word: "唯我独尊", missingIndex: 2, meaning: "世の中で自分だけが最も優れているとうぬぼれること", category: "自己", level: "normal" },
  { word: "初志貫徹", missingIndex: 2, meaning: "最初に決めた志を、最後まで持ち続けること", category: "自己", level: "normal" },
  { word: "誠心誠意", missingIndex: 2, meaning: "嘘やごまかしがなく、真心を込めて物事を行うこと", category: "自己", level: "easy", reading: "せいしんせいい" },
  // 思考・学問
  { word: "温厚篤実", missingIndex: 2, meaning: "穏やかで情に厚く、誠実な人柄のこと", category: "思考", level: "normal" },
  { word: "博学多才", missingIndex: 2, meaning: "知識が豊かで、多くの才能に恵まれていること", category: "思考", level: "normal" },
  { word: "品行方正", missingIndex: 2, meaning: "行いや心がけが正しく、優れていること", category: "思考", level: "normal" },
  { word: "一知半解", missingIndex: 2, meaning: "少し知っているだけで、十分に理解していないこと", category: "思考", level: "normal" },
  { word: "無我夢中", missingIndex: 2, meaning: "心を奪われ、我を忘れて熱中すること", category: "思考", level: "easy", reading: "むがむちゅう" },
  { word: "意味深長", missingIndex: 2, meaning: "言葉の裏に深い意味が隠されていること", category: "思考", level: "normal" },
  { word: "多事多難", missingIndex: 2, meaning: "事件や困難がとても多いこと", category: "思考", level: "normal" },
  { word: "奇想天外", missingIndex: 2, meaning: "普通の人は思いつかないような、変わった考え", category: "思考", level: "easy", reading: "きそうてんがい" },
  { word: "千思万考", missingIndex: 2, meaning: "いろいろと何度も深く考えること", category: "思考", level: "normal" },
  { word: "一意専心", missingIndex: 2, meaning: "他のことには見向きもせず、一つのことに心を注ぐこと", category: "思考", level: "normal" },
  // その他
  { word: "言語道断", missingIndex: 2, meaning: "言葉で言い表せないほど、ひどいこと。もってのほか", category: "その他", level: "normal" },
  { word: "起死回生", missingIndex: 2, meaning: "絶望的な状況から、息を吹き返すようによい状態に立て直すこと", category: "その他", level: "normal" },
  { word: "因果応報", missingIndex: 2, meaning: "良い行いには良い報いが、悪い行いには悪い報いがあるということ", category: "その他", level: "normal" },
  { word: "以毒制毒", missingIndex: 2, meaning: "毒を使って毒を消すこと。悪を満たすために悪を利用すること", category: "その他", level: "normal" },
  { word: "一喜一憂", missingIndex: 2, meaning: "状況が変わるたびに、喜んだり心配したりすること", category: "その他", level: "easy", reading: "いっきいちゆう" },
  { word: "冠婚葬祭", missingIndex: 2, meaning: "元服、結婚式、お葬式、お祭りの4つの重要な儀式のこと", category: "その他", level: "easy", reading: "かんこんそうさい" },
  { word: "公明正大", missingIndex: 2, meaning: "公平で隠し事がなく、正しいこと", category: "その他", level: "normal" },
  { word: "古今東西", missingIndex: 2, meaning: "昔から今まで、あらゆる場所のこと。いつでもどこでも", category: "その他", level: "easy", reading: "ここんとうざい" },
  { word: "五里霧中", missingIndex: 2, meaning: "見通しが立たず、どうしていいか全くわからない状態", category: "その他", level: "normal" },
  { word: "三寒四温", missingIndex: 2, meaning: "冬に三日ほど寒い日が続くと、四日ほど暖かい日が続くこと", category: "その他", level: "normal" },
  { word: "自問自答", missingIndex: 2, meaning: "自分で自分に問いかけ、自分で答えること", category: "その他", level: "easy", reading: "じもんじとう" },
  { word: "大義名分", missingIndex: 2, meaning: "行動を起こすための、立派な理由や理屈", category: "その他", level: "normal" },
  { word: "朝令暮改", missingIndex: 2, meaning: "朝に出した命令が夕方には変わるように、方針がすぐに変わること", category: "その他", level: "normal" },
  { word: "無病息災", missingIndex: 2, meaning: "病気をせず、元気で暮らすこと", category: "その他", level: "normal" },
  { word: "有名無実", missingIndex: 2, meaning: "名前だけで、実際のなかみが伴っていないこと", category: "その他", level: "normal" },
  { word: "用意周到", missingIndex: 2, meaning: "準備が隅々まで行き届いており、手抜かりがないこと", category: "その他", level: "normal" },
  // 難読・難問枠（レベル：hard）
  { word: "魍魎魑魅", missingIndex: 2, meaning: "山や川などのさまざまな妖怪や化け物のこと", category: "その他", level: "hard" },
  { word: "粒々辛苦", missingIndex: 2, meaning: "細かい努力を一つ一つ積み重ねて、大変な苦労をすること", category: "行動", level: "hard" },
  { word: "曖昧模糊", missingIndex: 2, meaning: "物事の内容や意味がはっきりせず、ぼんやりしている様子", category: "状態", level: "hard" },
  { word: "驚天動地", missingIndex: 2, meaning: "世間をたいへん驚かせるような、きわめて大きな出来事", category: "状態", level: "hard" },
  { word: "臥薪嘗胆", missingIndex: 2, meaning: "目的を果たすために、長い間つらく苦しい思いを耐え忍ぶこと", category: "自己", level: "hard" },
  { word: "魑魅魍魎", missingIndex: 2, meaning: "山の怪物と川の怪物、さまざまな化け物のこと", category: "その他", level: "hard" }, // 魍魎魑魅の別表記だが区別して収録
  { word: "百鬼夜行", missingIndex: 2, meaning: "多くの妖怪が夜歩き回ること、悪人が勝手に振る舞うこと", category: "その他", level: "hard" },
  { word: "跳梁跋扈", missingIndex: 2, meaning: "悪人などが好き勝手に暴れ回ること", category: "行動", level: "hard" },
  { word: "阿鼻叫喚", missingIndex: 2, meaning: "ひどい苦しみのため、泣き叫んだりわめいたりして救いを求める様子", category: "状態", level: "hard" },
  { word: "抜山蓋世", missingIndex: 2, meaning: "山を抜き取るほどの力と、世を覆いつくすほどの気力があること", category: "能力", level: "hard" },
  { word: "竜胆瀉肝", missingIndex: 2, meaning: "特定の漢方薬の名称（知識として難しい熟語）", category: "その他", level: "hard" },
  { word: "当意即妙", missingIndex: 2, meaning: "その場に合った機転をきかせて、素早く対応すること", category: "行動", level: "hard" },
  { word: "一竿風月", missingIndex: 2, meaning: "世間のわずらわしさから離れ、自然の中で釣りなどを楽しむこと", category: "自然", level: "hard" },
  { word: "偕老同穴", missingIndex: 2, meaning: "夫婦が共に年をとり、死んだ後も同じ墓に入ること", category: "人", level: "hard" },
  { word: "汗牛充棟", missingIndex: 2, meaning: "蔵書が非常に多いことの例え", category: "状態", level: "hard" },
  { word: "捲土重来", missingIndex: 2, meaning: "一度敗れた者が、再び勢いを盛り返して攻めてくること", category: "状態", level: "hard" },
  { word: "紫電清霜", missingIndex: 2, meaning: "姿や顔立ちが清らかで立派なこと", category: "状態", level: "hard" },
  { word: "破邪顕正", missingIndex: 2, meaning: "間違った考えを打ち破り、正しい考えを示すこと", category: "思考", level: "hard" },
  { word: "泰然自若", missingIndex: 2, meaning: "落ち着き払っていて、物事に少しも動じない様子", category: "自己", level: "hard" }
];

// --- 漢字問題・出題履歴管理 ---
var kanjiQuestionHistory = [];
var KANJI_HISTORY_MAX = 5;

function getRandomKanjiQuestion() {
  var targetLevel = kanjiDifficulty; // 'easy', 'normal', 'hard'

  var available = kanjiFillList.filter(function (q) {
    return q.level === targetLevel && kanjiQuestionHistory.indexOf(q.word) === -1;
  });

  // 対象がなくなった場合のセーフティ
  if (available.length === 0) {
    kanjiQuestionHistory = [];
    // 履歴をリセットして同じ難易度から再抽出
    available = kanjiFillList.filter(function (q) {
      return q.level === targetLevel;
    });

    // それでも無い場合（万が一）は全データを対象にする
    if (available.length === 0) {
      available = kanjiFillList;
    }
  }

  var qData = available[getRandomInt(0, available.length - 1)];

  kanjiQuestionHistory.push(qData.word);
  if (kanjiQuestionHistory.length > KANJI_HISTORY_MAX) {
    kanjiQuestionHistory.shift();
  }

  return qData;
}

// --- 単語プール ---
var WORD_POOL = [
  'りんご', 'みかん', 'もも', 'ぶどう', 'いちご',
  'バナナ', 'すいか', 'メロン', 'なし', 'かき',
  'いぬ', 'ねこ', 'うさぎ', 'さる', 'くま',
  'とり', 'うま', 'たぬき', 'きつね', 'ぞう',
  'はな', 'そら', 'つき', 'やま', 'かわ',
  'うみ', 'ほし', 'あめ', 'ゆき', 'かぜ'
];

// --- 難易度ボタン定義 ---
var CALC_DIFFICULTIES = [
  { key: 'easy', emoji: '🌸', name: 'やさしい', desc: '1けた ＋ 1けた' },
  { key: 'normal', emoji: '🌻', name: 'ふつう', desc: '2けた ＋ 1けた' },
  { key: 'hard', emoji: '🔥', name: 'むずかしい', desc: '2けた ＋ 2けた' }
];

var MEMORY_DIFFICULTIES = [
  { key: 'easy', emoji: '🌸', name: '超かんたん', desc: '4たく 1つ えらぶ' },
  { key: 'normal', emoji: '🌻', name: 'かんたん', desc: '4たく 2つ えらぶ' },
  { key: 'hard', emoji: '🔥', name: 'ふつう', desc: '6たく 3つ えらぶ' }
];

// --- 状態管理 ---
var currentMode = 'calc';
var currentDifficulty = 'easy';
var currentQuestion = 0;
var correctCount = 0;
var isAnswered = false;
var startTime = null;
var timerInterval = null;
var elapsedSeconds = 0;

var calcNum1 = 0;
var calcNum2 = 0;
var calcCorrectAnswer = 0;

// 記憶チャレンジ用
var memCorrectItems = [];
var memSelectedItems = [];
var memCountdownInterval = null;
var memCountdownValue = 3;

// --- HTML要素の取得 ---
var screenTop = document.getElementById('screen-top');
var screenStart = document.getElementById('screen-start');
var screenQuiz = document.getElementById('screen-quiz');
var screenMemory = document.getElementById('screen-memory');
var screenResult = document.getElementById('screen-result');

//効果音・設定
var soundCorrect = document.getElementById('sound-correct');
var soundWrong = document.getElementById('sound-wrong');
var soundResult = document.getElementById('sound-result');
var soundToggleBtn = document.getElementById('sound-toggle');
var soundEnabled = true;

if (soundCorrect) soundCorrect.volume = 0.3;
if (soundWrong) soundWrong.volume = 0.3;
if (soundResult) soundResult.volume = 0.3;

if (soundToggleBtn) {
  soundToggleBtn.addEventListener('click', function () {
    soundEnabled = !soundEnabled;
    soundToggleBtn.textContent = soundEnabled ? '🔈 音ON' : '🔇 音OFF';
  });
}

// トップ画面
var modeButtons = document.querySelectorAll('.btn-mode');

// 開始画面
var startTitle = document.getElementById('start-title');
var startSubtitle = document.getElementById('start-subtitle');
var difficultyBtnsContainer = document.getElementById('difficulty-buttons');
var startButton = document.getElementById('start-button');
var backToTopButton = document.getElementById('back-to-top');

// 計算クイズ画面
var calcProgressText = document.getElementById('calc-progress-text');
var calcTimerDisplay = document.getElementById('calc-timer-display');
var calcAbortButton = document.getElementById('calc-abort-button');
var calcProgressSteps = document.getElementById('calc-progress-steps');
var calcCorrectCount = document.getElementById('calc-correct-count');
var num1Element = document.getElementById('num1');
var num2Element = document.getElementById('num2');
var answerBtnsContainer = document.getElementById('answer-buttons');
var calcFeedback = document.getElementById('calc-feedback');
var calcFeedbackIcon = document.getElementById('calc-feedback-icon');
var calcFeedbackText = document.getElementById('calc-feedback-text');
var calcNextArea = document.getElementById('calc-next-area');
var calcNextButton = document.getElementById('calc-next-button');
var answerArea = document.getElementById('answer-area');

// 記憶チャレンジ画面
var memProgressText = document.getElementById('mem-progress-text');
var memTimerDisplay = document.getElementById('mem-timer-display');
var memAbortButton = document.getElementById('mem-abort-button');
var memProgressSteps = document.getElementById('mem-progress-steps');
var memCorrectCountEl = document.getElementById('mem-correct-count');
var memDisplayArea = document.getElementById('mem-display-area');
var memDisplayItems = document.getElementById('mem-display-items');
var memCountdownEl = document.getElementById('mem-countdown');
var memChoiceArea = document.getElementById('mem-choice-area');
var memChoiceInstruction = document.getElementById('mem-choice-instruction');
var memChoiceButtons = document.getElementById('mem-choice-buttons');
var memSubmitArea = document.getElementById('mem-submit-area');
var memSubmitButton = document.getElementById('mem-submit-button');
var memFeedback = document.getElementById('mem-feedback');
var memFeedbackIcon = document.getElementById('mem-feedback-icon');
var memFeedbackText = document.getElementById('mem-feedback-text');
var memNextArea = document.getElementById('mem-next-area');
var memNextButton = document.getElementById('mem-next-button');

// 間違い探し画面
var screenOddOne = document.getElementById('screen-oddone');
var oddProgressText = document.getElementById('odd-progress-text');
var oddTimerDisplay = document.getElementById('odd-timer-display');
var oddAbortButton = document.getElementById('odd-abort-button');
var oddProgressSteps = document.getElementById('odd-progress-steps');
var oddCorrectCountEl = document.getElementById('odd-correct-count');
var oddQuestionText = document.getElementById('odd-question-text');
var oddChoiceButtons = document.getElementById('odd-choice-buttons');
var oddFeedback = document.getElementById('odd-feedback');
var oddFeedbackIcon = document.getElementById('odd-feedback-icon');
var oddFeedbackText = document.getElementById('odd-feedback-text');
var oddNextArea = document.getElementById('odd-next-area');
var oddNextButton = document.getElementById('odd-next-button');

// ストループ画面
var screenStroop = document.getElementById('screen-stroop');
var stroopProgressText = document.getElementById('stroop-progress-text');
var stroopTimerDisplay = document.getElementById('stroop-timer-display');
var stroopAbortButton = document.getElementById('stroop-abort-button');
var stroopProgressSteps = document.getElementById('stroop-progress-steps');
var stroopCorrectCountEl = document.getElementById('stroop-correct-count');
var stroopQuestionText = document.getElementById('stroop-question-text');
var stroopWordDisplay = document.getElementById('stroop-word-display');
var stroopChoiceButtons = document.getElementById('stroop-choice-buttons');
var stroopFeedback = document.getElementById('stroop-feedback');
var stroopFeedbackIcon = document.getElementById('stroop-feedback-icon');
var stroopFeedbackText = document.getElementById('stroop-feedback-text');
var stroopNextArea = document.getElementById('stroop-next-area');
var stroopNextButton = document.getElementById('stroop-next-button');

// 結果画面
var resultModeLabel = document.getElementById('result-mode-label');
var resultCorrect = document.getElementById('result-correct');

var resultMsgIcon = document.getElementById('result-message-icon');
var resultMsgText = document.getElementById('result-message-text');
var retryButton = document.getElementById('retry-button');

// 漢字メニュー
var screenKanjiMenu = document.getElementById('screen-kanji-menu');
var kanjiMenuBackButton = document.getElementById('kanji-menu-back-button');

// 漢字問題 - 穴埋め画面
var screenKanjiFill = document.getElementById('screen-kanji-fill');
var kanjiFillProgressText = document.getElementById('kanji-fill-progress-text');
var kanjiFillTimerDisplay = document.getElementById('kanji-fill-timer-display');
var kanjiFillAbortButton = document.getElementById('kanji-fill-abort-button');
var kanjiFillProgressSteps = document.getElementById('kanji-fill-progress-steps');
var kanjiFillCorrectCountEl = document.getElementById('kanji-fill-correct-count');
var kanjiFillQuestionText = document.getElementById('kanji-fill-question-text');
var kanjiFillChoiceButtons = document.getElementById('kanji-fill-choice-buttons');
var kanjiFillFeedback = document.getElementById('kanji-fill-feedback');
var kanjiFillFeedbackIcon = document.getElementById('kanji-fill-feedback-icon');
var kanjiFillFeedbackText = document.getElementById('kanji-fill-feedback-text');
var kanjiFillNextArea = document.getElementById('kanji-fill-next-area');
var kanjiFillNextButton = document.getElementById('kanji-fill-next-button');

// 漢字問題 - ヒント
var kanjiHintArea = document.getElementById('kanji-hint-area');
var kanjiHintButton = document.getElementById('kanji-hint-button');
var kanjiHintText = document.getElementById('kanji-hint-text');

var btnKanjiFill = document.getElementById('btn-kanji-fill');
var btnKanjiMeaning = document.getElementById('btn-kanji-meaning');
var btnKanjiMeaningAdvanced = document.getElementById('btn-kanji-meaning-advanced');

// 漢字問題 - 難易度・状態管理
var kanjiDifficulty = 'normal';
var btnKanjiDifficultyEasy = document.getElementById('kanji-difficulty-easy');
var btnKanjiDifficultyNormal = document.getElementById('kanji-difficulty-normal');
var btnKanjiDifficultyHard = document.getElementById('kanji-difficulty-hard');

// 漢字問題 - 共通画面・UI要素取得
var screenKanjiMeaning = document.getElementById('screen-kanji-meaning');
var kanjiMeaningProgressText = document.getElementById('kanji-meaning-progress-text');
var kanjiMeaningTimerDisplay = document.getElementById('kanji-meaning-timer-display');
var kanjiMeaningAbortButton = document.getElementById('kanji-meaning-abort-button');
var kanjiMeaningProgressSteps = document.getElementById('kanji-meaning-progress-steps');
var kanjiMeaningCorrectCountEl = document.getElementById('kanji-meaning-correct-count');
var kanjiMeaningQuestionText = document.getElementById('kanji-meaning-question-text');
var kanjiMeaningChoiceButtons = document.getElementById('kanji-meaning-choice-buttons');
var kanjiMeaningFeedback = document.getElementById('kanji-meaning-feedback');
var kanjiMeaningFeedbackIcon = document.getElementById('kanji-meaning-feedback-icon');
var kanjiMeaningFeedbackText = document.getElementById('kanji-meaning-feedback-text');
var kanjiMeaningNextArea = document.getElementById('kanji-meaning-next-area');
var kanjiMeaningNextButton = document.getElementById('kanji-meaning-next-button');

// 漢字問題 - 意味→熟語（強化版）画面
var screenKanjiMeaningAdvanced = document.getElementById('screen-kanji-meaning-advanced');
var kanjiMeaningAdvancedProgressText = document.getElementById('kanji-meaning-advanced-progress-text');
var kanjiMeaningAdvancedTimerDisplay = document.getElementById('kanji-meaning-advanced-timer-display');
var kanjiMeaningAdvancedAbortButton = document.getElementById('kanji-meaning-advanced-abort-button');
var kanjiMeaningAdvancedProgressSteps = document.getElementById('kanji-meaning-advanced-progress-steps');
var kanjiMeaningAdvancedCorrectCountEl = document.getElementById('kanji-meaning-advanced-correct-count');
var kanjiMeaningAdvancedQuestionText = document.getElementById('kanji-meaning-advanced-question-text');
var kanjiMeaningAdvancedChoiceButtons = document.getElementById('kanji-meaning-advanced-choice-buttons');
var kanjiMeaningAdvancedFeedback = document.getElementById('kanji-meaning-advanced-feedback');
var kanjiMeaningAdvancedFeedbackIcon = document.getElementById('kanji-meaning-advanced-feedback-icon');
var kanjiMeaningAdvancedFeedbackText = document.getElementById('kanji-meaning-advanced-feedback-text');
var kanjiMeaningAdvancedNextArea = document.getElementById('kanji-meaning-advanced-next-area');
var kanjiMeaningAdvancedNextButton = document.getElementById('kanji-meaning-advanced-next-button');

// モーダル
var modalOverlay = document.getElementById('modal-overlay');
var modalCancel = document.getElementById('modal-cancel');
var modalConfirm = document.getElementById('modal-confirm');

// ===========================================
// 難易度選択イベント設定
// ===========================================

function setKanjiDifficultyUI(level) {
  kanjiDifficulty = level;
  if (btnKanjiDifficultyEasy) btnKanjiDifficultyEasy.classList.toggle('selected', level === 'easy');
  if (btnKanjiDifficultyNormal) btnKanjiDifficultyNormal.classList.toggle('selected', level === 'normal');
  if (btnKanjiDifficultyHard) btnKanjiDifficultyHard.classList.toggle('selected', level === 'hard');
}

if (btnKanjiDifficultyEasy) {
  btnKanjiDifficultyEasy.addEventListener('click', function () { setKanjiDifficultyUI('easy'); });
  btnKanjiDifficultyNormal.addEventListener('click', function () { setKanjiDifficultyUI('normal'); });
  btnKanjiDifficultyHard.addEventListener('click', function () { setKanjiDifficultyUI('hard'); });
}

// ===========================================
// 正誤フィードバック表示
// ===========================================

/**
 * 各モードの正解・不正解時に共通で呼び出すアクション
 */
function handleCorrectAction(feedbackEl, iconEl, textEl) {
  feedbackEl.classList.remove('hidden', 'wrong');
  feedbackEl.classList.add('correct');
  iconEl.textContent = '⭕';
  textEl.textContent = '正解！';

  if (soundEnabled && soundCorrect) {
    soundCorrect.currentTime = 0;
    soundCorrect.play().catch(function (e) { });
  }
}

function handleIncorrectAction(feedbackEl, iconEl, textEl, customMsg) {
  feedbackEl.classList.remove('hidden', 'correct');
  feedbackEl.classList.add('wrong');
  iconEl.textContent = '✖';
  textEl.textContent = customMsg || '不正解';

  if (soundEnabled && soundWrong) {
    soundWrong.currentTime = 0;
    soundWrong.play().catch(function (e) { });
  }
}


// ===========================================
// ユーティリティ
// ===========================================

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatTime(seconds) {
  var min = Math.floor(seconds / 60);
  var sec = seconds % 60;
  return min + ':' + (sec < 10 ? '0' : '') + sec;
}

// ===========================================
// 画面切り替え
// ===========================================

function showScreen(screenId) {
  screenTop.classList.add('hidden');
  screenStart.classList.add('hidden');
  screenQuiz.classList.add('hidden');
  screenQuiz.classList.add('hidden');
  screenMemory.classList.add('hidden');
  screenOddOne.classList.add('hidden');
  screenStroop.classList.add('hidden');
  screenKanjiMenu.classList.add('hidden');
  screenKanjiFill.classList.add('hidden');
  screenKanjiMeaning.classList.add('hidden');
  screenKanjiMeaningAdvanced.classList.add('hidden');
  screenResult.classList.add('hidden');
  document.getElementById(screenId).classList.remove('hidden');
  window.scrollTo(0, 0);
}

// ===========================================
// 進捗ステップ
// ===========================================

function initProgressSteps(container) {
  container.innerHTML = '';
  for (var i = 0; i < TOTAL_QUESTIONS; i++) {
    var step = document.createElement('div');
    step.className = 'progress-step';
    container.appendChild(step);
  }
}

function updateProgressSteps(container, completedCount) {
  var steps = container.querySelectorAll('.progress-step');
  for (var i = 0; i < steps.length; i++) {
    steps[i].classList.remove('completed', 'current');
    if (i < completedCount) {
      steps[i].classList.add('completed');
    } else if (i === completedCount) {
      steps[i].classList.add('current');
    }
  }
}

// ===========================================
// タイマー
// ===========================================

var activeTimerEl = null;

function startTimer(timerElement) {
  activeTimerEl = timerElement;
  startTime = Date.now();
  elapsedSeconds = 0;
  activeTimerEl.textContent = '⏱ 0:00';
  timerInterval = setInterval(function () {
    elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
    activeTimerEl.textContent = '⏱ ' + formatTime(elapsedSeconds);
  }, 1000);
}

function stopTimer() {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  if (startTime) { elapsedSeconds = Math.floor((Date.now() - startTime) / 1000); }
}

// ===========================================
// 紙ふぶき
// ===========================================

function showConfetti(count) {
  var n = count || 20;
  var colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff9ff3', '#ffa502', '#badc58'];
  for (var i = 0; i < n; i++) {
    var c = document.createElement('div');
    c.className = 'confetti';
    c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.top = '-20px';
    c.style.animationDelay = Math.random() * 0.8 + 's';
    c.style.animationDuration = (1.5 + Math.random()) + 's';
    if (count > 20) {
      c.style.width = (8 + Math.random() * 10) + 'px';
      c.style.height = c.style.width;
    }
    document.body.appendChild(c);
    setTimeout(function (el) { if (el.parentNode) el.parentNode.removeChild(el); }, 3500, c);
  }
}

// ===========================================
// ① トップ画面（計算ドリルのみ）
// ===========================================

modeButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    currentMode = btn.getAttribute('data-mode');
    if (currentMode === 'kanji_menu') {
      showScreen('screen-kanji-menu');
    } else {
      setupStartScreen();
      showScreen('screen-start');
    }
  });
});

kanjiMenuBackButton.addEventListener('click', function () {
  showScreen('screen-top');
});

if (btnKanjiFill) {
  btnKanjiFill.addEventListener('click', function () {
    startKanjiFillQuiz();
  });
}

if (btnKanjiMeaning) {
  btnKanjiMeaning.addEventListener('click', function () {
    startKanjiMeaningQuiz();
  });
}

// id=btn-kanji-advanced（変更前ボタン流用）はindex.htmlで後ほど対応
var btnKanjiAdvancedTemp = document.getElementById('btn-kanji-advanced');
if (btnKanjiAdvancedTemp) {
  btnKanjiAdvancedTemp.addEventListener('click', function () {
    startKanjiMeaningAdvancedQuiz();
  });
}

// ===========================================
// ② 開始画面（難易度選択）
// ===========================================

function setupStartScreen() {
  if (currentMode === 'calc') {
    startTitle.textContent = '🔢 計算ドリル';
    startSubtitle.textContent = 'たしざんの もんだい';
    buildDifficultyButtons(CALC_DIFFICULTIES);
  } else if (currentMode === 'memory') {
    startTitle.textContent = '🧠 記憶チャレンジ';
    startSubtitle.textContent = 'すうじを おぼえる もんだい';
    buildDifficultyButtons(MEMORY_DIFFICULTIES);
    buildDifficultyButtons(MEMORY_DIFFICULTIES);
  } else if (currentMode === 'odd_one') {
    // 間違い探し（難易度選択は形だけ、実質1種類）
    startTitle.textContent = '🤔 間違い探し';
    startSubtitle.textContent = 'なかまはずれを さがす もんだい';
    difficultyBtnsContainer.innerHTML = '';
    var btn = document.createElement('button');
    btn.className = 'btn-difficulty selected';
    btn.innerHTML = '<span class="diff-emoji">🌸</span><span class="diff-name">チャレンジ</span><span class="diff-desc">全10問</span>';
    btn.onclick = function () { startButton.click(); };
    difficultyBtnsContainer.appendChild(btn);
    currentDifficulty = 'easy';
  } else if (currentMode === 'stroop') {
    startTitle.textContent = '🎨 色の名前';
    startSubtitle.textContent = 'もじの いろを あてる';
    difficultyBtnsContainer.innerHTML = '';
    var btn = document.createElement('button');
    btn.className = 'btn-difficulty selected';
    btn.innerHTML = '<span class="diff-emoji">🎨</span><span class="diff-name">スタート</span><span class="diff-desc">全10問</span>';
    btn.onclick = function () { startButton.click(); };
    difficultyBtnsContainer.appendChild(btn);
    currentDifficulty = 'easy';
  }
}

function buildDifficultyButtons(difficulties) {
  difficultyBtnsContainer.innerHTML = '';
  currentDifficulty = difficulties[0].key;

  difficulties.forEach(function (diff, index) {
    var btn = document.createElement('button');
    btn.className = 'btn-difficulty' + (index === 0 ? ' selected' : '');
    btn.setAttribute('data-difficulty', diff.key);
    btn.setAttribute('type', 'button');
    btn.innerHTML =
      '<span class="diff-emoji">' + diff.emoji + '</span>' +
      '<span class="diff-name">' + diff.name + '</span>' +
      '<span class="diff-desc">' + diff.desc + '</span>';

    btn.addEventListener('click', function () {
      difficultyBtnsContainer.querySelectorAll('.btn-difficulty').forEach(function (b) {
        b.classList.remove('selected');
      });
      btn.classList.add('selected');
      currentDifficulty = diff.key;
    });

    difficultyBtnsContainer.appendChild(btn);
  });
}

startButton.addEventListener('click', function () {
  if (currentMode === 'calc') {
    startCalcQuiz();
  } else if (currentMode === 'memory') {
    startMemoryQuiz();
  } else if (currentMode === 'odd_one') {
    startOddOneQuiz();
  } else if (currentMode === 'stroop') {
    startStroopQuiz();
  }
});

backToTopButton.addEventListener('click', function () {
  showScreen('screen-top');
});

// ===========================================
// ③ 計算ドリル
// ===========================================

function startCalcQuiz() {
  currentQuestion = 0;
  correctCount = 0;
  isAnswered = false;
  calcCorrectCount.textContent = '0';
  initProgressSteps(calcProgressSteps);
  startTimer(calcTimerDisplay);
  showScreen('screen-quiz');
  generateCalcQuestion();
}

function generateCalcQuestion() {
  isAnswered = false;
  var config = CALC_DIFFICULTY_CONFIG[currentDifficulty];
  calcNum1 = getRandomInt(config.num1Min, config.num1Max);
  calcNum2 = getRandomInt(config.num2Min, config.num2Max);
  calcCorrectAnswer = calcNum1 + calcNum2;

  num1Element.textContent = calcNum1;
  num2Element.textContent = calcNum2;

  var qNum = currentQuestion + 1;
  calcProgressText.textContent = qNum + ' / ' + TOTAL_QUESTIONS;
  updateProgressSteps(calcProgressSteps, currentQuestion);

  calcFeedback.classList.add('hidden');
  calcFeedback.classList.remove('correct', 'wrong');
  calcNextArea.classList.add('hidden');
  answerArea.classList.remove('hidden');

  createCalcAnswerButtons();
  window.scrollTo(0, 0);
}

function createCalcAnswerButtons() {
  answerBtnsContainer.innerHTML = '';
  var config = CALC_DIFFICULTY_CONFIG[currentDifficulty];
  var choices = new Set();
  choices.add(calcCorrectAnswer);

  var attempts = 0;
  while (choices.size < config.choiceCount && attempts < 100) {
    var offset = getRandomInt(-config.choiceRange, config.choiceRange);
    var candidate = calcCorrectAnswer + offset;
    if (candidate >= config.answerMin && candidate <= config.answerMax && candidate !== calcCorrectAnswer) {
      choices.add(candidate);
    }
    attempts++;
  }

  var arr = Array.from(choices);
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }

  arr.forEach(function (choice) {
    var btn = document.createElement('button');
    btn.className = 'btn-answer';
    btn.textContent = choice;
    btn.setAttribute('type', 'button');
    btn.addEventListener('click', function () { handleCalcAnswer(choice, btn); });
    answerBtnsContainer.appendChild(btn);
  });
}

function handleCalcAnswer(selected, btn) {
  if (isAnswered) return;

  if (selected === calcCorrectAnswer) {
    isAnswered = true;
    correctCount++;
    calcCorrectCount.textContent = correctCount;
    btn.classList.add('highlight-correct');

    answerBtnsContainer.querySelectorAll('.btn-answer').forEach(function (b) { b.disabled = true; });

    btn.classList.add('highlight-wrong');
    answerBtnsContainer.querySelectorAll('.btn-answer').forEach(function (b) { b.disabled = true; });
    answerBtnsContainer.querySelectorAll('.btn-answer').forEach(function (b) {
      if (parseInt(b.textContent, 10) === calcCorrectAnswer) b.classList.add('highlight-correct');
    });

    handleIncorrectAction(calcFeedback, calcFeedbackIcon, calcFeedbackText);
  }

  // 共通遷移ロジック (正解/不正解に関わらず次に進む)
  currentQuestion++;
  updateProgressSteps(calcProgressSteps, currentQuestion);

  if (currentQuestion >= TOTAL_QUESTIONS) {
    setTimeout(function () { showResult(); }, 1500);
  } else {
    setTimeout(function () { calcNextArea.classList.remove('hidden'); }, 1500);
  }
}

calcNextButton.addEventListener('click', function () { generateCalcQuestion(); });

// ===========================================
// ③-b 記憶チャレンジ
// ===========================================

function startMemoryQuiz() {
  currentQuestion = 0;
  correctCount = 0;
  isAnswered = false;
  memCorrectCountEl.textContent = '0';
  initProgressSteps(memProgressSteps);
  startTimer(memTimerDisplay);
  showScreen('screen-memory');
  generateMemoryQuestion();
}

function generateMemoryQuestion() {
  isAnswered = false;
  memSelectedItems = [];

  var config = MEMORY_DIFFICULTY_CONFIG[currentDifficulty];

  // 正解アイテムを生成
  memCorrectItems = [];

  // 単語を選ぶ
  var shuffledWords = shuffleArray(WORD_POOL.slice());
  for (var i = 0; i < config.wordCount; i++) {
    memCorrectItems.push(shuffledWords[i]);
  }

  // 数字を選ぶ（ふつうのみ）
  for (var j = 0; j < config.numCount; j++) {
    memCorrectItems.push(String(getRandomInt(10, 99)));
  }

  var qNum = currentQuestion + 1;
  memProgressText.textContent = qNum + ' / ' + TOTAL_QUESTIONS;
  updateProgressSteps(memProgressSteps, currentQuestion);

  // 表示フェーズ
  memDisplayArea.classList.remove('hidden');
  memChoiceArea.classList.add('hidden');
  memFeedback.classList.add('hidden');
  memFeedback.classList.remove('correct', 'wrong');
  memNextArea.classList.add('hidden');

  // アイテムを表示
  memDisplayItems.innerHTML = '';
  memCorrectItems.forEach(function (item) {
    var el = document.createElement('div');
    el.className = 'mem-display-item';
    el.textContent = item;
    memDisplayItems.appendChild(el);
  });

  memCountdownValue = 3;
  memCountdownEl.textContent = 'あと 3びょう';

  // カウントダウン開始
  memCountdownInterval = setInterval(function () {
    memCountdownValue--;
    if (memCountdownValue > 0) {
      memCountdownEl.textContent = 'あと ' + memCountdownValue + 'びょう';
    } else {
      clearInterval(memCountdownInterval);
      memCountdownInterval = null;
      showMemoryChoices();
    }
  }, 1000);

  window.scrollTo(0, 0);
}

function shuffleArray(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function showMemoryChoices() {
  memDisplayArea.classList.add('hidden');
  memChoiceArea.classList.remove('hidden');
  memSelectedItems = [];

  var config = MEMORY_DIFFICULTY_CONFIG[currentDifficulty];

  // 指示文を設定
  if (config.instant) {
    memChoiceInstruction.textContent = '👆 おぼえた ものを タップしてください';
  } else {
    memChoiceInstruction.textContent = '👆 ' + config.correctCount + 'つ えらんでください';
  }

  // 回答するボタンの表示/非表示
  if (config.instant) {
    memSubmitArea.classList.add('hidden');
  } else {
    memSubmitArea.classList.remove('hidden');
    memSubmitButton.disabled = true;
  }

  // ダミーアイテムを生成
  var distractorCount = config.choiceCount - config.correctCount;
  var distractors = [];
  var usedItems = memCorrectItems.slice();

  // 単語ダミー
  var wordDistractorCount = distractorCount - config.numCount;
  var availableWords = WORD_POOL.filter(function (w) { return usedItems.indexOf(w) === -1; });
  availableWords = shuffleArray(availableWords);
  for (var i = 0; i < wordDistractorCount && i < availableWords.length; i++) {
    distractors.push(availableWords[i]);
    usedItems.push(availableWords[i]);
  }

  // 数字ダミー（ふつうのみ）
  if (config.numCount > 0) {
    var numDistractors = distractorCount - wordDistractorCount;
    for (var k = 0; k < numDistractors; k++) {
      var numDummy;
      do {
        numDummy = String(getRandomInt(10, 99));
      } while (usedItems.indexOf(numDummy) !== -1);
      distractors.push(numDummy);
      usedItems.push(numDummy);
    }
  }

  // 全選択肢をシャッフル
  var allChoices = shuffleArray(memCorrectItems.concat(distractors));

  // ボタンを生成
  memChoiceButtons.innerHTML = '';
  allChoices.forEach(function (item) {
    var btn = document.createElement('button');
    btn.className = 'btn-mem-choice';
    btn.textContent = item;
    btn.setAttribute('type', 'button');
    btn.setAttribute('data-item', item);

    btn.addEventListener('click', function () {
      handleMemoryChoice(item, btn);
    });

    memChoiceButtons.appendChild(btn);
  });

  window.scrollTo(0, 0);
}

function handleMemoryChoice(item, btn) {
  if (isAnswered) return;

  var config = MEMORY_DIFFICULTY_CONFIG[currentDifficulty];

  if (config.instant) {
    // 超かんたん：タップで即判定
    isAnswered = true;
    currentQuestion++;
    updateProgressSteps(memProgressSteps, currentQuestion);

    // 全ボタンを無効化
    memChoiceButtons.querySelectorAll('.btn-mem-choice').forEach(function (b) { b.disabled = true; });

    if (memCorrectItems.indexOf(item) !== -1) {
      // 正解
      correctCount++;
      memCorrectCountEl.textContent = correctCount;
      btn.classList.add('highlight-correct');

      handleCorrectAction(memFeedback, memFeedbackIcon, memFeedbackText);
    } else {
      // 不正解
      btn.classList.add('highlight-wrong');
      // 正解をハイライト
      memChoiceButtons.querySelectorAll('.btn-mem-choice').forEach(function (b) {
        if (memCorrectItems.indexOf(b.getAttribute('data-item')) !== -1) {
          b.classList.add('highlight-correct');
        }
      });

      handleIncorrectAction(memFeedback, memFeedbackIcon, memFeedbackText, '不正解　こたえは「' + memCorrectItems[0] + '」でした');
    }

    if (currentQuestion >= TOTAL_QUESTIONS) {
      setTimeout(function () { showResult(); }, 1500);
    } else {
      setTimeout(function () { memNextArea.classList.remove('hidden'); }, 1500);
    }
  } else {
    // かんたん・ふつう：複数選択トグル
    var idx = memSelectedItems.indexOf(item);
    if (idx !== -1) {
      // 選択解除
      memSelectedItems.splice(idx, 1);
      btn.classList.remove('selected');
    } else {
      // 最大数に達していなければ選択
      if (memSelectedItems.length < config.correctCount) {
        memSelectedItems.push(item);
        btn.classList.add('selected');
      }
    }

    // 回答するボタンの有効/無効
    memSubmitButton.disabled = (memSelectedItems.length !== config.correctCount);
  }
}

function handleMemorySubmit() {
  if (isAnswered) return;
  isAnswered = true;

  currentQuestion++;
  updateProgressSteps(memProgressSteps, currentQuestion);

  // 全ボタンを無効化
  memChoiceButtons.querySelectorAll('.btn-mem-choice').forEach(function (b) { b.disabled = true; });
  memSubmitButton.disabled = true;

  // 正誤判定：選んだものが全て正解かどうか
  var allCorrect = true;
  for (var i = 0; i < memSelectedItems.length; i++) {
    if (memCorrectItems.indexOf(memSelectedItems[i]) === -1) {
      allCorrect = false;
      break;
    }
  }
  if (memSelectedItems.length !== memCorrectItems.length) {
    allCorrect = false;
  }

  // ボタンに正誤ハイライトをつける
  memChoiceButtons.querySelectorAll('.btn-mem-choice').forEach(function (b) {
    var itemVal = b.getAttribute('data-item');
    var isCorrectItem = memCorrectItems.indexOf(itemVal) !== -1;
    var isSelected = memSelectedItems.indexOf(itemVal) !== -1;

    if (isCorrectItem) {
      b.classList.add('highlight-correct');
    }
    if (isSelected && !isCorrectItem) {
      b.classList.add('highlight-wrong');
    }
  });

  if (allCorrect) {
    correctCount++;
    memCorrectCountEl.textContent = correctCount;

    handleCorrectAction(memFeedback, memFeedbackIcon, memFeedbackText);
  } else {
    memFeedback.classList.remove('hidden', 'correct');
    memFeedback.classList.add('wrong');
    memFeedbackIcon.textContent = '✖';
    memFeedbackText.textContent = '不正解　こたえは「' + memCorrectItems.join('、') + '」でした';
  }

  if (currentQuestion >= TOTAL_QUESTIONS) {
    setTimeout(function () { showResult(); }, 1500);
  } else {
    setTimeout(function () { memNextArea.classList.remove('hidden'); }, 1500);
  }
}

memSubmitButton.addEventListener('click', handleMemorySubmit);
memNextButton.addEventListener('click', function () { generateMemoryQuestion(); });

// ===========================================
// 中断処理
// ===========================================

function stopMemoryCountdown() {
  if (memCountdownInterval) { clearInterval(memCountdownInterval); memCountdownInterval = null; }
}

function showAbortModal() { modalOverlay.classList.remove('hidden'); }

function handleAbort() {
  modalOverlay.classList.add('hidden');
  stopTimer();
  stopMemoryCountdown();
  showScreen('screen-top');
}

calcAbortButton.addEventListener('click', showAbortModal);
calcAbortButton.addEventListener('click', showAbortModal);
memAbortButton.addEventListener('click', showAbortModal);
oddAbortButton.addEventListener('click', showAbortModal);
modalCancel.addEventListener('click', function () { modalOverlay.classList.add('hidden'); });
modalConfirm.addEventListener('click', handleAbort);
modalOverlay.addEventListener('click', function (e) {
  if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
});

// ===========================================
// ④ 結果画面
// ===========================================

function getTitle(mode, correctCount) {
  var titles = {
    'calc': ['計算チャレンジャー', '計算がんばり賞', '計算名人', '計算マスター'],
    'memory': ['記憶チャレンジャー', '記憶がんばり賞', '記憶名人', '記憶マスター'],
    'odd_one': ['観察チャレンジャー', '観察がんばり賞', '観察名人', '観察マスター'],
    'stroop': ['観察チャレンジャー', '観察がんばり賞', '観察名人', '観察マスター'],
    'kanji_menu': ['漢字チャレンジャー', '漢字がんばり賞', '漢字名人', '漢字マスター']
  };

  var modeTitles = titles[mode] || titles['calc']; // デフォルトは計算用

  if (correctCount >= 9) return modeTitles[3];
  if (correctCount >= 7) return modeTitles[2];
  if (correctCount >= 4) return modeTitles[1];
  return modeTitles[0];
}

function showResult() {
  stopTimer();
  stopMemoryCountdown();

  if (soundEnabled && soundResult) {
    soundResult.currentTime = 0;
    soundResult.play().catch(function (e) { });
  }

  if (currentMode === 'calc') {
    resultModeLabel.textContent = '🔢 計算ドリル';
  } else if (currentMode === 'memory') {
    resultModeLabel.textContent = '🧠 記憶チャレンジ';
  } else if (currentMode === 'odd_one') {
    resultModeLabel.textContent = '🤔 間違い探し';
  } else if (currentMode === 'stroop') {
    resultModeLabel.textContent = '🎨 色当てゲーム';
  } else {
    // kanji_menu (漢字問題)
    resultModeLabel.textContent = '🖋️ 漢字問題';
  }

  resultCorrect.textContent = correctCount;

  var earnedTitle = getTitle(currentMode, correctCount);

  if (correctCount >= 9) {
    resultMsgIcon.textContent = '👑';
    resultMsgText.textContent = earnedTitle;
    resultMsgText.style.color = '#e65100';
  } else if (correctCount >= 7) {
    resultMsgIcon.textContent = '🏆';
    resultMsgText.textContent = earnedTitle;
    resultMsgText.style.color = '#2e7d32';
  } else if (correctCount >= 4) {
    resultMsgIcon.textContent = '👏';
    resultMsgText.textContent = earnedTitle;
    resultMsgText.style.color = '#f57f17';
  } else {
    resultMsgIcon.textContent = '🌱';
    resultMsgText.textContent = earnedTitle;
    resultMsgText.style.color = '#555';
  }

  showScreen('screen-result');

  if (correctCount >= 8) { showConfetti(40); }
}

retryButton.addEventListener('click', function () { showScreen('screen-top'); });

// ===========================================
// 初期化
// ===========================================

showScreen('screen-top');

// ===========================================
// ③-c 間違い探し
// ===========================================

function startOddOneQuiz() {
  currentQuestion = 0;
  correctCount = 0;
  isAnswered = false;
  oddCorrectCountEl.textContent = '0';
  initProgressSteps(oddProgressSteps);
  startTimer(oddTimerDisplay);
  showScreen('screen-oddone');
  generateOddQuestion();
}

function generateOddQuestion() {
  isAnswered = false;

  // 全カテゴリキーを取得
  var keys = Object.keys(oddCategories);

  // 1. 正解カテゴリ（仲間）を選ぶ
  var correctCatKey = keys[getRandomInt(0, keys.length - 1)];
  var correctWordsAll = oddCategories[correctCatKey];
  // 3単語選ぶ
  var correctWords = shuffleArray(correctWordsAll.slice()).slice(0, 3);

  // 2. 不正解カテゴリ（仲間外れ）を選ぶ
  var wrongCatKey;
  do {
    wrongCatKey = keys[getRandomInt(0, keys.length - 1)];
  } while (wrongCatKey === correctCatKey);
  var wrongWordsAll = oddCategories[wrongCatKey];
  // 1単語選ぶ
  var wrongWord = wrongWordsAll[getRandomInt(0, wrongWordsAll.length - 1)];

  // データ構築
  var qData = {
    answer: wrongWord,
    choices: shuffleArray(correctWords.concat([wrongWord]))
  };

  // 問題文セット
  oddQuestionText.textContent = 'なかまはずれは どれ？';

  var qNum = currentQuestion + 1;
  oddProgressText.textContent = qNum + ' / ' + TOTAL_QUESTIONS;
  updateProgressSteps(oddProgressSteps, currentQuestion);

  // フィードバック非表示
  oddFeedback.classList.add('hidden');
  oddFeedback.classList.remove('correct', 'wrong');
  oddNextArea.classList.add('hidden');
  oddChoiceButtons.classList.remove('hidden');

  // ボタン生成
  createOddOneButtons(qData);
  window.scrollTo(0, 0);
}

function createOddOneButtons(qData) {
  oddChoiceButtons.innerHTML = '';
  // 選択肢をシャッフル
  var choices = shuffleArray(qData.choices.slice());

  choices.forEach(function (choice) {
    var btn = document.createElement('button');
    btn.className = 'btn-odd-choice';
    btn.textContent = choice;
    btn.type = 'button';
    btn.onclick = function () { handleOddOneChoice(choice, qData.answer, btn); };
    oddChoiceButtons.appendChild(btn);
  });
}

function handleOddOneChoice(selected, answer, btn) {
  if (isAnswered) return;
  isAnswered = true;

  // 全ボタン無効化
  var allBtns = oddChoiceButtons.querySelectorAll('.btn-odd-choice');
  allBtns.forEach(function (b) { b.disabled = true; });

  if (selected === answer) {
    correctCount++;
    oddCorrectCountEl.textContent = correctCount;
    btn.classList.add('highlight-correct');

    handleCorrectAction(oddFeedback, oddFeedbackIcon, oddFeedbackText);
  } else {
    btn.classList.add('highlight-wrong');
    // 正解をハイライト
    allBtns.forEach(function (b) {
      if (b.textContent === answer) {
        b.classList.add('highlight-correct');
      }
    });

    handleIncorrectAction(oddFeedback, oddFeedbackIcon, oddFeedbackText);
  }

  currentQuestion++;
  updateProgressSteps(oddProgressSteps, currentQuestion);

  if (currentQuestion >= TOTAL_QUESTIONS) {
    setTimeout(function () { showResult(); }, 1500);
  } else {
    setTimeout(function () { oddNextArea.classList.remove('hidden'); }, 1500);
  }
}

oddNextButton.addEventListener('click', function () {
  generateOddQuestion();
});

// ===========================================
// ③-d ストループ
// ===========================================

function startStroopQuiz() {
  currentQuestion = 0;
  correctCount = 0;
  isAnswered = false;
  stroopCorrectCountEl.textContent = '0';
  initProgressSteps(stroopProgressSteps);
  startTimer(stroopTimerDisplay);
  showScreen('screen-stroop');
  generateStroopQuestion();
}

function generateStroopQuestion() {
  isAnswered = false;

  // 文字と色をランダム決定
  var charColor = stroopColors[getRandomInt(0, stroopColors.length - 1)];
  var displayColor = stroopColors[getRandomInt(0, stroopColors.length - 1)];

  // 表示更新
  stroopWordDisplay.textContent = charColor.label;
  stroopWordDisplay.style.color = displayColor.value;

  // 正解データ（文字の意味ではなく、見た目の色）
  var answerName = displayColor.name; // 「あか」「あお」など

  var qNum = currentQuestion + 1;
  stroopProgressText.textContent = qNum + ' / ' + TOTAL_QUESTIONS;
  updateProgressSteps(stroopProgressSteps, currentQuestion);

  // フィードバックリセット
  stroopFeedback.classList.add('hidden');
  stroopFeedback.classList.remove('correct', 'wrong');
  stroopNextArea.classList.add('hidden');
  stroopChoiceButtons.classList.remove('hidden');

  createStroopButtons(answerName);
  window.scrollTo(0, 0);
}

function createStroopButtons(answerName) {
  stroopChoiceButtons.innerHTML = '';
  // 4色すべてを表示（シャッフル）
  var choices = shuffleArray(stroopColors.slice());

  choices.forEach(function (c) {
    var btn = document.createElement('button');
    btn.className = 'btn-stroop-choice';
    btn.textContent = c.name;
    // btn.style.color = c.value; // 色はつけない

    btn.type = 'button';
    btn.onclick = function () { handleStroopChoice(c.name, answerName, btn); };
    stroopChoiceButtons.appendChild(btn);
  });
}

function handleStroopChoice(selected, answer, btn) {
  if (isAnswered) return;
  isAnswered = true;

  var allBtns = stroopChoiceButtons.querySelectorAll('.btn-stroop-choice');
  allBtns.forEach(function (b) { b.disabled = true; });

  if (selected === answer) {
    correctCount++;
    stroopCorrectCountEl.textContent = correctCount;
    btn.classList.add('highlight-correct');

    handleCorrectAction(stroopFeedback, stroopFeedbackIcon, stroopFeedbackText);
  } else {
    btn.classList.add('highlight-wrong');
    // 正解ハイライト
    allBtns.forEach(function (b) {
      if (b.textContent === answer) {
        b.classList.add('highlight-correct');
      }
    });
    handleIncorrectAction(stroopFeedback, stroopFeedbackIcon, stroopFeedbackText);
  }

  currentQuestion++;
  updateProgressSteps(stroopProgressSteps, currentQuestion);

  if (currentQuestion >= TOTAL_QUESTIONS) {
    setTimeout(function () { showResult(); }, 1500);
  } else {
    setTimeout(function () { stroopNextArea.classList.remove('hidden'); }, 1500);
  }
}

stroopNextButton.addEventListener('click', function () {
  generateStroopQuestion();
});

stroopAbortButton.addEventListener('click', function () {
  showScreen('screen-top');
});

// ===========================================
// ⑥ 漢字問題 - 穴埋め
// ===========================================

var currentKanjiFillAnswer = '';

function startKanjiFillQuiz() {
  currentQuestion = 0;
  correctCount = 0;
  isAnswered = false;
  kanjiFillCorrectCountEl.textContent = '0';
  initProgressSteps(kanjiFillProgressSteps);
  startTimer(kanjiFillTimerDisplay);
  showScreen('screen-kanji-fill');
  generateKanjiFillQuestion();
}

function generateKanjiFillQuestion() {
  isAnswered = false;

  // ランダムに問題を1つ選出（履歴を考慮）
  var qData = getRandomKanjiQuestion();
  currentKanjiFillAnswer = qData.word.charAt(qData.missingIndex);

  // 問題文の作成（□でマスク）
  var maskedWord = qData.word.substring(0, qData.missingIndex) + '□' + qData.word.substring(qData.missingIndex + 1);
  kanjiFillQuestionText.textContent = maskedWord;

  var qNum = currentQuestion + 1;
  kanjiFillProgressText.textContent = qNum + ' / ' + TOTAL_QUESTIONS;
  updateProgressSteps(kanjiFillProgressSteps, currentQuestion);

  // フィードバックリセット
  kanjiFillFeedback.classList.add('hidden');
  kanjiFillFeedback.classList.remove('correct', 'wrong');
  kanjiFillNextArea.classList.add('hidden');
  kanjiFillChoiceButtons.classList.remove('hidden');

  // ヒントのリセットと表示制御
  if (kanjiHintArea) {
    // 状態の初期化
    kanjiHintText.classList.remove('visible');
    kanjiHintText.textContent = '';

    // 「かんたん」かつ「ふりがな(reading)」がある場合のみボタンを表示
    if (kanjiDifficulty === 'easy' && qData.reading) {
      kanjiHintArea.classList.remove('hidden');

      // ボタンのクリックイベント（一度だけ登録されるよう工夫するか、都度上書き）
      kanjiHintButton.onclick = function () {
        kanjiHintText.textContent = qData.reading;
        kanjiHintText.classList.add('visible');
      };
    } else {
      kanjiHintArea.classList.add('hidden');
    }
  }

  createKanjiFillButtons(currentKanjiFillAnswer, qData.word, qData.category);
  window.scrollTo(0, 0);
}

function createKanjiFillButtons(answerChar, currentWord, currentCategory) {
  kanjiFillChoiceButtons.innerHTML = '';
  var choices = new Set();
  choices.add(answerChar);

  var dummyCount = (kanjiDifficulty === 'hard') ? 5 : 3;

  // 1. normal/hard の場合、同ジャンルからダミーを優先抽出
  if (kanjiDifficulty === 'normal' || kanjiDifficulty === 'hard') {
    var sameCategoryWords = kanjiFillList.filter(function (q) {
      return q.category === currentCategory && q.word !== currentWord;
    });
    // 同カテゴリ内からランダムな文字を抽出
    var catAttempts = 0;
    while (choices.size <= dummyCount && catAttempts < 50 && sameCategoryWords.length > 0) {
      var randomWordData = sameCategoryWords[getRandomInt(0, sameCategoryWords.length - 1)];
      var randomChar = randomWordData.word.charAt(getRandomInt(0, 3));
      if (randomChar !== answerChar) {
        choices.add(randomChar);
      }
      catAttempts++;
    }
  }

  // 2. easyの場合、または同ジャンルで足りなかった分をランダム抽出で補う
  var attempts = 0;
  while (choices.size <= dummyCount && attempts < 100) {
    var randomWordData = kanjiFillList[getRandomInt(0, kanjiFillList.length - 1)];
    if (randomWordData.word !== currentWord) {
      // その熟語の中からランダムな1文字を取得
      var randomChar = randomWordData.word.charAt(getRandomInt(0, 3));
      if (randomChar !== answerChar) {
        choices.add(randomChar);
      }
    }
    attempts++;
  }

  var choicesArray = shuffleArray(Array.from(choices));

  choicesArray.forEach(function (c) {
    var btn = document.createElement('button');
    btn.className = 'btn-kanji-fill-choice';
    btn.textContent = c;
    btn.type = 'button';
    btn.onclick = function () { handleKanjiFillChoice(c, answerChar, btn); };
    kanjiFillChoiceButtons.appendChild(btn);
  });
}

function handleKanjiFillChoice(selected, answer, btn) {
  if (isAnswered) return;
  isAnswered = true;

  var allBtns = kanjiFillChoiceButtons.querySelectorAll('.btn-kanji-fill-choice');
  allBtns.forEach(function (b) { b.disabled = true; });

  if (selected === answer) {
    correctCount++;
    kanjiFillCorrectCountEl.textContent = correctCount;
    btn.classList.add('highlight-correct');

    handleCorrectAction(kanjiFillFeedback, kanjiFillFeedbackIcon, kanjiFillFeedbackText);
  } else {
    btn.classList.add('highlight-wrong');
    // 正解ハイライト
    allBtns.forEach(function (b) {
      if (b.textContent === answer) {
        b.classList.add('highlight-correct');
      }
    });

    handleIncorrectAction(kanjiFillFeedback, kanjiFillFeedbackIcon, kanjiFillFeedbackText);
  }

  currentQuestion++;
  updateProgressSteps(kanjiFillProgressSteps, currentQuestion);

  if (currentQuestion >= TOTAL_QUESTIONS) {
    setTimeout(function () { showResult(); }, 1500);
  } else {
    setTimeout(function () { kanjiFillNextArea.classList.remove('hidden'); }, 1500);
  }
}

kanjiFillNextButton.addEventListener('click', function () {
  generateKanjiFillQuestion();
});

kanjiFillAbortButton.addEventListener('click', function () {
  showScreen('screen-kanji-menu');
});

// ===========================================
// ⑦ 漢字問題 - 意味当て
// ===========================================

var currentKanjiMeaningAnswer = '';

function startKanjiMeaningQuiz() {
  currentQuestion = 0;
  correctCount = 0;
  isAnswered = false;
  kanjiMeaningCorrectCountEl.textContent = '0';
  initProgressSteps(kanjiMeaningProgressSteps);
  startTimer(kanjiMeaningTimerDisplay);
  showScreen('screen-kanji-meaning');
  generateKanjiMeaningQuestion();
}

function generateKanjiMeaningQuestion() {
  isAnswered = false;

  // ランダムに問題を1つ選出（履歴を考慮）
  var qData = getRandomKanjiQuestion();
  // 正解となるのは「意味」の方
  currentKanjiMeaningAnswer = qData.meaning;

  // 問題として「四字熟語」を表示する
  kanjiMeaningQuestionText.textContent = qData.word;

  var qNum = currentQuestion + 1;
  kanjiMeaningProgressText.textContent = qNum + ' / ' + TOTAL_QUESTIONS;
  updateProgressSteps(kanjiMeaningProgressSteps, currentQuestion);

  // フィードバックリセット
  kanjiMeaningFeedback.classList.add('hidden');
  kanjiMeaningFeedback.classList.remove('correct', 'wrong');
  kanjiMeaningNextArea.classList.add('hidden');
  kanjiMeaningChoiceButtons.classList.remove('hidden');

  createKanjiMeaningButtons(currentKanjiMeaningAnswer, qData.category);
  window.scrollTo(0, 0);
}

function createKanjiMeaningButtons(answerMeaning, currentCategory) {
  kanjiMeaningChoiceButtons.innerHTML = '';
  var choices = new Set();
  choices.add(answerMeaning);

  var dummyCount = (kanjiDifficulty === 'easy') ? 1 : ((kanjiDifficulty === 'hard') ? 5 : 3);

  // 1. 各難易度に応じた優先ダミー抽出
  if (kanjiDifficulty === 'easy') {
    // かんたん: 別のジャンルから優先抽出
    var otherCategoryWords = kanjiFillList.filter(function (q) {
      return q.category !== currentCategory && q.meaning !== answerMeaning;
    });
    var otherAttempts = 0;
    while (choices.size <= dummyCount && otherAttempts < 50 && otherCategoryWords.length > 0) {
      var randomWordData = otherCategoryWords[getRandomInt(0, otherCategoryWords.length - 1)];
      choices.add(randomWordData.meaning);
      otherAttempts++;
    }
  } else {
    // ふつう/むずかしい: 同じジャンルからダミーを優先抽出
    var sameCategoryWords = kanjiFillList.filter(function (q) {
      return q.category === currentCategory && q.meaning !== answerMeaning;
    });
    var catAttempts = 0;
    while (choices.size <= dummyCount && catAttempts < 50 && sameCategoryWords.length > 0) {
      var randomWordData = sameCategoryWords[getRandomInt(0, sameCategoryWords.length - 1)];
      choices.add(randomWordData.meaning);
      catAttempts++;
    }
  }

  // 2. 足りなかった分をランダム抽出で補う
  var attempts = 0;
  while (choices.size <= dummyCount && attempts < 100) {
    var randomWordData = kanjiFillList[getRandomInt(0, kanjiFillList.length - 1)];
    if (randomWordData.meaning !== answerMeaning) {
      choices.add(randomWordData.meaning);
    }
    attempts++;
  }

  var choicesArray = shuffleArray(Array.from(choices));

  choicesArray.forEach(function (m) {
    var btn = document.createElement('button');
    // 文章を表示するため、新設した意味当て用のクラスを指定
    btn.className = 'btn-kanji-meaning-choice';
    btn.textContent = m;
    btn.type = 'button';
    btn.onclick = function () { handleKanjiMeaningChoice(m, answerMeaning, btn); };
    kanjiMeaningChoiceButtons.appendChild(btn);
  });
}

function handleKanjiMeaningChoice(selected, answer, btn) {
  if (isAnswered) return;
  isAnswered = true;

  var allBtns = kanjiMeaningChoiceButtons.querySelectorAll('.btn-kanji-meaning-choice');
  allBtns.forEach(function (b) { b.disabled = true; });

  if (selected === answer) {
    correctCount++;
    kanjiMeaningCorrectCountEl.textContent = correctCount;
    btn.classList.add('highlight-correct');

    handleCorrectAction(kanjiMeaningFeedback, kanjiMeaningFeedbackIcon, kanjiMeaningFeedbackText);
  } else {
    btn.classList.add('highlight-wrong');
    // 正解ハイライト
    allBtns.forEach(function (b) {
      if (b.textContent === answer) {
        b.classList.add('highlight-correct');
      }
    });

    handleIncorrectAction(kanjiMeaningFeedback, kanjiMeaningFeedbackIcon, kanjiMeaningFeedbackText);
  }

  currentQuestion++;
  updateProgressSteps(kanjiMeaningProgressSteps, currentQuestion);

  if (currentQuestion >= TOTAL_QUESTIONS) {
    setTimeout(function () { showResult(); }, 1500);
  } else {
    setTimeout(function () { kanjiMeaningNextArea.classList.remove('hidden'); }, 1500);
  }
}

kanjiMeaningNextButton.addEventListener('click', function () {
  generateKanjiMeaningQuestion();
});

kanjiMeaningAbortButton.addEventListener('click', function () {
  showScreen('screen-kanji-menu');
});

// ===========================================
// ⑧ 漢字問題 - 意味→熟語（強化版）
// ===========================================

var currentKanjiMeaningAdvancedAnswer = '';

function startKanjiMeaningAdvancedQuiz() {
  currentQuestion = 0;
  correctCount = 0;
  isAnswered = false;
  kanjiMeaningAdvancedCorrectCountEl.textContent = '0';
  initProgressSteps(kanjiMeaningAdvancedProgressSteps);
  startTimer(kanjiMeaningAdvancedTimerDisplay);
  showScreen('screen-kanji-meaning-advanced');
  generateKanjiMeaningAdvancedQuestion();
}

function generateKanjiMeaningAdvancedQuestion() {
  isAnswered = false;

  // ランダムに問題を1つ選出（履歴を考慮）
  var qData = getRandomKanjiQuestion();
  currentKanjiMeaningAdvancedAnswer = qData.word;

  // 問題文（意味）の作成
  kanjiMeaningAdvancedQuestionText.textContent = qData.meaning;

  var qNum = currentQuestion + 1;
  kanjiMeaningAdvancedProgressText.textContent = qNum + ' / ' + TOTAL_QUESTIONS;
  updateProgressSteps(kanjiMeaningAdvancedProgressSteps, currentQuestion);

  // フィードバックリセット
  kanjiMeaningAdvancedFeedback.classList.add('hidden');
  kanjiMeaningAdvancedFeedback.classList.remove('correct', 'wrong');
  kanjiMeaningAdvancedNextArea.classList.add('hidden');
  kanjiMeaningAdvancedChoiceButtons.classList.remove('hidden');

  createKanjiMeaningAdvancedButtons(currentKanjiMeaningAdvancedAnswer, qData.category);
  window.scrollTo(0, 0);
}

function createKanjiMeaningAdvancedButtons(answerWord, category) {
  kanjiMeaningAdvancedChoiceButtons.innerHTML = '';
  var choices = new Set();
  choices.add(answerWord);

  // 難易度に応じたダミー数の決定
  var dummyCount = (kanjiDifficulty === 'easy') ? 1 : ((kanjiDifficulty === 'hard') ? 5 : 3);

  // 1. 各難易度に応じた優先ダミー抽出
  if (kanjiDifficulty === 'easy') {
    // かんたん: 別のジャンルから優先抽出
    var otherCategoryList = kanjiFillList.filter(function (item) {
      return item.category !== category && item.word !== answerWord;
    });
    var shuffledOtherCategory = shuffleArray(otherCategoryList.slice());
    for (var i = 0; i < shuffledOtherCategory.length && choices.size <= dummyCount; i++) {
      choices.add(shuffledOtherCategory[i].word);
    }
  } else {
    // ふつう/むずかしい: 同じジャンルからダミーを優先抽出
    var sameCategoryList = kanjiFillList.filter(function (item) {
      return item.category === category && item.word !== answerWord;
    });
    var shuffledSameCategory = shuffleArray(sameCategoryList.slice());
    for (var j = 0; j < shuffledSameCategory.length && choices.size <= dummyCount; j++) {
      choices.add(shuffledSameCategory[j].word);
    }
  }

  // 2. 足りなかった分をランダム全追加
  var attempts = 0;
  while (choices.size <= dummyCount && attempts < 100) {
    var randomWordData = kanjiFillList[getRandomInt(0, kanjiFillList.length - 1)];
    if (randomWordData.word !== answerWord) {
      choices.add(randomWordData.word);
    }
    attempts++;
  }

  var choicesArray = shuffleArray(Array.from(choices));

  choicesArray.forEach(function (w) {
    var btn = document.createElement('button');
    btn.className = 'btn-kanji-fill-choice'; // スタイルは共通
    btn.textContent = w;
    btn.type = 'button';
    btn.onclick = function () { handleKanjiMeaningAdvancedChoice(w, answerWord, btn); };
    kanjiMeaningAdvancedChoiceButtons.appendChild(btn);
  });
}

function handleKanjiMeaningAdvancedChoice(selected, answer, btn) {
  if (isAnswered) return;
  isAnswered = true;

  var allBtns = kanjiMeaningAdvancedChoiceButtons.querySelectorAll('.btn-kanji-fill-choice');
  allBtns.forEach(function (b) { b.disabled = true; });

  if (selected === answer) {
    correctCount++;
    kanjiMeaningAdvancedCorrectCountEl.textContent = correctCount;
    btn.classList.add('highlight-correct');

    handleCorrectAction(kanjiMeaningAdvancedFeedback, kanjiMeaningAdvancedFeedbackIcon, kanjiMeaningAdvancedFeedbackText);
  } else {
    btn.classList.add('highlight-wrong');
    // 正解ハイライト
    allBtns.forEach(function (b) {
      if (b.textContent === answer) {
        b.classList.add('highlight-correct');
      }
    });

    handleIncorrectAction(kanjiMeaningAdvancedFeedback, kanjiMeaningAdvancedFeedbackIcon, kanjiMeaningAdvancedFeedbackText);
  }

  currentQuestion++;
  updateProgressSteps(kanjiMeaningAdvancedProgressSteps, currentQuestion);

  if (currentQuestion >= TOTAL_QUESTIONS) {
    setTimeout(function () { showResult(); }, 1500);
  } else {
    setTimeout(function () { kanjiMeaningAdvancedNextArea.classList.remove('hidden'); }, 1500);
  }
}

kanjiMeaningAdvancedNextButton.addEventListener('click', function () {
  generateKanjiMeaningAdvancedQuestion();
});

kanjiMeaningAdvancedAbortButton.addEventListener('click', function () {
  showScreen('screen-kanji-menu');
});
