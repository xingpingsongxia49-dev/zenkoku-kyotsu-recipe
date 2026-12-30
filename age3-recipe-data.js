/* ============================================================================
   Age.3 レシピ — 収録内容
   出どころ：Age.3 STANDARD RECIPE カード（CONFIDENTIAL — DO NOT COPY）
     AS-L-01 / AS-L-02 / AS-L-03 / AS-L-04 / AS-L-05 /
     AS-L-06 / AS-L-07 / AS-L-08 / AS-08 ／ アイスブリュレ（旧フォーマット）

   書き方の決まり
     ・レシピカードに書かれていることだけを写す。分量・手順・ポイントを足さない。
     ・完成基準が用紙に無い旧フォーマットの品だけ、手順から読み取れる仕上がりを記載している。
     ・カードに書かれていない項目は null にする。相場や一般論で埋めない。
     ・英文もカードに載っている文をそのまま写す。無い場合は null。
     ・カードの数量表記（1/2個・3〜4枚・約60g など）は原文のまま残す。

   1件の形
     id       : 画像ファイル名にも使う短い名前
     code     : カードの CODE。旧フォーマットで番号が無いものは null
     ver      : カードの VER。無ければ null
     issued   : カードの年月。無ければ null
     name/en  : 品名（和文・英文）
     serve    : カード左上の区分（SWEETS / Savory / 1個分 など）。無ければ null
     category : カードの CATEGORY 表記
     limited  : 期間限定と書かれているか
     yield    : 何個分のレシピか
     ing      : [和名, 英名, 数量, 単位]  英名・単位が無ければ null
     steps    : { jp, en, point:{jp,en} }  point が無ければ null
     finish   : { jp, en } 完成基準。無ければ null
     notes    : カード上の注意書き、およびカードに書かれていない事項の申し送り
     video    : 作り方動画の YouTube 動画ID（11文字）。紐づけていなければ null。
                ここに動画IDを1行足すだけで、その品の詳細に動画が出る。
   ========================================================================== */

var RECIPE_META = {
  assetVersion: '20261230a',
  brand: 'Age.3',
  title: 'Age.3 レシピ',
  sub: '揚げサンド スタンダードレシピ',
  source: 'Age.3 STANDARD RECIPE カード',
  confidential: 'このレシピは社外秘です。持ち出し・複製・SNS等への掲載を禁じます。',
  updated: '2026年8月',
  note: '数量・手順・ポイントは、すべてレシピカードに書かれている通りに写しています。カードに書かれていないことは載せていません。',

  /* 作り方動画の置き場所（YouTubeのプレイリストID）。
     各レシピの video に動画IDを入れると、その品の詳細に動画が出る。
     入れていない品は、このプレイリストを開くボタンになる。 */
  videoPlaylist: 'PLd6x2EVLblGi7aDWkzoQT2UbfW5kwLJOL',

  /* レギュラー商品用のプレイリスト。group が regular- で始まる品は、
     動画を紐づけていない場合こちらを開く。 */
  videoPlaylistRegular: 'PLd6x2EVLblGhlqTur7gwhA-7LGX5d45cM'
};

/* ============================================================================
   商品切り替えのお知らせ
   出どころ：Age.3 商品データベース（age3-shinshohin-tool）の発売日・終了日。
   毎月25日ごろに本部（Claude）がデータベースを見て、翌月以降の分を書き足す。
   各セクションの month（YYYY-MM）で表示を自動で切り替える：
     アプリは「今月〜2か月先」のセクションだけを表示し、過ぎた月は自動で隠す。
   データベースに書かれていない品目・日付は足さない。
   ========================================================================== */
var RECIPE_NOTICE = {
  title: '商品切り替えのお知らせ',
  source: 'Age.3 商品データベースの発売日・終了日より',
  author: '本部',
  audience: '全店舗',
  asOf: '2026年12月22日',
  draft: '発売日・終了日は商品データベースの内容です。変更が出た場合は、データベースとこのお知らせを更新します。',
  change: '毎月25日ごろに翌月分を更新します。過ぎた月の内容は自動で表示されなくなります。',
  sections: [
    {
      month: '2026-11', when: '11月末で終了', tone: 'end',
      title: '揚げサンド', scope: null,
      items: [
        { name: '紅蜜芋ブリュレ',     state: '終了', detail: '11月30日まで', recipe: 'as-l-06' },
        { name: 'すき焼き揚げサンド', state: '終了', detail: '11月30日まで', recipe: 'sukiyaki-sand' }
      ]
    },
    {
      month: '2026-12', when: '12月〜 発売', tone: 'start',
      title: '12月の新商品', scope: null,
      items: [
        { name: 'エクラドフェ アブラカタブラ', state: '揚げサンド', detail: '12月1日〜12月31日', recipe: 'eclat-abracadabra' },
        { name: 'ミックスベリーオペラ',       state: '揚げサンド', detail: '12月1日〜1月31日',  recipe: 'mixberry-opera' }
      ]
    },
    {
      month: '2026-12', when: '12月末で終了', tone: 'end',
      title: '揚げサンド', scope: null,
      items: [
        { name: 'ヤンニョムチキン', state: '終了', detail: '12月31日まで', recipe: 'yangnyeom-chicken' }
      ]
    },
    {
      month: '2027-01', when: '1月〜 発売', tone: 'start',
      title: '1月の新商品', scope: 'ニセコ店以外',
      items: [
        { name: 'ストロベリーマウンテン', state: '揚げサンド', detail: '1月10日〜', recipe: 'strawberry-mountain' }
      ]
    },
    {
      month: '2027-02', when: '2月〜 発売', tone: 'start',
      title: '2月の新商品', scope: null,
      items: [
        { name: 'チョコマシュマロ', state: '揚げサンド', detail: '2月1日〜3月31日', recipe: 'choco-marshmallow' },
        { name: 'チョコブリュレ',   state: '揚げサンド', detail: '2月1日〜2月28日', recipe: 'choco-brulee' }
      ]
    }
  ]
};

/* ============================================================================
   質問箱 — こちらから確認したいこと
   レシピカードや動画を突き合わせた結果、用紙だけでは決められなかった点。
   推測で埋めずにここへ出し、答えが返ってきたらレシピ本体に反映する。
   answered: true にすると「解決ずみ」に移る。
   ========================================================================== */
var RECIPE_QUESTIONS = [];


var RECIPES = [

/* 運用ルール：新しく追加した商品は top: true を付け、必ずこの位置（RECIPES の先頭）に入れる。→ 全店舗の一覧で左上に出る。
   新しく追加した商品には、docs/insta-post-rules.md の決まりでインスタ投稿文（insta）も作って入れる。 */

/* ---------------------------------------------------------------- ストロベリーマウンテン（ニセコ以外の全店） */
{
  id: 'strawberry-mountain', code: null, ver: null, issued: null,
  instaDate: '年始の初回営業日',
  instaOrder: '①チョコ▶︎②いちご',
  status: { tone: 'start', label: '1/10〜', detail: '1月10日発売' },
  video: 'GfbjnvDA6i0',
  insta: "【ストロベリーマウンテン｜Strawberry Mountain】\n山盛りのいちご、山盛りの幸せ。いちごとホイップをたっぷり重ねたご褒美揚げサンド🍓✨\nA mountain of strawberries. A mountain of happiness.🤍",
  name: 'ストロベリーマウンテン', en: 'Strawberry Mountain',
  serve: 'Sweets 提供 / SERVE', category: '揚げサンド', limited: false,
  top: true,
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['いちご', 'Strawberries', '12', 'カット'],
    ['ホイップクリーム', 'Whipped cream', '80', 'g'],
    ['チョコソース または ストロベリーソース', 'Chocolate sauce or strawberry sauce', '20', 'g']
  ],
  steps: [
    { jp: 'ソース・いちご：揚げたパンの内側にソースをかけ、いちご1カットを入れる。',
      en: 'Base: Drizzle sauce inside the fried bread and put in 1 strawberry cut.',
      point: null },
    { jp: 'クリームを詰める：ホイップクリーム80gを詰める。',
      en: 'Cream: Fill with 80g of whipped cream.',
      point: null },
    { jp: '外側のいちご：いちご8カットを、断面を下にして赤い部分が見えるように、外側から周りに並べる。',
      en: 'Outer: Place 8 strawberry cuts around the edge, cut side down so the red side shows.',
      point: null },
    { jp: '中央のいちご：中央の空いたスペースに、いちご3カットを断面を上にして、縦にまっすぐきれいに並べる。',
      en: 'Center: In the open space in the middle, line up 3 strawberry cuts straight in a vertical row, cut side up.',
      point: null },
    { jp: 'ソースをかける：上からソースをかけて完成。',
      en: 'Sauce: Drizzle sauce over the top to finish.',
      point: null }
  ]
},

/* ---------------------------------------------------------------- プレミアムステーキ（ニセコ店限定） */
{
  id: 'niseko-premium-steak', code: null, ver: null, issued: null,
  insta: "【ニセコ店限定｜プレミアムステーキ｜Premium Steak】\nガーリックライスに揚げた牛肉、ウニとトリュフを重ねた贅沢な惣菜系揚げサンド🥩✨\nBeef, uni & truffle on garlic rice✨",
  name: 'プレミアムステーキ', en: 'Premium Steak',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  stores: ['niseko'],
  top: true,
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['ステーキソース', 'Steak sauce', '25', 'g'],
    ['ガーリックライス', 'Garlic rice', '90', 'g'],
    ['肉', 'Beef', '100', 'g'],
    ['ブラックペッパー', 'Black pepper', '1', 'g'],
    ['ウニ', 'Sea urchin (uni)', '20', 'g'],
    ['トリュフ（スライス）', 'Truffle (sliced)', '1/2', '個'],
    ['トリュフオイル', 'Truffle oil', '10', 'g']
  ],
  steps: [
    { jp: '肉を揚げる：肉100gを200℃の油で40秒揚げ、6枚にカットする。',
      en: 'Beef: Deep-fry 100g of beef in 200°C oil for 40 seconds, then cut into 6 slices.',
      point: null },
    { jp: 'ソースを入れる：揚げたパンの中にステーキソースを入れる。',
      en: 'Sauce: Put steak sauce inside the fried bread.',
      point: null },
    { jp: 'ライスを詰める：ガーリックライス90gを詰める。',
      en: 'Rice: Fill with 90g of garlic rice.',
      point: null },
    { jp: '肉をのせる：カットした肉6枚を、断面が上に来るように裏返し、少し扇状になるようにのせる。',
      en: 'Beef: Turn the 6 slices over so the cut side faces up, and place them in a slight fan shape.',
      point: null },
    { jp: '黒胡椒・ソース：ブラックペッパー1gを振り、その上にステーキソースをかける。',
      en: 'Pepper & sauce: Sprinkle 1g of black pepper, then drizzle steak sauce on top.',
      point: null },
    { jp: 'ウニをのせる：ウニ20gをのせる。',
      en: 'Uni: Place 20g of sea urchin on top.',
      point: null },
    { jp: 'トリュフ：スライスしたトリュフ（1/2個）をのせ、トリュフオイル10gをかけて完成。',
      en: 'Truffle: Top with sliced truffle (1/2 piece) and drizzle 10g of truffle oil to finish.',
      point: null }
  ]
},

/* ---------------------------------------------------------------- 黄金の黒ごま団子（成田山店限定） */
{
  id: 'kuro-goma-dango', code: null, ver: null, issued: null,
  insta: "【成田山店限定｜黄金の黒ごま団子｜Golden Black Sesame Dango】\n黒ごまクリームにあんこ、みたらし団子と黒蜜を重ね、金箔で仕上げた和のご褒美揚げサンド🍡✨\nSesame cream, anko & mitarashi dango🍡",
  instaDate: 'オープン日', instaScope: '成田山店',
  name: '黄金の黒ごま団子', en: 'Golden Black Sesame Dango',
  serve: 'Sweets 提供 / SERVE', category: '揚げサンド', limited: false,
  stores: ['narita'],
  video: 'rymZDc7f6gU',
  top: true,
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['黒ごまクリーム', 'Black sesame cream', '80', 'g'],
    ['あんこ', 'Sweet red bean paste', '40', 'g'],
    ['みたらし串団子（解凍済み）', 'Mitarashi dango skewer (thawed)', '1', '本'],
    ['黒蜜', 'Kuromitsu (brown sugar syrup)', '15', 'g'],
    ['金箔スプレー', 'Gold leaf spray', null, null]
  ],
  sub: {
    title: '黒ごまクリーム（仕込み）',
    ing: [
      ['ホイップクリーム', 'Whipped cream', '1', 'L'],
      ['ラカント', 'Lakanto (sweetener)', '125', 'g'],
      ['すりごま', 'Ground black sesame', '170', 'g']
    ],
    note: null
  },
  steps: [
    { jp: '黒ごまクリームを詰める：揚げたパンに黒ごまクリームを80g詰める。',
      en: 'Cream: Fill the fried bread with 80g of black sesame cream.',
      point: null },
    { jp: 'あんこをのせる：クリームの上に、あんこ40gを少し平らに伸ばしてのせる。',
      en: 'Anko: Spread 40g of sweet red bean paste slightly flat on top of the cream.',
      point: { jp: 'あんこでクリームを全部覆わない。ごまクリームが少し見えるようにする。', en: 'Do not cover all the cream with anko. Let some of the sesame cream show.' } },
    { jp: '団子をのせる：解凍したみたらし団子をのせる。',
      en: 'Dango: Place the thawed mitarashi dango on top.',
      point: null },
    { jp: '黒蜜をかける：黒蜜をかける。',
      en: 'Syrup: Drizzle with kuromitsu.',
      point: null },
    { jp: '金箔をかける：金箔スプレーを中央に振りかけて完成。',
      en: 'Gold: Spray gold leaf over the center to finish.',
      point: null }
    ],
  finish: { jp: '団子が串を上にして中央にのっている／黒ごまクリームが少し見えている／金箔が中央にかかっている',
            en: 'Dango placed in the center with the skewer at the top / some black sesame cream visible / gold leaf on the center' }
},

/* ---------------------------------------------------------------- エクラドフェ アブラカタブラ */
{
  id: 'eclat-abracadabra', code: null, ver: null, issued: null,
  instaDate: '12/1（火）',
  insta: "【アブラカタブラ｜Abracadabra】🪄✨\nローズ🌹×いちご🍓×アーモンド×カカオニブ。ひとくちごとに表情が変わる、魔法の揚げサンド🤎\nRose, strawberry, almond & cacao nibs — a magical fried sandwich✨",
  name: 'エクラドフェ アブラカタブラ', en: 'Éclat de Fée Abracadabra',
  serve: 'Sweets 提供 / SERVE', category: '揚げサンド', limited: false,
  top: true,
  status: { tone: 'start', label: '12/1〜', detail: '12月1日発売' },
  video: '1jV_eFxldwk',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['エクラドフェ（1パック）', 'Éclat de Fée (1 pack)', '10', 'g']
  ],
  steps: [
    { jp: 'ホイップを詰める：揚げたパンにホイップ80gを詰める。',
      en: 'Whip: Fill the fried bread with 80g of whipped cream.',
      point: null },
    { jp: 'バーガー袋に入れる：ホイップを詰めたパンをバーガー袋に入れる。',
      en: 'Bag: Put the filled bread into a burger bag.',
      point: null },
    { jp: 'エクラドフェをかける：エクラドフェ1パック（10g）に入っているスライスいちご2枚を先に袋から取り出し、エクラドフェをかける。かけた後に、花の配置を軽く整える。',
      en: 'Éclat de Fée: First take the 2 strawberry slices out of the Éclat de Fée pack (10g), then sprinkle it on. Afterwards, lightly arrange the flowers.',
      point: null },
    { jp: 'いちごを刺す：右上に1枚、左下に1枚、いちごのとがっている部分が上を向くように、クリームに1枚ずつ刺す。',
      en: 'Strawberries: Insert one slice into the cream at the upper right and one at the lower left, pointed tip facing up.',
      point: null },
    { jp: 'ピックを刺す：左側の、真ん中よりやや上あたりにピックを刺して完成。',
      en: 'Pick: Insert the pick on the left side, slightly above the center, to finish.',
      point: null }
    ],
  finish: { jp: 'いちご2枚が右上・左下の定位置に、とがった部分を上にして刺さっている／花や粉が全体にまんべんなくかかり、クリームの白い部分が見えすぎていない／ピックが刺さりすぎていない',
            en: '2 strawberry slices in place (upper right / lower left), tips up / flowers and powder evenly cover the top without too much white cream showing / pick not pushed in too deep' }
},

/* ---------------------------------------------------------------- ミックスベリーオペラ */
{
  id: 'mixberry-opera', code: null, ver: null, issued: null,
  instaDate: '12/2（水）',
  instaHideStores: ['narita'],
  insta: "【ミックスベリーオペラ｜MIX BERRY OPERA】\n金粉をあしらった揚げサンドに、チョコホイップとヌテラ🍫ラズベリーとブルーベリーを重ねた期間限定🫐\nGold-dusted fried sandwich, chocolate whip & berries🫐",
  name: 'ミックスベリーオペラ', en: 'Mixed Berry Opera',
  serve: 'Sweets 提供 / SERVE', category: '揚げサンド', limited: false,
  top: true,
  status: { tone: 'start', label: '12月〜', detail: '12月発売' },
  video: 'knhcRG_49Hw',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['パン・油・袋', 'Bread, oil, bag', null, null],
    ['チョコクリーム', 'Chocolate cream', '80', 'g'],
    ['ヌテラ', 'Nutella', '30', 'g'],
    ['ラズベリー', 'Raspberry', '20', 'g'],
    ['ブルーベリー', 'Blueberry', '8', 'g'],
    ['ラズベリーソース', 'Raspberry sauce', '15', 'g'],
    ['金箔（スプレー）', 'Gold leaf (spray)', '0.2', 'g']
  ],
  steps: [
    { jp: 'ソースをかける：切ったパンの内側にラズベリーソースをかける。',
      en: 'Sauce: Pour raspberry sauce on the inside of the sliced bread.',
      point: null },
    { jp: 'クリームを詰める：チョコクリーム（80g）を詰め、上からヌテラ（約30g）を塗る。',
      en: 'Cream: Fill with chocolate cream (80g) and spread Nutella (about 30g) on top.',
      point: null },
    { jp: 'ベリーをのせる：ラズベリー5個を並べ、空いたところにソースで和えたブルーベリーを6個散らして置く。',
      en: 'Berries: Arrange five raspberries and scatter six blueberries mixed with sauce in the empty spaces.',
      point: null },
    { jp: '仕上げる：ラズベリーソース、金箔をかけて完成。',
      en: 'Finish: Drizzle with raspberry sauce and add gold leaf to finish.',
      point: null }
    ],
  finish: { jp: 'ラズベリー・ブルーベリーがバランスよくのっている／ヌテラに下のチョコクリームがにじんでいない',
            en: 'Raspberries and blueberries are evenly balanced / the chocolate cream underneath does not bleed into the Nutella' }
},

/* ---------------------------------------------------------------- ヤンニョムチキン */
{
  id: 'yangnyeom-chicken', code: null, ver: null, issued: null,
  insta: "【ヤンニョムチキン＆トッポッキ｜Yangnyeom Chicken & Tteokbokki】\n甘辛チキン×もちもちトッポッキ🔥 チーズを重ねた韓国気分の揚げサンド。\nSweet, spicy, and satisfyingly chewy.",
  name: 'ヤンニョムチキン', en: 'Yangnyeom Chicken',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  top: true,
  status: { tone: 'end', label: '12月末で終了', detail: '12月いっぱいで販売終了' },
  video: 'fJKExb-Yz78',
  yield: '1個分', kind: 'savory',
  ing: [
    ['パン', 'Bread', '1', '個'],
    ['レタス', 'Lettuce', '1', '枚'],
    ['ポテトサラダ', 'Potato salad', '40', 'g'],
    ['トッポギ', 'Tteokbokki rice cake', '5', '本'],
    ['唐揚げ', 'Fried chicken', '3', '個'],
    ['ヤンニョムソース', 'Yangnyeom sauce', '35', 'g'],
    ['チーズ', 'Cheese', '適量', null],
    ['白ごま', 'White sesame', '適量', null]
  ],
  sub: {
    title: 'トッポギの戻し方',
    ing: [
      ['トッポギ', 'Tteokbokki rice cake', '5', '本'],
      ['水', 'Water', '300', 'ml']
    ],
    note: 'ボウルに入れ、電子レンジ600Wで5分加熱する。加熱後は水気を切り、常温で保管する。注文ごとに20秒揚げる。硬い状態のトッポギは使用しない。'
  },
  steps: [
    { jp: '土台を作る：パンの左側にレタスを1枚入れ、高さ3〜5cmが出るように整える。',
      en: 'Base: Place 1 lettuce leaf on the left side of the bread, standing 3–5cm tall.',
      point: { jp: 'レタスの高さを出す。', en: 'Give the lettuce height.' } },
    { jp: 'ポテトサラダを敷く：ポテトサラダ40gをパン全体に均一に敷き詰める。',
      en: 'Salad: Spread 40g of potato salad evenly over the whole bread.',
      point: { jp: '量と広がりをそろえる。', en: 'Keep the amount and spread consistent.' } },
    { jp: '具材を揚げる：水気を切ったトッポギを20秒、唐揚げを1分揚げる。',
      en: 'Fry: Fry the drained tteokbokki for 20 seconds and the fried chicken for 1 minute.',
      point: { jp: 'トッポギが硬くないことを確認する。', en: 'Make sure the tteokbokki is not hard.' } },
    { jp: 'ソースを絡めて盛り付ける：ヤンニョムソース35gを具材に絡める。唐揚げ3個を縦に並べ、トッポギは2本を先に盛り、残り3本を隙間に盛り付ける。',
      en: 'Sauce & arrange: Coat the fillings with 35g of yangnyeom sauce. Line up 3 pieces of chicken vertically; place 2 tteokbokki first, then the remaining 3 in the gaps.',
      point: { jp: '唐揚げは縦に3個並べ、トッポギと唐揚げ全体にソースをしっかり絡める。', en: 'Line the 3 chicken pieces vertically and coat the tteokbokki and chicken fully with sauce.' } },
    { jp: '仕上げる：チーズをのせて炙り、白ごまをかける。',
      en: 'Finish: Top with cheese, torch it, and sprinkle white sesame.',
      point: { jp: '見本の完成写真に合わせて形を整える。', en: 'Shape it to match the sample photo.' } }
  ],
  finish: { jp: 'レタスに高さがある／唐揚げ3個が縦に並んでいる／トッポギを5本使用している／ソースがトッポギと唐揚げ全体にしっかり絡んでいる／チーズを炙り、白ごまをかけている',
            en: 'Lettuce has height / 3 chicken pieces lined up vertically / 5 tteokbokki used / sauce fully coats tteokbokki and chicken / cheese torched and sesame sprinkled' }
},

/* ---------------------------------------------------------------- すき焼き揚げサンド */
{
  id: 'sukiyaki-sand', code: null, ver: null, issued: null,
  insta: "【すき焼き｜Japanese Sukiyaki Beef】\n日本の冬の贅沢を、片手で🥢 甘辛い牛肉と香ばしい焼きおにぎりを揚げサンドに。\nA Japanese winter favorite in a fried sandwich.",
  name: 'すき焼き揚げサンド', en: 'Sukiyaki Fried Sandwich',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: true,
  top: true,
  status: { tone: 'start', label: '11月〜', detail: '11月発売' },
  video: 'ErhPHJplNnk',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['牛すき焼き重の具', 'Beef sukiyaki topping', '1', 'パック'],
    ['焼きおにぎり', 'Grilled rice ball', '1', '個'],
    ['黄身プチ', 'Egg yolk (Kimi Puchi)', '1', '個'],
    ['刻みネギ（青）', 'Chopped green onion', '1', 'g']
  ],
  steps: [
    { jp: '焼きおにぎりを入れる：焼きおにぎり1個を、大きな塊が残らないようにほぐしながらパンに入れる。パンの端まで均等に敷く。',
      en: 'Rice ball: Break up 1 grilled rice ball into the bread so no large lumps remain. Spread it evenly to the edges.',
      point: null },
    { jp: 'すき焼きの具を混ぜる：牛すき焼き重の具のパックを開け、箸で牛肉をほぐしながらしっかり混ぜ、タレを絡める。豆腐やネギは崩さないように扱う。',
      en: 'Mix: Open the sukiyaki pack, loosen the beef with chopsticks and mix well to coat with sauce. Handle the tofu and leek gently so they keep their shape.',
      point: null },
    { jp: 'すき焼きの具を盛り付ける：豆腐をサンドの一番上に置き、残りの具をパン全体に盛り付ける。すき焼きの具に入っているネギ2個を、豆腐の近くの左側に配置する。タレ・汁は入れすぎないようにする。',
      en: 'Arrange: Place the tofu at the very top, then spread the rest over the whole bread. Put the 2 leek pieces on the left, near the tofu. Do not add too much sauce/liquid.',
      point: { jp: '豆腐の表面とネギ2個が、写真のようにはっきり見えるように整える。牛肉やその他の具は一か所に偏らせず、全体のバランスをそろえる。',
               en: 'Make the tofu surface and 2 leek pieces clearly visible as in the photo. Keep the beef and other fillings balanced, not bunched in one spot.' } },
    { jp: '黄身プチを置く：中央の具を軽く整え、黄身プチ1個を真ん中に置く。形を崩さず、具に埋もれないようにする。',
      en: 'Yolk: Lightly level the center and place 1 egg yolk in the middle. Keep its shape and do not bury it.',
      point: null },
    { jp: '刻みネギを添える：刻みネギ（青）1gを、黄身プチの右側から下側にかけて添える。',
      en: 'Green onion: Add 1g of chopped green onion from the right side to below the yolk.',
      point: { jp: '黄身プチが見えるように、刻みネギは右側にまとめる。広く散らしすぎず、写真の位置・広がりに合わせて整える。',
               en: 'Keep the green onion on the right so the yolk stays visible. Do not scatter it widely; match the position and spread in the photo.' } }
  ],
  finish: { jp: '豆腐が一番上に見えている／すき焼きの具に入っているネギ2個が、豆腐の近くの左側に見えるよう、きれいに整えられている／タレ・汁を入れすぎず、焼きおにぎりやパンがべちょべちょになっていない。パンのサクサクした食感が残るようにする／全体のバランスと盛り付けが、完成写真にそろっている',
            en: 'Tofu visible at the top / 2 leek pieces neatly visible on the left near the tofu / not too much sauce — rice ball and bread not soggy, bread stays crisp / overall balance and plating match the sample photo' }
},

/* ---------------------------------------------------------------- チキンバインミー（ベトナム限定） */
{
  id: 'banhmi-sand', code: null, ver: null, issued: null,
  name: 'チキンバインミー', en: 'Chicken Banh Mi',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  stores: ['vietnam'],
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['レタス', 'Lettuce', '1', '枚'],
    ['唐揚げ', 'Fried chicken', '4', '個'],
    ['紅白なます', 'Pickled daikon & carrot', '20', 'g'],
    ['ハム', 'Ham', '1', '枚'],
    ['パクチー（茎と葉に分けて使用）', 'Cilantro (stems and leaves used separately)', '10', 'g'],
    ['赤唐辛子（輪切り）', 'Red chili (sliced into rings)', '1', '本'],
    ['マヨネーズ', 'Mayonnaise', '10', 'g'],
    ['チリソース（パンの内側10g＋仕上げ10g）', 'Chili sauce (10g inside + 10g to finish)', '20', 'g'],
    ['魚醤', 'Fish sauce', '未定', null]
  ],
  steps: [
    { jp: 'パンの内側にソースをかける：揚げパンの内側に、マヨネーズ10gとチリソース10gをかける。',
      en: 'Sauce inside: Put 10g of mayonnaise and 10g of chili sauce on the inside of the fried bread.',
      point: null },
    { jp: 'レタスとパクチーの茎を入れる：レタス1枚をパンの左側に添え、パンの中にパクチーの茎の部分を入れる。',
      en: 'Lettuce & cilantro stems: Set 1 lettuce leaf on the left side of the bread and put the cilantro stems inside.',
      point: { jp: 'レタスは広がりすぎないように整え、なますと唐揚げを盛るスペースを確保する。', en: 'Keep the lettuce from spreading too wide, leaving room for the pickles and chicken.' } },
    { jp: '底に唐揚げを敷く：揚げた唐揚げ4個をそれぞれ4等分にする。そのうち唐揚げ1個分を、パンの底に偏りなく敷き詰める。',
      en: 'Chicken base: Cut each of the 4 fried chicken pieces into quarters. Spread 1 piece worth evenly over the bottom of the bread.',
      point: null },
    { jp: '紅白なますを盛る：紅白なます20gを、レタスより左側に、端から端までしっかり詰めて盛る。',
      en: 'Pickles: Pack 20g of pickled daikon & carrot firmly end to end on the left, beside the lettuce.',
      point: { jp: '紅白なますは人参が上に見えるように整える。', en: 'Arrange the pickles so the carrot shows on top.' } },
    { jp: 'ハムを添える：なますを入れた後に、ハム1枚を左側に添える。',
      en: 'Ham: After adding the pickles, set 1 slice of ham on the left side.',
      point: null },
    { jp: '残りの唐揚げを盛る：残りの唐揚げ3個分を右側に盛る。',
      en: 'Chicken: Place the remaining 3 pieces worth of chicken on the right.',
      point: { jp: '左側のなますと右側の唐揚げがそれぞれ見えるように盛る。', en: 'Make both the pickles on the left and the chicken on the right visible.' } },
    { jp: 'トッピングと仕上げ：輪切りにした赤唐辛子を散らす。残りのパクチーの葉を3か所に分けて盛り、最後にチリソース10gを全体にかける。',
      en: 'Topping & finish: Scatter the sliced red chili. Place the remaining cilantro leaves in 3 spots, then drizzle 10g of chili sauce over the whole piece.',
      point: { jp: 'パクチーの葉はそれぞれまとまりが出るように盛る。赤唐辛子とチリソースは一部分に偏らないようにする。', en: 'Keep each cluster of cilantro leaves together. Do not let the chili or chili sauce concentrate in one spot.' } }
  ],
  finish: { jp: '完成写真に合わせ、左側に紅白なます、右側に唐揚げが盛られている／紅白なますの人参が上に見え、パクチーの葉が3か所にまとまっている／赤唐辛子とチリソースが全体にバランスよくかかっている',
            en: 'Pickles on the left and chicken on the right, as in the sample photo / carrot visible on top of the pickles, cilantro leaves in 3 clusters / chili and chili sauce evenly balanced over the whole piece' },
  notes: ['魚醤の分量・使用タイミングは未定。決まり次第追記する。']
},

/* ---------------------------------------------------------------- AS-L-01 */
{
  id: 'as-l-01', code: 'AS-L-01', ver: 'Ver.1.0', issued: '2026.06',
  insta: "【ピーナッツバタージャム｜PEANUT BUTTER JAM】🥜🍓\nピーナッツバター×ラズベリージャム。\nアメリカ定番PB&JをAge.3流に✨\nRich peanut butter meets raspberry jam🍓\nA limited-time PB&J twist🥜",
  name: 'ピーナッツバタージャム', en: 'Peanut Butter Jam',
  serve: '1個分 / PER PIECE', category: '揚げサンド（期間限定）', limited: true,
  video: 'UwJNGxswAvg',
  videoNote: 'プレイリストの動画名は「PeanutButter / ピーナッツバター」。この品の名前（ピーナッツバタージャム）と完全には一致していない。違っていたら差し替える。',
  status: { tone: 'end', label: '8月末で終了', detail: '定番化なし' },
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン', 'Fried bun', '1/2', '個'],
    ['ホイップクリーム', 'Whipped cream', '60', 'g'],
    ['ピーナッツバター', 'Peanut butter', '35', 'g'],
    ['いちご', 'Strawberry', '3〜4', '枚'],
    ['ラズベリーソース', 'Raspberry sauce', '30', 'g']
  ],
  steps: [
    { jp: 'ラズベリーソース15gをパンの内側全体に塗る。',
      en: 'Spread 15g raspberry sauce over the inner surface of the bun.',
      point: null },
    { jp: 'ホイップクリーム60gを擦り切りで詰める。',
      en: 'Fill with 60g whipped cream, leveled flat.',
      point: { jp: 'ホイップは平らに擦り切る。盛りすぎない。', en: 'Level the cream flat; do not overfill.' } },
    { jp: 'ピーナッツバター35gを表面に均一に塗る。',
      en: 'Spread 35g peanut butter evenly over the surface.',
      point: { jp: '下の白いクリームが見えない／にじまないよう、境界を汚さず均一に塗る。', en: 'Spread evenly so the white cream below is hidden and not smeared at the edges.' } },
    { jp: 'いちごを3〜4枚乗せる。',
      en: 'Top with 3–4 strawberry slices.',
      point: { jp: 'ハートの向きと間隔を揃える。断面が正面を向くように置く。', en: 'Align the hearts and spacing evenly; place with the cut face forward.' } },
    { jp: 'ラズベリーソース15gを上にかける。',
      en: 'Pour 15g raspberry sauce on top.',
      point: null }
  ],
  finish: { jp: 'ピーナッツバターが滲んでいない。ソースが全体にかかっている。',
            en: 'Peanut butter is not smeared; sauce covers the whole surface.' },
},

/* ---------------------------------------------------------------- AS-L-02 */
{
  id: 'as-l-02', code: 'AS-L-02', ver: 'Ver.1.0', issued: '2026.06',
  insta: "【ティラミス｜Tiramisu】\nご褒美ティラミス🍫チーズクリーム🧀×香るコーヒー☕の揚げサンド🤎\nA perfect treat🍫Tiramisu fried sandwich with cheese cream🧀& aromatic coffee☕🤎",
  name: 'ティラミス', en: 'Tiramisu',
  serve: '1個分 / PER PIECE', category: '揚げサンド（期間限定）', limited: true,
  video: 'PoNn-yQt1nE',
  status: { tone: 'end', label: '8月末で終了', detail: '定番化なし' },
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン', 'Fried bun', '1/2', '個'],
    ['チーズホイップ', 'Cheese whip', '80', 'g'],
    ['コーヒーソース', 'Coffee sauce', '20', 'g'],
    ['ココアパウダー', 'Cocoa powder', '1', 'g'],
    ['ココアビスケット', 'Cocoa biscuit', '1', '枚']
  ],
  steps: [
    { jp: 'パンの内側にコーヒーソース15gをかける。',
      en: 'Pour 15g coffee sauce on the inner surface of the bun.',
      point: null },
    { jp: 'チーズホイップ80gを詰める。',
      en: 'Fill with 80g cheese whip.',
      point: { jp: '側面にクリームを付けない。表面は平らにならす。', en: 'Do not apply cream on the sides; level the top flat.' } },
    { jp: 'コーヒーソース5gを縦一本線にかける。',
      en: 'Pour 5g coffee sauce in a single vertical line.',
      point: null },
    { jp: 'バーガー袋に入れ、ココアパウダーを全体にかける。',
      en: 'Place in a burger bag and dust cocoa powder over the whole surface.',
      point: { jp: '白い部分が見えなくなるまでかける。袋に入れて飛散を防ぐ。', en: 'Dust until no white shows. Use the bag to prevent scattering.' } },
    { jp: 'ビスケットを半分に折り、向かって左上に斜めにずらして挿す。',
      en: 'Fold the biscuit in half and insert it diagonally at the upper left.',
      point: { jp: '写真のように斜めにずらして挿す。', en: 'Insert at a slant as shown in the photo.' } }
  ],
  finish: { jp: 'ココアで表面の白い部分が見えなくなっている。ビスケットが左上に斜めに挿',
            en: 'Cocoa fully covers the surface (no white showing); biscuit inserted diagonally at the upper left.' },
},

/* ---------------------------------------------------------------- AS-L-03 */
{
  id: 'as-l-03', code: 'AS-L-03', ver: '1.0', issued: '2026.06',
  insta: "【旨辛焼肉｜HOT BEEF YAKINIKU】🌶️🔥\n焼肉にハラペーニョと唐辛子。温泉卵を合わせた旨辛揚げサンド。\nSpicy beef with jalapeños, chili & a soft egg. Bold summer flavor🔥",
  name: '旨辛焼肉', en: 'Spicy Japanese BBQ Beef',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  video: 'fHcaqgIRPRA',
  status: { tone: 'end', label: '8月末で終了', detail: '旨辛シリーズ S-3' },
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['レタス', 'Lettuce', '1', '枚'],
    ['ポテトサラダ', 'Potato salad', '80', 'g'],
    ['スパイシー焼肉（牛カルビ）', 'Spicy beef short rib yakiniku', '1', 'pc'],
    ['チリパウダー', 'Chili powder', '1', 'g'],
    ['半熟卵', 'Soft-boiled egg', '1', '個'],
    ['ハラペーニョ', 'Jalapeño slices', '3', '枚'],
    ['白胡麻', 'White sesame seeds', '1', 'g'],
    ['乾燥唐辛子', 'Dried chili', '1', 'g']
  ],
  steps: [
    { jp: '揚げパンにレタス（1枚）を入れ、ポテトサラダ（80g）を詰める。',
      en: 'Place lettuce (1) in the fried bread and fill with potato salad (80g).',
      point: { jp: 'レタスは3〜5cm外に出す。', en: 'Let the lettuce stick out 3–5cm.' } },
    { jp: 'スパイシー焼肉（1パック）を盛り、チリパウダー（1g）を振りかける。',
      en: 'Arrange the spicy yakiniku (1 pack) and sprinkle chili powder (1g).',
      point: { jp: '中央を窪ませ卵を乗せやすくする。汁は入れすぎない。', en: 'Make a hollow in the center for the egg. Don\'t add too much sauce.' } },
    { jp: '半熟卵をのせて少し割る。',
      en: 'Place the soft-boiled egg and cut it slightly.',
      point: { jp: '卵は必ず包丁で切れ目を入れる。箸や指で割らない。', en: 'Always cut the egg with a knife — never break it with chopsticks or fingers.' } },
    { jp: '白胡麻（1g）を全体に振る。',
      en: 'Sprinkle white sesame (1g) over the whole surface.',
      point: null },
    { jp: 'ハラペーニョ（3枚）を卵の周りに散らす。',
      en: 'Scatter jalapeño (3 slices) around the egg.',
      point: null },
    { jp: '乾燥唐辛子（1g）を乗せて完成。',
      en: 'Top with dried chili (1g) to finish.',
      point: { jp: '乾燥唐辛子は卵の上に立体的に乗せ、赤を見せる。', en: 'Place the dried chili on top of the egg for height and red color.' } }
  ],
  finish: { jp: '卵に切れ目が入り黄身がとろり、ハラペーニョの緑と赤い唐辛子が見えている',
            en: 'Egg cut with runny yolk; green jalapeño and red chili visible' }
},

/* ---------------------------------------------------------------- AS-L-04 */
{
  id: 'as-l-04', code: 'AS-L-04', ver: '1.0', issued: '2026.06',
  insta: "【旨辛ナポリタン｜HOT NAPOLITAN NOODLE】🍝🌶️\nナポリタンに唐辛子とTABASCO。たまごとチーズでまろやかに🧀\nNapolitan pasta with chili and TABASCO. Egg and cheese mellow the heat🍝",
  name: '旨辛ナポリタン', en: 'Spicy Ketchup Spaghetti',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  video: 'bnu34XCQaRo',
  status: { tone: 'end', label: '8月末で終了', detail: '旨辛シリーズ S-1' },
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['目玉焼き（冷凍）', 'Fried egg (frozen)', '1', '個'],
    ['ナポリタン', 'Napolitan pasta', '110', 'g'],
    ['ザネッティチーズ', 'Zanetti cheese', '5', 'g'],
    ['タバスコ', 'Tabasco', '3', 'g'],
    ['ハラペーニョ', 'Jalapeño slices', '3', '枚'],
    ['乾燥唐辛子', 'Dried chili', '1', 'g']
  ],
  steps: [
    { jp: '揚げパンに、揚げた目玉焼き（1個）を入れる。',
      en: 'Place the fried egg (1) inside the fried bread.',
      point: { jp: '黄身を割らないように静かに入れる。', en: 'Place it gently so the yolk doesn\'t break.' } },
    { jp: 'ナポリタン（110g）を詰める。',
      en: 'Fill with Napolitan pasta (110g).',
      point: { jp: 'ナポリタンがしっかり温まっているか必ず確認する。', en: 'Always check the pasta is fully heated through.' } },
    { jp: 'タバスコ（3g）を全体に回しかける。',
      en: 'Drizzle Tabasco (3g) over the whole surface.',
      point: null },
    { jp: 'ザネッティチーズ（5g）を中央に山高く削りかける。',
      en: 'Grate Zanetti cheese (5g) high in the center.',
      point: { jp: '中央に山高く削る。全体に散らさない。', en: 'Pile it high in the center; don\'t spread it all over.' } },
    { jp: 'ハラペーニョ（3枚）、乾燥唐辛子（1g）を乗せて完成。',
      en: 'Top with jalapeño (3 slices) and dried chili (1g) to finish.',
      point: { jp: 'ハラペーニョは中央周りに散らし、乾燥唐辛子は赤を見せる。', en: 'Scatter jalapeño around the center; show the red of the dried chili.' } }
  ],
  finish: { jp: '麺が外にはみ出ておらず、ハラペーニョの緑と赤い唐辛子が見えている',
            en: 'No pasta sticking out; green jalapeño and red chili visible' }
},

/* ---------------------------------------------------------------- AS-L-05 */
{
  id: 'as-l-05', code: 'AS-L-05', ver: '1.0', issued: '2026.06',
  insta: "【旨辛チーズカレー｜HOT CHEESE CURRY】🌶️🧀\n激辛チーズカレーに唐辛子とチーズ。夏の旨辛揚げサンド🔥\nSpicy cheese curry with chili and melted cheese. A bold summer fried sandwich🔥",
  name: '旨辛チーズカレー', en: 'Spicy Grilled Cheese Curry',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  video: 'PWr7owjii3I',
  status: { tone: 'end', label: '8月末で終了', detail: '旨辛シリーズ S-2' },
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['カレー', 'Keema curry', '110', 'g'],
    ['チーズ', 'Cheese', '10', 'g'],
    ['チリパウダー', 'Chili powder', '1', 'g'],
    ['ハラペーニョ', 'Jalapeño slices', '3', '枚'],
    ['乾燥唐辛子', 'Dried chili', '1', 'g'],
    ['パセリ', 'Parsley', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにカレー（110g）を詰める。',
      en: 'Fill the fried bread with curry (110g).',
      point: { jp: 'カレーがしっかり温まっているか必ず確認する。', en: 'Always check the curry is fully heated through.' } },
    { jp: 'チーズ（10g）を全体に乗せ、溶かすように炙って焼き目をつける。',
      en: 'Top with cheese (10g) and torch to melt and brown.',
      point: { jp: '遠火で炙る。焦げすぎないようにする。', en: 'Torch from a distance; don\'t let it burn.' } },
    { jp: 'チリパウダー（1g）をかける。',
      en: 'Sprinkle chili powder (1g).',
      point: { jp: '全体に散らしすぎない。', en: 'Don\'t over-sprinkle across the whole surface.' } },
    { jp: 'ハラペーニョ（3枚）、乾燥唐辛子（1g）を乗せる。',
      en: 'Top with jalapeño (3 slices) and dried chili (1g).',
      point: { jp: 'ハラペーニョは中央周りに散らし、乾燥唐辛子で赤を見せる。', en: 'Scatter jalapeño around the center; show the red of the dried chili.' } },
    { jp: 'パセリ（0.2g）をかけて完成。',
      en: 'Sprinkle parsley (0.2g) to finish.',
      point: null }
  ],
  finish: { jp: 'チーズが溶けて焼き目がつき、ハラペーニョの緑と赤いチリが見えている',
            en: 'Cheese melted and browned; green jalapeño and red chili visible' }
},

/* ---------------------------------------------------------------- AS-L-06 */
{
  id: 'as-l-06', code: 'AS-L-06', ver: '1.0', issued: '2026.06',
  insta: "【紅蜜芋ブリュレ｜Purple Sweet Potato Brûlée】 国産紅芋を使用。パリッと香ばしく、とろける紅芋カスタード。 Japanese purple sweet potatoes. Crisp brûlée, silky custard.",
  name: '紅蜜芋ブリュレ', en: 'Purple Sweet Potato Brûlée',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  video: 'J31wyTxW1TU',
  status: { tone: 'start', label: '9月〜', detail: '秋の新商品' },
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['芋餡（底10g＋仕上げ5g）', 'Sweet potato paste (10g base + 5g finish)', '15', 'g'],
    ['カスタードホイップ', 'Custard whipped cream', '60', 'g'],
    ['紫芋クリミビット', 'Purple sweet potato Kurimibit', '30', 'g'],
    ['グラニュー糖（表面用）', 'Granulated sugar (for surface)', '5', 'g'],
    ['大学芋', 'Candied sweet potato', '3', '個']
  ],
  sub: {
    title: '紫芋クリミビット 1L仕込み',
    ing: [
      ['クリミビット', 'Kurimibit', '350', 'g'],
      ['芋パウダー', 'Sweet potato powder', '35', 'g'],
      ['水', 'Water', '1', 'L']
    ]
  },
  steps: [
    { jp: 'パンの底に芋餡（10g）を敷き、カスタードホイップ（60g）を詰める。',
      en: 'Spread sweet potato paste (10g) on the bottom of the bread, then fill with custard whipped cream (60g).',
      point: { jp: '芋餡は底全体に平らに広げる。片寄ると味が片側だけになる。', en: 'Spread the paste flat across the whole bottom; uneven paste means uneven flavor.' } },
    { jp: 'その上に紫芋クリミビット（30g）を塗る。',
      en: 'Spread purple sweet potato Kurimibit (30g) on top.',
      point: { jp: 'ムラなく覆う（薄い部分を作らない）。薄いと下のクリームに熱が伝わって溶け出す。', en: 'Cover evenly — no thin spots. Thin areas let heat reach the cream below and melt it.' } },
    { jp: 'グラニュー糖（5g）をまぶし、バーナーで炙る。',
      en: 'Coat with granulated sugar (5g) and heat with a burner.',
      point: { jp: '全体がきつね色になるまで、バーナーであぶる。', en: 'Heat with a burner until golden all over.' } },
    { jp: '炙った表面の中央に、芋餡（5g）を縦に1本引く。',
      en: 'Draw one vertical line of sweet potato paste (5g) down the center of the torched surface.',
      point: { jp: '中央にまっすぐ1本。太くしすぎず紫の面を左右に残す。', en: 'One straight line down the center; keep it thin so purple remains on both sides.' } },
    { jp: '芋餡の上に大学芋（3個）を等間隔で乗せて完成。',
      en: 'Place candied sweet potato (3 pieces) evenly on the paste line to finish.',
      point: { jp: '必ず芋餡の線の上に乗せる。縁からはみ出させず、上下も詰めすぎない。', en: 'Always sit them on the paste line; keep them inside the edges and evenly spaced.' } }
  ],
  finish: { jp: '表面がきつね色に飴化し、中央の芋餡の上に大学芋3個がはみ出さず並んでいる',
            en: 'Golden caramelized surface; 3 candied potatoes sit on the center paste line without overhanging' }
},

/* ---------------------------------------------------------------- AS-L-07 */
{
  id: 'as-l-07', code: 'AS-L-07', ver: '1.0', issued: '2026.06',
  insta: "【シャインマスカット｜Shine Muscat】 旬のシャインマスカットを使用。サクッと香ばしい揚げパンと低糖質生ホイップ。 Seasonal Shine Muscat, crisp fried bread, and low-sugar whipped cream.",
  name: 'シャインマスカット', en: 'Muscat Grape',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  video: 'uwg8lxcTATA',
  status: { tone: 'start', label: '9月〜', detail: '秋の新商品（お知らせでは「マスカット」）' },
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['キウイソース（内側10g＋仕上げ15g）', 'Kiwi sauce (10g inside + 15g finish)', '25', 'g'],
    ['リス（ホイップ）', 'Ris whipped cream', '80', 'g'],
    ['シャインマスカット（横半分カット／10切れ）', 'Shine Muscat (halved crosswise / 10 pieces)', '5', '粒']
  ],
  steps: [
    { jp: 'シャインマスカット（5粒）を横半分に切り、10切れにする。',
      en: 'Cut Shine Muscat (5 grapes) in half crosswise to make 10 pieces.',
      point: { jp: '真横に切る。縦に切ると断面が丸くならず並べたときに揃わない。', en: 'Cut crosswise; lengthwise cuts lose the round face and will not line up.' } },
    { jp: '揚げパンの内側にキウイソース（10g）をかけ、マスカット1切れを入れる。',
      en: 'Put kiwi sauce (10g) inside the fried bread and insert 1 muscat piece.',
      point: { jp: 'ソースは内側の底に落とす。パンの外に垂らさない。', en: 'Drop the sauce onto the inside bottom; do not let it run outside the bread.' } },
    { jp: 'リス（80g）を詰め、表面を平らにならす。',
      en: 'Fill with Ris whipped cream (80g) and level the surface.',
      point: { jp: '中のマスカットが隠れるまで詰める。表面が凸凹だと上のマスカットが傾く。', en: 'Fill until the inner piece is hidden; an uneven surface tilts the muscat on top.' } },
    { jp: '残りのマスカット9切れを、左2・中央5・右2で並べる。',
      en: 'Arrange the remaining 9 muscat pieces: 2 left, 5 center, 2 right.',
      point: { jp: '断面を上に向ける。中央の5切れは縦一直線にそろえる。', en: 'Cut side up; keep the center 5 in a straight vertical line.' } },
    { jp: 'キウイソース（15g）をかけて完成。',
      en: 'Finish with kiwi sauce (15g).',
      point: { jp: 'マスカットの上から細くかける。かけすぎると緑が濁って粒が見えなくなる。', en: 'Drizzle thinly over the top; too much muddies the green and hides the fruit.' } }
  ],
  finish: { jp: 'マスカット9切れが左2・中央5・右2に並び、断面が上を向いてツヤが出ている',
            en: '9 muscat halves arranged 2-5-2, cut side up and glossy' },
},

/* ---------------------------------------------------------------- AS-L-08 */
{
  id: 'as-l-08', code: 'AS-L-08', ver: '1.0', issued: '2026.06',
  insta: "【いちじく｜Fig】 旬のいちじく、ブルーベリー、ラズベリーソース。低糖質生ホイップと楽しむ季節限定。 Seasonal figs,blueberries, raspberry sauce, and low-sugar whipped cream.",
  name: 'いちじく', en: 'Fig',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  video: '4I8EPbL_Kys',
  status: { tone: 'start', label: '9月〜', detail: '秋の新商品' },
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['ラズベリーソース（内側10g＋仕上げ15g）', 'Raspberry sauce (10g inside + 15g finish)', '25', 'g'],
    ['リス（ホイップ）', 'Ris whipped cream', '80', 'g'],
    ['いちじく（1/2個／4等分くし切り）', 'Fig (1/2 fruit / cut into 4 wedges)', '4', '切れ'],
    ['ブルーベリー', 'Blueberry', '6', '粒']
  ],
  steps: [
    { jp: 'いちじく1/2個を、4等分のくし切りにする。',
      en: 'Cut half a fig into 4 wedges.',
      point: { jp: '皮つきのまま縦に切る。断面の赤い部分が見える向きに切る。', en: 'Cut lengthwise with the skin on so the red flesh shows on the cut face.' } },
    { jp: '揚げパンの内側にラズベリーソース（10g）をかけ、リス（80g）を詰める。',
      en: 'Put raspberry sauce (10g) inside the fried bread, then fill with Ris whipped cream (80g).',
      point: { jp: 'ソースは内側の底に落とす。パンの外に垂らさない。', en: 'Drop the sauce onto the inside bottom; do not let it run outside the bread.' } },
    { jp: 'いちじく4切れを、断面を上に向けて斜めに並べる。',
      en: 'Arrange the 4 fig wedges diagonally with the cut face up.',
      point: { jp: '少しずつ重ねてずらす。間隔を空けすぎるとクリームが見えすぎる。', en: 'Overlap them slightly; too much gap leaves the cream over- exposed.' } },
    { jp: 'ブルーベリー（6粒）を隙間に散らす。',
      en: 'Scatter 6 blueberries into the gaps.',
      point: { jp: 'いちじくの間の白い部分に置く。片側に偏らせない。', en: 'Place them on the white cream between the figs; do not group them on one side.' } },
    { jp: 'ラズベリーソース（15g）をかけて完成。',
      en: 'Finish with raspberry sauce (15g).',
      point: { jp: 'いちじくの上から線状にかける。全面を覆わず白いクリームを残す。', en: 'Drizzle in lines over the figs; leave some white cream showing.' } }
  ],
  finish: { jp: 'いちじく4切れが斜めに並び、ブルーベリー6粒と赤いソースが見えている',
            en: '4 fig wedges arranged diagonally; 6 blueberries and red sauce visible' }
},

/* ------------------------------------------------------------------- 旧版 */
{
  id: 'ice', code: 'AS-02', ver: '1.0', issued: '2026.05',
  insta: "【アイスクリームブリュレ｜Ice Cream Brûlée】🍨✨\nベストセラーのブリュレにアイスを添えた、夏だけの特別仕様☀️🤎\nOur best-selling brûlée, now topped with ice cream for summer only🍨✨",
  name: 'アイスクリームブリュレ', en: 'Ice Cream Brûlée',
  serve: 'SWEETS 提供 / SERVE', category: null, limited: false,
  video: 'LRvSJbXvQs0',
  videoNote: 'プレイリストの動画名は「Ice Cream Brûlée / アイスクリームブリュレ」。この品の名前（アイスブリュレ）と完全には一致していない。違っていたら差し替える。',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['カスタードホイップ', 'Custard whipped cream', '60', 'g'],
    ['クリミビット', 'Kurimibit', '30', 'g'],
    ['バニラアイス', 'Vanilla ice cream', '45', 'g'],
    ['キャラメルソース', 'Caramel sauce', '10', 'g'],
    ['カラメルクランチ', 'Caramel crunch', '1', 'g']
  ],
  steps: [
    { jp: '揚げたパンにカスタードホイップを詰め、その上にクリミビットを塗る。',
      en: 'Put custard whipped cream inside the fried bread, then spread Kurimibit on top.',
      point: null },
    { jp: '表面にグラニュー糖をまぶし、バーナーの火であぶって、砂糖を溶かして焦げ目をつける。',
      en: 'Coat the surface with granulated sugar, then heat with a burner to melt the sugar and make it golden.',
      point: { jp: '全体がきつね色になるまで、バーナーであぶる。', en: 'Heat with a burner until golden all over.' } },
    { jp: 'バニラアイス（45g）を上に乗せる。',
      en: 'Top with vanilla ice cream (45g).',
      point: { jp: 'アイスは手早く乗せる。時間をかけると溶けて形が崩れる。', en: 'Place quickly — ice cream melts and loses shape if you\'re slow.' } },
    { jp: 'キャラメルソースとカラメルクランチをかけて完成。',
      en: 'Drizzle caramel sauce and caramel crunch to finish.',
      point: { jp: 'キャラメルソースとクランチはアイスの上だけにかける。', en: 'Put caramel sauce and crunch ONLY on top of the ice cream.' } }
  ],
  finish: { jp: '表面はパリッと、アイスは形を保つ',
            en: 'Crisp surface, ice cream holding its shape' },
},

/* ------------------------------------------- アイス揚げサンド（旧フォーマット） */
{
  id: 'ice-choco-banana', code: 'AS-06', ver: '1.0', issued: '2026.05',
  insta: "【アイスチョコバナナ｜Chocolate Banana Ice】\n濃厚チョコアイス×完熟バナナ🍌満足感たっぷりの定番フレーバー。\nRich chocolate ice cream × ripe banana🍌A satisfying classic flavor.",
  name: 'チョコバナナ', en: 'Chocolate Banana Ice Cream',
  serve: 'SWEETS 提供 / SERVE', category: null, series: 'アイス揚げサンド', limited: false,
  video: 'Wj5VU-r3Uys',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['チョコホイップ', 'Chocolate whipped cream', '25', 'g'],
    ['チョコアイス（2個）', 'Chocolate ice cream (2 scoops)', '90', 'g'],
    ['バナナ（輪切り 5〜7mm）', 'Banana, sliced 5–7mm', '2', '枚'],
    ['チョコソース', 'Chocolate sauce', '15', 'g'],
    ['カラースプレー', 'Color sprinkles', '1', 'g']
  ],
  steps: [
    { jp: '揚げパンにチョコホイップ（25g）を入れ、側面全体に塗る。',
      en: 'Put chocolate whipped cream (25g) inside the bread and spread it over the sides.',
      point: { jp: 'ホイップは入れすぎない。多いとアイスがのらない。', en: 'Don\'t overfill with cream — too much leaves no room for ice cream.' } },
    { jp: 'チョコアイスを2個（各約45g）乗せる。',
      en: 'Place 2 scoops of chocolate ice cream (about 45g each).',
      point: { jp: 'アイスは溶けすぎないうちに手早く乗せる。', en: 'Place quickly before the ice cream melts too much.' } },
    { jp: 'バナナの輪切り2枚を、2つのアイスの間に立てて挿す。',
      en: 'Stand 2 banana slices upright between the two scoops.',
      point: { jp: 'バナナの厚さは5〜7mm。薄いと崩れ、厚いと挿さらない。', en: 'Slice banana 5–7mm thick — too thin breaks, too thick won\'t stand.' } },
    { jp: 'チョコソース（15g）を全体にかける。',
      en: 'Drizzle chocolate sauce (15g) over the whole top.',
      point: null },
    { jp: 'カラースプレーをかけて完成。',
      en: 'Sprinkle color sprinkles to finish.',
      point: { jp: 'カラースプレーは中央に少量。バナナが隠れない程度に。', en: 'Add a small amount in the center — don\'t bury the' } }
  ],
  finish: { jp: 'アイスが溶けていない／バナナが見える',
            en: 'Ice cream not melted, banana visible' },
},

{
  id: 'ice-matcha-anko', code: 'AS-03', ver: '1.0', issued: '2026.05',
  insta: "【アイス抹茶あんこ｜Matcha Azuki Ice】\n抹茶アイス×なめらかあんこ🍵上品な和スイーツの味わい。\nMatcha ice cream × smooth sweet azuki🍵A refined Japanese dessert flavor.",
  name: '抹茶あんこ', en: 'Matcha Anko Ice Cream',
  serve: 'SWEETS 提供 / SERVE', category: null, series: 'アイス揚げサンド', limited: false,
  video: 'XRr4N72KUng',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['抹茶ホイップ', 'Matcha whipped cream', '25', 'g'],
    ['抹茶アイス（2個）', 'Matcha ice cream (2 scoops)', '90', 'g'],
    ['あんこ', 'Sweet red bean paste', '15', 'g'],
    ['抹茶パウダー', 'Matcha powder', '2', 'g'],
    ['黒蜜', 'Brown sugar syrup', '15', 'g'],
    ['きなこ', 'Roasted soybean flour', '5', 'g']
  ],
  steps: [
    { jp: '揚げパンに抹茶ホイップ（25g）を入れ、側面全体に塗る。',
      en: 'Put matcha whipped cream (25g) inside the bread and spread it over the sides.',
      point: { jp: 'ホイップは入れすぎない。多いとアイスがのらない。', en: 'Don\'t overfill with cream — too much leaves no room for ice cream.' } },
    { jp: '抹茶パウダーを全体にかける。',
      en: 'Sprinkle matcha powder over the whole surface.',
      point: null },
    { jp: '抹茶アイスを2個（各約45g）乗せる。',
      en: 'Place 2 scoops of matcha ice cream (about 45g each).',
      point: { jp: 'アイスは溶けすぎないうちに手早く乗せる。', en: 'Place quickly before the ice cream melts too much.' } },
    { jp: 'あんこ（15g）を垂れるように乗せる。',
      en: 'Add sweet red bean paste (15g), letting it drizzle slightly.',
      point: null },
    { jp: '黒蜜・きなこをかけて完成。',
      en: 'Drizzle brown sugar syrup and sprinkle soybean flour to finish.',
      point: { jp: 'きなこは全体にかけすぎない。緑色が見えるように残す。', en: 'Don\'t over-sprinkle the flour — keep the green color visible.' } }
  ],
  finish: { jp: 'アイスが溶けていない／緑色が見える',
            en: 'Ice cream not melted, green color visible' }
},

{
  id: 'ice-vanilla-strawberry', code: 'AS-04', ver: '1.1', issued: '2026.05',
  insta: "【アイスジャムいちご｜Jam Strawberry Ice】\nひんやりアイス×甘酸っぱいいちごジャム🍓爽やかな夏の味わい。\nChilled ice cream × sweet-tangy strawberry jam🍓A refreshing summer flavor.",
  name: 'ジャムいちご', en: 'Strawberry Jam Ice Cream',
  serve: 'SWEETS 提供 / SERVE', category: null, series: 'アイス揚げサンド', limited: false,
  video: 'Er1oZFpMRbw',
  videoNote: 'プレイリストの動画名は「Jam Strawberry Ice / アイスジャムいちご」。この品の名前（バニラいちご）と一致していない。アイス揚げサンド4品のうち他の3品が決まったため、残りとして当てている。違っていたら差し替える。',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '25', 'g'],
    ['バニラアイス（2個）', 'Vanilla ice cream (2 scoops)', '90', 'g'],
    ['冷凍いちご（半分カット・2切れ）', 'Frozen strawberry, halved', '1', '個'],
    ['いちごソース', 'Strawberry sauce', '15', 'g'],
    ['カラースプレー', 'Sprinkles', '1', 'g']
  ],
  steps: [
    { jp: '揚げパンにホイップ（25g）を入れ、側面全体に塗る。',
      en: 'Put whipped cream (25g) inside the bread and spread it over the sides.',
      point: { jp: 'ホイップは入れすぎない。多いとアイスがのらない。', en: 'Don\'t overfill with cream — too much leaves no room for ice cream.' } },
    { jp: 'バニラアイスを2個（各約45g）乗せる。',
      en: 'Place 2 scoops of vanilla ice cream (about 45g each).',
      point: { jp: 'アイスは溶けすぎないうちに手早く乗せる。', en: 'Place quickly before the ice cream melts too much.' } },
    { jp: '冷凍いちご1個を半分にカットし、2切れともアイスの上に並べる。',
      en: 'Cut 1 frozen strawberry in half and place both halves on top of the ice cream.',
      point: null },
    { jp: 'いちごソース（15g）を上から垂れるようにかける。',
      en: 'Drizzle strawberry sauce (15g) over the top.',
      point: { jp: 'ソースは全体を覆わない。果肉と赤色が見えるように残す。', en: 'Don\'t cover everything — keep the fruit and red color visible.' } },
    { jp: 'カラースプレーをかけて完成。',
      en: 'Sprinkle with sprinkles to finish.',
      point: null }
  ],
  finish: { jp: 'アイスが溶けていない／赤色が見える',
            en: 'Ice cream not melted, red color visible' },
},

{
  id: 'ice-choco-strawberry', code: 'AS-05', ver: '1.0', issued: '2026.05',
  insta: "【アイスチョコいちご｜Chocolate Strawberry Ice】\n濃厚チョコアイス×甘酸っぱいいちご🍫王道の夏スイーツ。\nRich chocolate ice cream × sweet-tangy strawberries🍫A classic summer treat.",
  name: 'チョコいちご', en: 'Chocolate Strawberry Ice Cream',
  serve: 'SWEETS 提供 / SERVE', category: null, series: 'アイス揚げサンド', limited: false,
  video: 'GFgLSeysUcc',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '25', 'g'],
    ['バニラアイス（2個）', 'Vanilla ice cream (2 scoops)', '90', 'g'],
    ['冷凍いちご（半分にカット）', 'Frozen strawberry, halved', '1', '個'],
    ['チョコソース', 'Chocolate sauce', '15', 'g'],
    ['カラースプレー', 'Color sprinkles', '1', 'g']
  ],
  steps: [
    { jp: '揚げパンにホイップ（25g）を入れ、側面全体に塗る。',
      en: 'Put whipped cream (25g) inside the bread and spread it over the sides.',
      point: { jp: 'ホイップは入れすぎない。多いとアイスがのらない。', en: 'Don\'t overfill with cream — too much leaves no room for ice cream.' } },
    { jp: 'バニラアイスを2個（各約45g）乗せる。',
      en: 'Place 2 scoops of vanilla ice cream (about 45g each).',
      point: { jp: 'アイスは溶けすぎないうちに手早く乗せる。', en: 'Place quickly before the ice cream melts too much.' } },
    { jp: '半分にカットした冷凍いちご2切れを、アイスの間に立てて挿す。',
      en: 'Stand 2 halved frozen strawberry pieces upright between the scoops.',
      point: { jp: 'カット面（赤い断面）を前に向ける。', en: 'Face the cut (red) side forward.' } },
    { jp: 'チョコソース（15g）を全体にかける。',
      en: 'Drizzle chocolate sauce (15g) over the whole top.',
      point: null },
    { jp: 'カラースプレーをかけて完成。',
      en: 'Sprinkle color sprinkles to finish.',
      point: { jp: 'カラースプレーは中央に少量。いちごが隠れない程度に。', en: 'Add a small amount in the center — don\'t bury the strawberry.' } }
  ],
  finish: { jp: 'アイスが溶けていない／いちごが見える',
            en: 'Ice cream not melted, strawberry visible' },
},



/* ------------------------------------------------ 追加分（写真は未登録） */
{
  id: 'ichigo-daifuku', code: null, ver: null, issued: null,
  insta: "【いちご大福｜Strawberry Daifuku】 フレッシュないちごに、低糖質生ホイップと粒あん、もっちり求肥。見た目も味も日本らしい一品 Fresh strawberrywith low-sugar whipped cream, sweet red bean, and soft mochi. A Japanese-inspired treat in taste and look.",
  name: 'いちご大福', en: 'Strawberry Daifuku',
  serve: null, category: null, limited: false,
  video: 'uYjwgyCQF1Q',
  yield: '1個分', kind: 'sweets', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['ホイップクリーム', 'Whipped cream', '70〜80', 'g'],
    ['求肥', 'Soft mochi (gyuhi)', '1', '枚'],
    ['いちご（スライス）', 'Strawberry slices', '3', '個'],
    ['あんこ（中に10g・トッピング15g）', 'Sweet red bean paste (filling 10g / topping 15g)', '25', 'g']
  ],
  steps: [
    { jp: '求肥の半分をパンの中に織り込んで入れ、半分はパンの外側に垂れた状態にする。',
      en: 'Fold half of the gyuhi (soft mochi) into the bread, leaving the remaining half draped over the outside.', point: null },
    { jp: 'あんこを詰める【約10g】',
      en: 'Fill with sweet red bean paste (anko), approximately 10g.', point: null },
    { jp: 'クリームを詰め、ぎゅうひ側にあんこ【約15g】を乗せ、中央に来るようにいちごを並べる。',
      en: 'Add whipped cream. Place additional anko (approximately 15g) on the gyuhi side, then arrange the strawberries in the center so they are evenly aligned.', point: null }
  ],
  finish: { jp: '求肥の半分がパンの外に垂れ、あんこの上にいちごが中央にまっすぐ並んでいる',
            en: 'Half the gyuhi hanging outside the bread; strawberries lined up straight down the center on the bean paste' },
},

{
  id: 'melon-parfait', code: null, ver: null, issued: null,
  insta: "【メロンパフェ｜Melon Parfait】\n香ばしく揚げたパンに、みずみずしいメロン🍈2色のソースでジューシーな味わい🍒\nCrispy fried bread with juicy melon🍈Layered melon flavors in every bite🍃",
  name: 'メロンパフェ', en: 'Melon Parfait',
  serve: null, category: null, limited: false,
  video: '23DwD5fM-_w',
  yield: '1個分', kind: 'sweets', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['ホイップクリーム', 'Whipped cream', '70〜80', 'g'],
    ['メロン（幅1.5cm）', 'Melon slices (1.5 cm width)', '4', '切れ'],
    ['メロンソース（緑）', 'Green melon sauce', '約15', 'g'],
    ['メロンソース（オレンジ）', 'Orange melon sauce', '約10', 'g'],
    ['さくらんぼ', 'Cherry', '1', '個'],
    ['パイシート（48カット）', 'Puff pastry sheet (cut into 48 pieces)', '1', '枚']
  ],
  steps: [
    { jp: 'メロンを12等分にカットする（幅1.5cm）',
      en: 'Cut the melon into 12 equal pieces (1.5 cm width).',
      point: { jp: 'メロンが小さい場合はカット数を調整する。', en: 'If the melon is small, adjust the number of cuts accordingly.' } },
    { jp: '揚げたパンの中にメロン1個とメロンソース（緑）を入れる',
      en: 'Put one piece of melon and green melon sauce inside the fried bread.', point: null },
    { jp: 'ホイップクリームを詰め、メロンを3個斜めに乗せる',
      en: 'Fill with whipped cream and place three melon pieces diagonally on top.', point: null },
    { jp: 'メロンソース（緑）→（オレンジ）の順でかける',
      en: 'Drizzle green melon sauce, then orange melon sauce on top.', point: null },
    { jp: 'パイシートを差し、1個目と2個目の間にさくらんぼを置く',
      en: 'Insert the puff pastry and place a cherry between the first and second melon pieces.',
      point: { jp: 'パイシートは向かって左側に、奥側が高くなるよう斜めに挿す。', en: 'Insert the pastry on the left side at an angle, with the back side higher.' } }
  ],
  finish: { jp: 'メロン3切れが斜めに並び、左のパイシートが奥に向かって立ち上がり、1切れ目と2切れ目の間にさくらんぼが乗っている',
            en: 'Three melon slices in a diagonal line; the pastry sheet rising toward the back on the left; a cherry between the first and second slices' },
},

{
  id: 'choco-brulee', code: null, ver: null, issued: null,
  insta: "【チョコブリュレ｜Chocolate Brulee】\nパリッと香ばしいブリュレ×なめらかカスタード🥚とろけるチョコホイップ🍫の揚げサンド✨\nCrisp brulee, smooth custard & melting chocolate whip✨",
  name: 'チョコブリュレ', en: 'chocolate Brulee',
  serve: null, category: null, limited: false,
  video: 'ppqnfNudRgQ',
  yield: '1個分', kind: 'sweets', oldFormat: true,
  ing: [
    ['チョコレートホイップ', 'Chocolate whipped cream', '50〜60', 'g'],
    ['クリミビット', 'Cremyvit', '約30', 'g'],
    ['砂糖', 'Sugar', '10', 'g'],
    ['ココアパウダー', 'Cocoa powder', '1', 'g']
  ],
  steps: [
    { jp: 'チョコレートホイップをパンのすり切れまで詰める',
      en: 'Fill the bread with chocolate whipped cream up to the very edge.',
      point: { jp: '上からクリームを塗るため、すり切れにしている', en: 'It is leveled off to allow the top cream to be spread smoothly.' } },
    { jp: 'その上にカスタードクリームを全体に塗る。クリームの面を砂糖につけ、バーナーで炙る',
      en: 'Spread custard cream evenly over the top. Dip the cream-covered surface into sugar and torch until caramelized.',
      point: { jp: 'バーナーで炙った際に下のホイップが溶け出すため、この時に下のクリームが見えないように塗る', en: 'When torching, the chocolate whipped cream underneath may melt, so make sure it is completely covered.' } },
    { jp: '炙った後、表面の約1/4にココアパウダーを振りかけて完成',
      en: 'After torching, lightly dust cocoa powder over about one-quarter of the bread surface to finish.', point: null }
  ],
  finish: { jp: '表面の砂糖が溶けて均一に焦げ目がつき、その約1/4にココアパウダーがかかっている',
            en: 'Sugar melted to an evenly browned surface, with cocoa powder over about a quarter of it' },
},

{
  id: 'choco-marshmallow', code: null, ver: null, issued: null,
  insta: "【チョコマシュマロ｜Chocolate Marshmallow】\n香ばしく焼いたマシュマロ×濃厚チョコ🍫ふわっと、じゅわっと、とろけるご褒美揚げサンド✨\nToasted marshmallow & rich chocolate, soft and gooey✨",
  name: 'チョコマシュマロ', en: 'chocolate marshmallow',
  serve: null, category: null, limited: false,
  video: 'jo5I4HcVI_w',
  yield: '1個分', kind: 'sweets', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['チョコレートクリーム', 'Chocolate cream', '70', 'g'],
    ['マシュマロ（半分にカットしたもの）', 'Marshmallows, halved', '3', '個分'],
    ['チョコレートソース', 'Chocolate sauce', '10〜15', 'g']
  ],
  steps: [
    { jp: 'チョコレートクリームを詰める',
      en: 'Fill the bread with chocolate cream.',
      point: { jp: '通常より盛りすぎず、表面がややフラットになるように調整する。', en: 'Do not overfill; keep the surface slightly flat rather than domed.' } },
    { jp: '半分に切ったマシュマロを3つ並べる',
      en: 'Arrange three halved marshmallows.',
      point: { jp: '1個目はそのまま置き、2個目・3個目は立てかけるように配置する。すべて断面を下にして置く。', en: 'Place the first flat, then lean the second and third slightly. Always place them cut-side down.' } },
    { jp: '霧吹きでマシュマロ全体を軽く濡らし、バーナーで遠火からあぶる。チョコレートソースをかけて完成',
      en: 'Lightly mist the marshmallows with water, then torch gently from a distance. Drizzle chocolate sauce to finish.',
      point: { jp: '焦げすぎないよう注意する。', en: 'Avoid burning; aim for a light, even toast.' } }
  ],
  finish: { jp: 'マシュマロ3つが等間隔に並んで表面に焼き目がつき、チョコレートソースが全体にかかっている',
            en: 'Three marshmallows evenly spaced with browned surfaces, chocolate sauce over the whole top' },
},

{
  id: 'sakura-matcha', code: null, ver: null, issued: null,
  insta: "【SAKURA抹茶｜SAKURA MATCHA】\n桜ソースのやさしい甘さ🌸抹茶ホイップとチョコフレークの春限定揚げサンド🍵\nGentle sakura sweetness🌸with matcha whip & chocolate flakes🍵",
  name: 'SAKURA抹茶', en: 'SAKURA MATCHA',
  serve: null, category: null, limited: false,
  video: 'NxQi0Cju238',
  videoNote: 'プレイリストの動画名は「sakuramatcha / さくら抹茶」。',
  yield: '1個分', kind: 'sweets', oldFormat: true,
  ing: [
    ['抹茶クリーム', 'Matcha cream', '90', 'g'],
    ['抹茶パウダー', 'Matcha powder', '約1', 'g'],
    ['チョコフレーク', 'Chocolate flakes', '約3', 'g'],
    ['サクラソース', 'Sakura sauce', '約5', 'g'],
    ['イチゴ', 'Strawberry', '1', '切れ']
  ],
  steps: [
    { jp: 'パンの内側にさくらソースをかけ、抹茶ホイップクリームを詰め、上半分にチョコフレークをふりかける',
      en: 'Drizzle sakura sauce on the inside of the bread, fill with matcha whipped cream, and sprinkle chocolate flakes over the top half.', point: null },
    { jp: '何もかかっていない下半分に抹茶パウダーをかける',
      en: 'Dust matcha powder over the lower half where no toppings are added.', point: null },
    { jp: '抹茶パウダーとチョコフレークの境目に、いちごを少し斜めにのせる（1個）。さくらソースをかけて完成。',
      en: 'Place one strawberry slightly angled at the border between the matcha powder and chocolate flakes. Drizzle sakura sauce to finish.',
      point: { jp: 'ソースはチョコフレークの部分のみにかけてください。', en: 'Drizzle the sauce only over the chocolate flake section.' } }
  ],
  finish: { jp: '上半分のチョコフレークと下半分の抹茶パウダーの境目が横一直線に見え、その境目にいちごが斜めに1切れ乗っている',
            en: 'A straight horizontal border between the chocolate flakes above and the matcha powder below, with one strawberry set at an angle on that border' },
},

{
  id: 'dubai-choco', code: null, ver: null, issued: null,
  insta: "【ドバイチョコレート｜DUBAI CHOCOLATE】 ヘーゼルナッツチョコ×ピスタチオ。カダイフの食感と苺ソースのアクセント贅沢チョコ揚げサンド Hazelnut chocolate & pistachio. Crunchy kataifi with strawberry sauceLuxury chocolate fried sandwich",
  name: 'ドバイチョコ', en: 'Dubai chocolate',
  serve: null, category: null, limited: false, stores: ['harajuku','kama'],
  video: 'vv-e8lpZxbc',
  yield: '1個分', kind: 'sweets', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['チョコクリーム', 'Chocolate cream', '約45', 'g'],
    ['カダイフミックス', 'Kataifi-pistachio mix', '約35', 'g'],
    ['ヌテラ', 'Nutella', '約30', 'g'],
    ['ピスタチオペースト', 'Pistachio paste', '約3', 'g'],
    ['いちごソース', 'Strawberry sauce', '約5', 'g'],
    ['ピスタチオクランチ', 'Pistachio crunch', '約2', 'g']
  ],
  sub: {
    title: 'カダイフミックス配合レシピ',
    ing: [
      ['揚げてクラッシュしたカダイフ', 'Deep-fried and crushed kataifi pastry', '350', 'g'],
      ['ピスタチオペースト', 'Pistachio paste', '140', 'g'],
      ['グラニュー糖', 'Granulated sugar', '35', 'g']
    ],
    note: 'カダイフは揚げると油をすってg数が増えるため、乾燥カダイフは280gで揚げる。280g→350gに変わる。'
  },
  steps: [
    { jp: 'カダイフを揚げ、細かくクラッシュする。そこにピスタチオペーストと砂糖を分量分加えて混ぜ合わせる',
      en: 'Deep-fry the kataifi pastry and crush it finely. Add the measured amount of pistachio paste and sugar, then mix well.', point: null },
    { jp: 'パンにチョコクリーム45gを詰め、その上に①のカダイフミックスを約35g詰める',
      en: 'Fill the bread with 45 g of chocolate cream, then add about 35 g of the kataifi-pistachio mixture on top.', point: null },
    { jp: 'その上からヌテラ約30gを塗り、さらにピスタチオペーストといちごソースをかける。最後にピスタチオクランチを縦に振りかけて完成',
      en: 'Spread about 30 g of Nutella on top, then drizzle pistachio paste and strawberry sauce. Finish by sprinkling pistachio crunch vertically over the top.', point: null }
  ],
  finish: { jp: 'カダイフミックスの上にヌテラが均一に塗られ、ピスタチオクランチが縦一列に振りかかっている',
            en: 'Nutella spread evenly over the kataifi mixture, with pistachio crunch scattered in a vertical line' },
}
,

/* ---------------------------------------------------------------- 抹茶ブリュレ */
{
  id: 'matcha-brulee', code: null, ver: null, issued: null,
  insta: "【浅草限定｜抹茶ブリュレ｜Matcha Brulee】 一番人気のブリュレを抹茶仕立てに。抹茶カスタード×抹茶ホイップのコク、香ばしい表面となめらかな口どけ Our best-selling brulee with matcha. Custard & whipped cream, caramelized finish. Asakusa exclusive✨",
  name: '抹茶ブリュレ', en: 'Matcha Brûlée',
  serve: null, category: null, limited: false, stores: ['asakusa'],
  video: '8emJIw6_b2k',
  yield: '1個分', kind: 'sweets', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['抹茶ホイップ', 'Matcha whipped cream', '60', 'g'],
    ['抹茶クリミビット', 'Matcha Cremyvit', '30', 'g'],
    ['砂糖', 'Sugar', '5', 'g']
  ],
  sub: {
    title: '抹茶カスタードクリーム 配合レシピ',
    ing: [
      ['カスタードパウダー', 'Custard powder', '350', 'g'],
      ['抹茶パウダー', 'Matcha powder', '30', 'g'],
      ['水', 'Water', '1', 'ℓ']
    ],
    note: null
  },
  steps: [
    { jp: '抹茶ホイップをパンの表面ギリギリまでつめる',
      en: 'Fill the bread with matcha whipped cream up to the very edge.', point: null },
    { jp: '抹茶カスタードクリームをホイップが見えなくなるまで塗る',
      en: 'Cover the whipped cream completely by spreading matcha custard cream over it.', point: null },
    { jp: 'グラニュー糖をまぶし、バーナーで焼き色が出るまで炙る',
      en: 'Sprinkle with granulated sugar and torch until golden brown.', point: null }
  ],
  finish: { jp: '表面のグラニュー糖が溶けて均一に焼き色がつき、縁に抹茶の緑が見えている',
            en: 'Granulated sugar melted to an even golden-brown surface, with the green matcha visible around the edge' },
},

/* ---------------------------------------------------------------- ローストビーフ */
{
  id: 'roast-beef', code: null, ver: null, issued: null,
  insta: "【ローストビーフ｜Roast Beef】\n香ばしく揚げたパンに、しっとりローストビーフを重ね🥩✨中央に濃厚卵黄🥚。特製ソース×ラディッシュソースで旨みキレよく、ポテサラ🥔がまろやか。満足感のある数量限定サンド✨\nTender roast beef 🥩 with rich yolk 🥚, sauces & creamy potato salad 🥔. Crispy, savory. Limited ✨",
  name: 'ローストビーフ', en: 'roast beef',
  serve: null, category: null, limited: false,
  yield: '1個分', kind: 'savory', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['ローストビーフ（60g）', 'Roast beef (60 g)', '5', '枚'],
    ['ポテトサラダ', 'Potato salad', '80', 'g'],
    ['サニーレタス', 'Green leaf lettuce', '1', '枚'],
    ['きみプチ', 'Kimi-Puchi (egg yolk sphere)', '1', '個'],
    ['ステーキソース', 'Steak sauce', '15', 'g'],
    ['ホワイトソース', 'White sauce', '10', 'g'],
    ['パセリ', 'Parsley', '0.2', 'g'],
    ['ブラックペッパー', 'Black pepper', '0.2', 'g'],
    ['ラディッシュパウダー', 'Radish powder', '1', 'g']
  ],
  steps: [
    { jp: 'パンの内側にステーキソースをかけ、レタスを横に入れてポテトサラダを詰める',
      en: 'Pour steak sauce on the inside of the bread, place lettuce sideways, and fill with potato salad.',
      point: { jp: '中央が山になるように盛る。', en: 'Shape the potato salad into a mound in the center.' } },
    { jp: 'その上からステーキソースをかけ、1枚目のローストビーフを丸く盛り付ける',
      en: 'Drizzle more steak sauce on top, then place the first slice of roast beef in a circular shape.',
      point: { jp: 'バラの形を意識する。', en: 'Aim for a rose shape.' } },
    { jp: '残りのローストビーフを半分に折り、バラ状に巻き付けていく（合計5枚使用）',
      en: 'Fold the remaining slices in half and wrap them around the first slice to form a rose shape (5 slices in total).', point: null },
    { jp: 'すべて巻き終えたらバーガー袋に入れ、ステーキソースを追加し、中心から右側にホワイトソースを立てるようにかける',
      en: 'Once all slices are wrapped, place the sandwich into a burger bag, add more steak sauce, and pour white sauce from the center toward the right side to create height.', point: null },
    { jp: '中心に「きみプチ」をのせ、パセリと黒胡椒をかけて完成',
      en: 'Place one "Kimi-Puchi" (egg yolk sphere) in the center and finish with parsley and black pepper.',
      point: { jp: 'いくら追加の場合は、スプーン1杯（約15g）を目安にのせる。', en: 'For customers adding salmon roe, use one spoonful (approx. 15 g) as a guideline.' } }
  ],
  finish: { jp: 'ローストビーフがバラの形に巻かれ、その中心にきみプチがのっている',
            en: 'The roast beef wrapped into a rose shape with the Kimi-Puchi set in the center' },
},

/* ---------------------------------------------------------------- はみ出るうなたま */
{
  id: 'unatama', code: null, ver: null, issued: null,
  insta: "【浅草・飛騨高山限定】はみ出る鰻玉が11月登場🍳 甘辛いタレで焼いた鰻に山椒をふりかけ、中には厚焼き玉子とタレご飯。ぜひご賞味ください。 Stacked Unagi + Egg. Only in Asakusa and Hida Takayama. ✨",
  name: 'はみ出るうなたま', en: 'Unagi & Tamago',
  serve: null, category: null, limited: false, stores: ['asakusa','hida'],
  video: 'cW5_FikGY74',
  yield: '1個分', kind: 'savory', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['鰻（1/8カット）', 'Unagi, 1/8 cut', '2', '切'],
    ['卵焼き', 'Japanese omelet (tamagoyaki)', '1', '個'],
    ['焼きおにぎり', 'Grilled rice ball', '1', '個'],
    ['蒲焼のタレ', 'Unagi sauce', '10', 'g']
  ],
  steps: [
    { jp: '卵焼きを16等分（約1cm）の幅でカットしておく',
      en: 'Cut the Japanese omelet (tamagoyaki) into 16 pieces, each about 1 cm wide.', point: null },
    { jp: 'パンの内側に鰻のタレをかける。冷凍の焼きおにぎりを電子レンジで温め、崩しながらパンにいれる',
      en: 'Drizzle unagi sauce on the inner side of the bread. Microwave the frozen grilled rice ball and break it apart while placing it on the bread.',
      point: { jp: 'おにぎりは、営業中は保温庫に保管しておく。', en: 'Keep the rice balls warm in a warmer during service.' } },
    { jp: 'ご飯部分にタレを少し（5g）かけ、カットした卵を1枚乗せる（常温でOK）、うなぎを2枚乗せる',
      en: 'Drizzle a small amount (5 g) of unagi sauce over the rice. Place one slice of the cut omelet (room temperature is fine), then add two slices of unagi.',
      point: { jp: 'うなぎは1/8カット。', en: 'Each unagi piece is a 1/8 cut.' } },
    { jp: 'うなぎをバーナーで少し焼き目がつくまで炙り、タレをかけて完成',
      en: 'Lightly sear the unagi with a kitchen torch until a slight char appears, then drizzle more unagi sauce to finish.', point: null }
  ],
  finish: { jp: 'うなぎ2枚に焼き目がつき、卵焼きとうなぎがパンから縦にはみ出している',
            en: 'Two seared unagi slices with light char, the omelet and unagi extending vertically beyond the bread' },
},

/* ---------------------------------------------------------------- 白身フライ */
{
  id: 'shiromi-fry', code: null, ver: null, issued: null,
  name: '白身フライ', en: 'Fried Fish & Tartar',
  serve: null, category: null, limited: false,
  yield: '1個分', kind: 'savory', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['白身フライ', 'Fried white-fish fillet', '1', '枚'],
    ['タマゴサラダ', 'Egg salad', '50', 'g'],
    ['サニーレタス', 'Green leaf lettuce', '1', '枚'],
    ['タルタルソース', 'Tartar sauce', '15', 'g']
  ],
  steps: [
    { jp: '揚げたパンにレタスを敷き、卵サラダを約50gのせる',
      en: 'Place lettuce on the fried bread and add about 50 g of egg salad.', point: null },
    { jp: '白身フライを斜めに半分に切り、断面が見える面と見えない面を交互に配置し、半分ほど卵サラダに刺す',
      en: 'Cut the white-fish fillet diagonally in half, arranging the pieces alternately — cut side up, then down — and press them halfway into the egg salad.', point: null },
    { jp: '白身フライの中心にタルタルソースをかけ、パセリを振りかけたら完成',
      en: 'Drizzle tartar sauce over the center of the fish, sprinkle with parsley, and it is ready to serve.', point: null }
  ],
  finish: { jp: '白身フライ2切れが断面を交互に向けて立ち、中心にタルタルソースがかかっている',
            en: 'Two fillet pieces standing with their cut sides facing alternately, tartar sauce over the center' },
},

/* ---------------------------------------------------------------- 天丼 */
{
  id: 'tendon', code: null, ver: null, issued: null,
  insta: "【浅草限定｜えび天とろ玉｜Shrimp Tempura & Runny Egg】 甘辛ダレご飯を揚げパンで包み、海老天と半熟卵。天丼の満足感を味わう贅沢サンド Crispy fried bread with sauced rice, shrimp tempura & runny egg. Asakusa exclusive✨",
  name: '天丼', en: 'TENDON',
  serve: null, category: null, limited: false,
  video: 'JRYjwQBDnTM',
  yield: '1個分', kind: 'savory', oldFormat: true,
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half piece)', null, null],
    ['海老天ぷら', 'Shrimp tempura', '1', '本'],
    ['焼きおにぎり', 'Grilled rice ball', '1', '個'],
    ['半熟卵', 'Soft-boiled egg', '1', '個'],
    ['獅子唐辛子', 'Shishito pepper', '1', '本'],
    ['刻みのり', 'Shredded nori', '2', 'g'],
    ['天丼タレ', 'Tendon sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンの内側にタレをかける。焼きおにぎりを1つ分入れ、タレを少しかける。この時に左側を少し凹ませておき、そこに海老天を乗せる',
      en: 'Drizzle sauce on the inside of the bread. Place one grilled rice ball inside, add a little more sauce, and make a small dent on the left side to place the shrimp tempura.', point: null },
    { jp: '空いた左側のスペースに半熟卵、獅子唐辛子をトッピングする',
      en: 'Add a soft-boiled egg and a shishito pepper in the remaining space.',
      point: { jp: '獅子唐辛子は爆発するため、穴を開けて素揚げにする。', en: 'Pierce the pepper before frying so it does not burst.' } },
    { jp: '天ぷらを中心にタレを回しかけ、卵に切り込みを入れて黄身が見えるようにする。海苔を乗せたら完成',
      en: 'Drizzle sauce over the tempura, cut the egg slightly so the yolk is visible, then top with nori to finish.', point: null }
  ],
  finish: { jp: '海老天と唐辛子が立ち、卵の黄身が見えていて、上に刻みのりがのっている',
            en: 'The shrimp tempura and pepper standing upright, the egg yolk visible, topped with shredded nori' },
},

/* ---------------------------------------------------------------- ハッピーイエローパイン（フィリピン限定・本部のみ表示） */
{
  id: 'happy-yellow-pine', code: null, ver: null, issued: null,
  insta: "【ハッピーイエローパイン｜Happy Yellow Pine】\nホイップとカットパインを重ね、マンゴーソースで仕上げた明るい黄色の揚げサンド🍍✨\nPineapple, cream & mango sauce🍍",
  name: 'ハッピーイエローパイン', en: 'Happy Yellow Pine',
  serve: 'Sweets 提供 / SERVE', category: '揚げサンド', limited: false,
  stores: ['philippines'],
  hqOnly: true,
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['マンゴーソース', 'Mango sauce', null, null],
    ['パイナップル', 'Pineapple', null, null],
    ['オリジナルホイップ', 'House-made whipped cream', null, null]
  ],
  steps: [
    { jp: 'ソース・パイン：パンの内側にマンゴーソースをかけ、パイナップルを1切れ入れる。',
      en: 'Base: Drizzle mango sauce on the cut side of the bread and place one slice of pineapple inside.',
      point: null },
    { jp: 'クリームを詰める：オリジナルホイップを詰める。',
      en: 'Cream: Fill with the house-made whipped cream.',
      point: null },
    { jp: 'パインを並べる：約1cm幅にカットしたパインを、写真のようにサンドの中心に3つ並べる。',
      en: 'Pineapple: Arrange three 1-cm-wide pineapple pieces in the center of the sandwich as shown in the photo.',
      point: null },
    { jp: 'ソースをかける：最後にマンゴーソースをかけて完成。',
      en: 'Sauce: Finish with a drizzle of mango sauce.',
      point: null }
  ]
},

/* ---------------------------------------------------------------- ラミントン（オーストラリア限定・本部のみ表示） */
{
  id: 'lamington', code: null, ver: null, issued: null,
  insta: "【ラミントン｜Lamington】\nヌテラとココナッツをまとわせ、いちごとみかんソースを重ねた揚げサンド🍓🥥\nNutella, coconut & strawberries✨",
  name: 'ラミントン', en: 'Lamington',
  serve: 'Sweets 提供 / SERVE', category: '揚げサンド', limited: false,
  stores: ['australia'],
  hqOnly: true,
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['ラズベリーソース', 'Raspberry sauce', null, null],
    ['ホイップ', 'Whipped cream', null, null],
    ['ヌテラ', 'Nutella', null, null],
    ['ココナッツパウダー', 'Coconut powder', null, null],
    ['いちご（スライス）', 'Strawberries (sliced)', '3', '個'],
    ['みかんソース', 'Mandarin orange sauce', null, null]
  ],
  steps: [
    { jp: 'ソース：切ったパンの内側にラズベリーソースをかける。',
      en: 'Sauce: Spread raspberry sauce inside the sliced bread.',
      point: null },
    { jp: 'クリーム・ヌテラ：ホイップを詰め、パンの外側にヌテラを塗り、ココナッツパウダーをまぶす。',
      en: 'Coat: Fill with whipped cream, spread Nutella on the outside of the bread, and sprinkle with coconut powder.',
      point: null },
    { jp: 'いちご：スライスしたいちごを3個のせ、上からココナッツパウダーをかける。',
      en: 'Strawberries: Place three slices of strawberry on top and sprinkle more coconut powder.',
      point: null },
    { jp: 'ソースをかける：最後にみかんソースをかけて完成。',
      en: 'Sauce: Finally, drizzle with mandarin orange sauce to finish.',
      point: null }
  ]
},

/* ---------------------------------------------------------------- ガパオ（バンコク限定・本部のみ表示） */
{
  id: 'pad-kra-pao', code: null, ver: null, issued: null,
  insta: "【バンコク限定｜ガパオ｜Pad Kra Pao】\nガパオソースをからめた鶏豚パティに、半熟卵と赤唐辛子を添えたタイの味の揚げサンド🌶️🍳\nPad Kra Pao patty & soft-boiled egg🌶️",
  name: 'ガパオ', en: 'Pad Kra Pao',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  stores: ['bangkok'],
  hqOnly: true,
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン', 'Fried bread', '1/2', '個'],
    ['レタス（1枚）', 'Lettuce (1 pc.)', '20', 'g'],
    ['パティ（鶏・豚の合挽き）', 'Patty (chicken and pork blend)', '1', '個'],
    ['半熟卵', 'Soft-boiled egg', '1', '個'],
    ['ガパオソース', 'Pad Kra Pao sauce', '30', 'g'],
    ['赤唐辛子スライス（2枚）', 'Sliced red Jinda chilies (2 pc.)', '1', 'g']
  ],
  steps: [
    { jp: 'レタス：レタスをきれいに敷く。',
      en: 'Lettuce: Arrange the lettuce neatly.',
      point: null },
    { jp: 'パティ：パティを半分にカットし、両方の断面にガパオソースを均一に塗る。断面を下にして、2つをパンの中にきれいに入れる。',
      en: 'Patty: Cut the hamburger patty in half. Spread Pad Kra Pao Sauce evenly over both cut surfaces, then place the two halves neatly inside the bread, with the cut sides facing down.',
      point: null },
    { jp: 'ソース：パティの上からガパオソースを均一にかける。',
      en: 'Sauce: Drizzle Pad Kra Pao Sauce evenly over the top of the hamburger patty.',
      point: null },
    { jp: '卵・唐辛子：パティの横に半熟卵をのせ、赤唐辛子スライスを飾る。',
      en: 'Egg & chili: Place the soft-boiled egg beside the hamburger patty, then garnish with sliced red Jinda chilies.',
      point: null },
    { jp: '提供：Age.3の紙袋に入れ、全体の見た目を確認してすぐに提供する。',
      en: 'Serve: Place the bread in an Age.3 paper bag. Check the overall presentation and serve immediately.',
      point: null }
  ]
},

/* ---------------------------------------------------------------- AS-TAL タイティー抹茶ブリュレ（タイ限定・本部のみ表示） */
{
  id: 'thaitea-matcha-brulee', code: 'AS-TAL', ver: '1.0', issued: '2026.07',
  insta: "【タイ限定｜タイティー抹茶ブリュレ｜Thai Tea Matcha Brûlée】\n抹茶とタイティーの2色をバーナーで香ばしく仕上げた、カスタードホイップのブリュレ揚げサンド🍵✨\nMatcha & Thai tea brûlée🌸",
  name: 'タイティー抹茶ブリュレ', en: 'Thai Tea Matcha Brûlée',
  serve: 'Sweets 提供 / SERVE', category: '揚げサンド', limited: false,
  stores: ['thailand'],
  hqOnly: true,
  video: 'fb3m40V5IWw',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['タイティーカスタードホイップ', 'Thai tea custard whipped cream', '60', 'g'],
    ['抹茶クリミビット', 'Matcha Kurimibit', '15', 'g'],
    ['タイティークリミビット', 'Thai tea Kurimibit', '15', 'g'],
    ['グラニュー糖（表面用）', 'Granulated sugar (for surface)', '5', 'g'],
    ['抹茶パウダー（抹茶側のみ）', 'Matcha powder (matcha half only)', '0.5', 'g'],
    ['食用花', 'Edible flower', '1', '輪']
  ],
  steps: [
    { jp: '揚げたパンにタイティーカスタードホイップを詰める。',
      en: 'Fill the fried bread with Thai tea custard whipped cream.',
      point: null },
    { jp: '縦半分の片側に抹茶クリミビット15gを塗る。',
      en: 'Spread 15g matcha Kurimibit on one vertical half.',
      point: { jp: 'きれいに半分になるよう中央の境界線を意識する。ムラなく覆う（薄い部分を作らない）。薄いと下のクリームに熱が伝わって溶け出す。', en: 'Keep a clean center line for a neat half. Cover evenly — no thin spots; thin areas let heat reach the cream below and melt it.' } },
    { jp: 'もう片側にタイティークリミビット15gを塗り、2色に仕上げる。',
      en: 'Spread 15g Thai tea Kurimibit on the other half to complete the two colors.',
      point: { jp: '同じく境界線をまっすぐに、ムラなく覆う。', en: 'Again keep the center line straight and cover evenly.' } },
    { jp: '表面にグラニュー糖をまぶす。',
      en: 'Coat the surface with granulated sugar.',
      point: null },
    { jp: 'バーナーで全体をあぶり、焦げ目をつける。',
      en: 'Torch the whole surface with a burner until golden.',
      point: { jp: '全体がきつね色になるまで、バーナーであぶる。', en: 'Heat with a burner until golden all over.' } },
    { jp: '抹茶側の半分にだけ抹茶パウダーをかけ、食用花を中央に乗せて完成。',
      en: 'Dust matcha powder only on the matcha half, then place an edible flower in the center to finish.',
      point: { jp: '抹茶側だけにかけ、タイティー側に混ざらないように。2色が明確に分かれるように。', en: 'Dust only the matcha side, not crossing into the Thai tea side, so the two colors stay distinct.' } }
  ],
  finish: { jp: '表面がきつね色で、2色（抹茶／タイティー）がきれいに半分に分かれ、中央に花が乗っている',
            en: 'Crisp golden surface split cleanly in two colors (matcha / Thai tea); flower centered' }
},

/* ---------------------------------------------------------------- AS-01 */
{
  id: 'as-01', code: 'AS-01', ver: '1.0', issued: '2026.05',
  insta: "【ホイップ｜Whip Cream】\nオリジナルの低糖質生ホイップクリームを使用、罪悪感なく楽しめる✨ふわっと軽い口どけはクリーム好き必見🤍Age.3自慢のシンプルで上質な美味しさをぜひ😌 Made with our original low-sugar fresh whipped cream. Light, smooth, and melt-in-your-mouth. Enjoy Age.3’s refined taste ✨",
  name: 'ホイップ', en: 'Whipped Cream',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: '5KbSGnsnXVw',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '60', 'g']
  ],
  steps: [
    { jp: 'パンにクリーム（約60g）を詰めて、表面を綺麗にならす。',
      en: 'Fill the bread with cream (about 60g) and smooth out the surface evenly.',
      point: { jp: 'パンの外側（側面）にクリームがつかないようにする。', en: 'Keep cream off the outer sides of the bread.' } }
  ],
  finish: { jp: '側面が汚れず、断面が真っ白',
            en: 'Sides clean, cross-section pure white' }
},
/* ---------------------------------------------------------------- AS-02 */
{
  id: 'as-02', code: 'AS-02', ver: '1.0', issued: '2026.05',
  insta: "【ジャムいちご｜Jam Strawberry】\nいちごジャムとAge.3特製の低糖質ホイップクリームの相性は抜群🍓やさしい甘さが広がる、何度でも食べたくなる定番の美味しさ🤍可愛らしい色合いで、お子さまにも人気です😊🍓\nStrawberry jam paired with Age.3’s low-sugar whipped cream🍓\nA gently sweet, classic flavor loved by all ages🤍",
  name: 'ジャムいちご', en: 'Strawberry Jam',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'Ns69FoVChcE',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['いちご（ハート型カット）', 'Strawberry, heart-cut', '3〜4', '枚'],
    ['いちごジャム', 'Strawberry jam', '15', 'g']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'いちごをハート型にカットし、3〜4枚を等間隔に縦に並べる。',
      en: 'Cut strawberries into heart shapes and arrange 3–4 vertically, evenly spaced.',
      point: { jp: 'ハートの向きと間隔をそろえる。断面が正面を向くように置く。', en: 'Align the heart shapes and spacing; face the cut sides forward.' } },
    { jp: 'いちごジャム（15g）をかけて完成。',
      en: 'Top with strawberry jam (15g) to finish.',
      point: { jp: 'いちごの上を中心に置く。赤が見えるように残す。', en: 'Place mainly over the strawberries; keep the red visible.' } }
  ],
  finish: { jp: 'いちごが等間隔に見え、ソースが全体にかかっている',
            en: 'Strawberries evenly spaced, sauce covering the whole top' }
},
/* ---------------------------------------------------------------- AS-03 */
{
  id: 'as-03', code: 'AS-03', ver: '1.0', issued: '2026.05',
  insta: "【チョコいちご｜Chocolate Strawberry】\nチョコのコクのある甘さと、いちごのほどよい酸味が好相性🍫🍓Age.3特製の低糖質ホイップクリームが重なった、バランスの良い一品🤍写真映えも抜群で人気のフレーバー✨ Rich chocolate sweetness and fresh strawberry tartness meet Age.3’s low-sugar whipped cream.",
  name: 'チョコいちご', en: 'Chocolate Strawberry',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'UeysOhYzCTQ',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['いちご（ハート型カット）', 'Strawberry, heart-cut', '3〜4', '枚'],
    ['チョコソース', 'Chocolate sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'いちごをハート型にカットし、3〜4枚を等間隔に縦に並べる。',
      en: 'Cut strawberries into heart shapes and arrange 3–4 vertically, evenly spaced.',
      point: { jp: 'ハートの向きと間隔をそろえる。断面が正面を向くように置く。', en: 'Align the heart shapes and spacing; face the cut sides forward.' } },
    { jp: 'チョコソース（15g）をかけて完成。',
      en: 'Drizzle with chocolate sauce (15g) to finish.',
      point: { jp: '全体に細く線状にかける。いちごの赤が見えるように残す。', en: 'Drizzle in thin lines; keep the red of the strawberries visible.' } }
  ],
  finish: { jp: 'いちごが等間隔に見え、チョコが全体にかかっている',
            en: 'Strawberries evenly spaced, chocolate covering the whole top' }
},
/* ---------------------------------------------------------------- AS-04 */
{
  id: 'as-04', code: 'AS-04', ver: '1.0', issued: '2026.05',
  insta: "【チョコバナナ｜Chocolate Banana】\nチョコレートの甘さとバナナのやさしい風味に、\nAge.3特製の低糖質ホイップクリームを合わせた王道の組み合わせ🍫🍌\nお子さまから大人まで愛される定番の美味しさです😊🤍\nChocolate and banana paired with Age.3’s low-sugar whipped cream🍫🍌\nA classic flavor loved by all ages🤍",
  name: 'チョコバナナ', en: 'Chocolate Banana',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'iJve4PPseTQ',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['バナナ（輪切り1cm幅）', 'Banana, sliced 1cm thick', '3', '枚'],
    ['チョコソース', 'Chocolate sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'バナナを1cm幅の輪切りにし、3枚を等間隔に縦に並べる。',
      en: 'Slice the banana into 1cm-thick rounds and arrange three vertically, evenly spaced.',
      point: { jp: '間隔をそろえる。切り口が正面を向くように置く。', en: 'Keep the spacing even; face the cut sides forward.' } },
    { jp: 'チョコソース（15g）をかけて完成。',
      en: 'Drizzle with chocolate sauce (15g) to finish.',
      point: { jp: '全体に細く線状にかける。バナナの黄が見えるように残す。', en: 'Drizzle in thin lines; keep the yellow of the banana visible.' } }
  ],
  finish: { jp: 'バナナが等間隔に見え、チョコが全体にかかっている',
            en: 'Banana evenly spaced, chocolate covering the whole top' }
},
/* ---------------------------------------------------------------- AS-05 */
{
  id: 'as-05', code: 'AS-05', ver: '1.0', issued: '2026.06',
  insta: "【生みかん｜Mandarin】\nホイップがみかんの爽やかな酸味を引き立て、後味すっきり🍊🤍\n甘さ控えめで、食べ歩きにもおすすめです🚶‍♀️🍊\nWhipped cream highlights mandarin’s fresh tang🍊\nLight, subtly sweet, perfect to-go🤍",
  name: '生みかん', en: 'Mandarin Orange',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'dzZBsbHGFe8',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['みかん（シロップ漬・房）', 'Mandarin segments (in syrup)', '7', '房'],
    ['みかんソース', 'Mandarin sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'みかん（7房）を等間隔に縦に並べる。',
      en: 'Arrange 7 mandarin segments vertically, evenly spaced.',
      point: { jp: '向きと間隔をそろえる。断面が正面を向くように置く。水気を切ってから乗せる。', en: 'Align the direction and spacing; face the cut sides forward. Drain well before placing.' } },
    { jp: 'みかんソース（15g）をかけて完成。',
      en: 'Drizzle with mandarin sauce (15g) to finish.',
      point: { jp: '全体に細く線状にかける。みかんのオレンジが見えるように残す。', en: 'Drizzle in thin lines; keep the orange of the mandarin visible.' } }
  ],
  finish: { jp: 'みかんが等間隔に見え、ソースが全体にかかっている',
            en: 'Mandarin evenly spaced, sauce covering the whole top' }
},
/* ---------------------------------------------------------------- AS-06 */
{
  id: 'as-06', code: 'AS-06', ver: '1.0', issued: '2026.05',
  insta: "【ブルーベリー｜Blueberry】\nジューシーなブルーベリーの甘酸っぱさが広がる、デザート感たっぷりの一品🫐✨ホイップクリームと重なり、フルーティーで華やかな味わいを楽しめます🤍🍰 The juicy sweet-tart flavor of blueberries pairs with whipped cream for a fruity, elegant dessert-like taste🫐✨",
  name: 'ブルーベリー', en: 'Blueberry',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'JM-6D4z8yHY',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['ブルーベリー', 'Blueberry', '15', 'g'],
    ['ブルーベリーソース', 'Blueberry sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'ブルーベリーを約15g、中央に寄せて乗せる。',
      en: 'Place about 15g of blueberries, gathered in the center.',
      point: { jp: '乗せる前にブルーベリーにソースを少し混ぜ、まとわせておく。', en: 'Before placing, toss the blueberries with a little sauce to coat them.' } },
    { jp: 'ブルーベリーソース（15g）をかけて完成。',
      en: 'Drizzle with blueberry sauce (15g) to finish.',
      point: { jp: '全体に行き渡らせる。粒が見えるように残す。', en: 'Spread over the whole top; keep the berries visible.' } }
  ],
  finish: { jp: 'ブルーベリーが中央にまとまり、ソースが全体にかかっている',
            en: 'Blueberries gathered in the center, sauce covering the whole top' }
},
/* ---------------------------------------------------------------- AS-07 */
{
  id: 'as-07', code: 'AS-07', ver: '1.0', issued: '2026.05',
  insta: "【マンゴー｜Mango】\nとろける甘さと濃厚なコクが広がる南国気分の揚げサンド🥭✨完熟マンゴーの果肉とマンゴーソースを贅沢に使い、ふんわりホイップと合わせました🤍 A tropical fried sandwich made with juicy ripe mango and smooth sauce, paired with light whipped cream. Enjoy the rich sweetness🥭✨",
  name: 'マンゴー', en: 'Mango',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'RHfPDzh966o',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['冷凍マンゴー（カット済 1.5cm角）※海外はフレッシュ可', 'Frozen cut mango, 1.5cm/ fresh OK overseas', '3', '個'],
    ['マンゴーソース', 'Mango sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: '半解凍のマンゴーを3個、等間隔に縦に並べる。',
      en: 'Arrange three half-thawed mango cubes vertically, evenly spaced.',
      point: { jp: '解凍しすぎない（ドロドロになる）。半解凍をキープ。乗せる前にソースをまとわせる。', en: 'Do not over-thaw (turns mushy); keep it half-thawed. Toss with a little sauce before placing.' } },
    { jp: 'マンゴーソース（15g）をかけて完成。',
      en: 'Drizzle with mango sauce (15g) to finish.',
      point: { jp: '全体に行き渡らせる。マンゴーが見えるように残す。', en: 'Spread over the whole top; keep the mango visible.' } }
  ],
  finish: { jp: 'マンゴーが等間隔に見え、ソースが全体にかかっている',
            en: 'Mango evenly spaced, sauce covering the whole top' }
},
/* ------------------------------------------------------------------ AS-08 */
{
  id: 'as-08-hokkaido', code: 'AS-08', ver: '2.0', issued: '2026.08',
  insta: "【北海道あんバター｜Hokkaido Anko & Butter】🫘🧈\n北海道産小豆100％のあんこ×バター。甘さと塩味が絶妙✨\nAnko (sweet red bean paste) made with 100% Hokkaido azuki & rich butter✨",
  name: '北海道あんバター', en: 'Hokkaido Anko & Butter',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'KNrWLIq5Ad8',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['北海道あんこ', 'Hokkaido red bean paste', '50', 'g'],
    ['バター（1/2カット）', 'Butter (half-cut pieces)', '3', '個'],
    ['塩', 'Salt', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにホイップ（80g）を詰め、表面を平らにならす。',
      en: 'Fill the fried bread with whipped cream (80g) and level the surface.',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: '北海道あんこ（50g）を平らに広げて乗せる。',
      en: 'Spread Hokkaido red bean paste (50g) flat on top.',
      point: { jp: '縁に白いホイップが見える幅を必ず残す。全面を覆わない。', en: 'Always leave white cream showing around the edge; do not cover the whole surface.' } },
    { jp: '1/2カットのバター3個を、菱形の向きで縦一列に並べる。',
      en: 'Set 3 half-cut butter pieces in a vertical line, turned diamond-wise.',
      point: { jp: '必ずあんこの上に置く。ホイップの上に直接置くと、炙った時にクリームが溶ける。', en: 'Always place on the bean paste — butter set on cream will melt the cream when torched.' } },
    { jp: 'バター部分だけをバーナーで炙り、少し溶かす。',
      en: 'Torch only the butter until it just starts to melt.',
      point: { jp: '遠火で角が丸くなる程度まで。溶かし切らない。', en: 'Torch from a distance until the corners round off; do not melt it fully.' } },
    { jp: '塩（0.2g）を全体にふりかけて完成。',
      en: 'Sprinkle salt (0.2g) over the whole surface to finish.',
      point: { jp: '全体に薄く散らす。1か所に固めない。', en: 'Scatter thinly over the whole piece; do not concentrate it in one spot.' } }
  ],
  finish: { jp: 'あんこの縁に白いホイップが見え、菱形のバター3個が縦に並んで表面が少し溶けている',
            en: 'White cream visible around the bean paste; 3 diamond-set butter pieces in a line, lightly melted' },
},

/* ---------------------------------------------------------------- AS-09 */
{
  id: 'as-09', code: 'AS-09', ver: '1.0', issued: '2026.05',
  insta: "【キャラメルビスケット｜Caramel Biscuit】\n軽やかな低糖質クリームにサクサクのキャラメルビスケット🍪濃厚なキャラメルソースで香ばしく甘いデザート揚げサンド🤍 Light low-sugar cream layered with crunchy caramel biscuit and rich caramel sauce. Sweet & toasty.",
  name: 'キャラメルビスケット', en: 'Caramel Biscuit',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'D3qcH5gK0Mo',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['キャラメルクランチ', 'Caramel crunch', '5', 'g'],
    ['キャラメルソース', 'Caramel sauce', '15', 'g'],
    ['ロータスビスケット', 'Lotus biscuit', '1', '枚']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: '容器にキャラメルクランチ（5g）を入れ、クリーム面を押し当ててまぶす。',
      en: 'Put caramel crunch (5g) in a container; press the cream side onto it to coat.',
      point: { jp: 'クリーム面全体に均一につける。押しつけすぎない。', en: 'Coat the whole cream surface evenly; do not press too hard.' } },
    { jp: 'キャラメルソース（15g）をかける。',
      en: 'Drizzle caramel sauce (15g) on top.',
      point: { jp: '全体にかける。クランチが見える程度に残す。', en: 'Drizzle over the whole top; keep some crunch visible.' } },
    { jp: 'ロータスビスケットを半分に折り、V字に挿して完成。',
      en: 'Snap the Lotus biscuit in half and insert it in a V shape to finish.',
      point: { jp: 'クリームに挿して立てる。倒れない深さまで。', en: 'Insert into the cream to stand; deep enough not to fall.' } }
  ],
  finish: { jp: 'クリーム面にクランチが均一につき、ビスケットがV字に立っている',
            en: 'Crunch evenly coats the cream, biscuit standing in a V shape' }
},
/* ---------------------------------------------------------------- AS-10 */
{
  id: 'as-10', code: 'AS-10', ver: '1.1', issued: '2026.08',
  insta: "【モンブラン｜Mont Blanc】\n濃厚なマロンクリームと軽やかなホイップが重なり、栗本来のやさしい甘さとコクを楽しめる贅沢な揚げサンド🌰✨重たすぎず、満足感のある大人のご褒美スイーツです😌🍰 A rich chestnut cream paired with light whipped cream. Elegant, satisfying, yet pleasantly light.",
  name: 'モンブラン', en: 'Chestnut Cream',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'U-IJwKHStu8',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['モンブランクリーム', 'Mont Blanc cream', '20', 'g'],
    ['栗', 'Chestnut', '1', '個']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'モンブランクリーム（20g）を円を描くように絞る。',
      en: 'Pipe the Mont Blanc cream (20g) in a circular motion.',
      point: { jp: '白い部分が見えないように覆う。線が1本1本しっかり形に残るように絞る。', en: 'Cover so no white shows. Pipe so each strand keeps its distinct shape.' } },
    { jp: '栗を真ん中に乗せて完成。',
      en: 'Place a chestnut in the center to finish.',
      point: null }
  ],
  finish: { jp: '白い部分が見えず、クリームの線が形を保ち、栗が中央にある',
            en: 'No white showing, piped strands hold their shape, chestnut centered' }
},
/* ---------------------------------------------------------------- AS-11 */
{
  id: 'as-11', code: 'AS-11', ver: '1.0', issued: '2026.06',
  insta: "【クレームブリュレ｜Creme Brulee】\n世界全店舗で人気No.1✨🌍パリッと香ばしいカラメルの中から、とろけるカスタードが広がる極上の一品🍮✨濃厚な甘さとバニラの香りに心まで満たされるひととき🤍😌 Our No.1 item worldwide. Crack the caramel top to reveal silky custard with rich sweetness and vanilla aroma.",
  name: 'クレームブリュレ', en: 'Crème Brûlée',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'o5Zo9rgEcbk',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread', '1/2', '個'],
    ['カスタードホイップ', 'Custard whipped cream', '60', 'g'],
    ['クリミビット', 'Kurimibit', '30', 'g'],
    ['グラニュー糖（表面用）', 'Granulated sugar (for surface)', '5', 'g']
  ],
  steps: [
    { jp: '揚げたパンにカスタードホイップを詰める。',
      en: 'Put custard whipped cream inside the fried bread.',
      point: null },
    { jp: 'その上にクリミビットを塗る。',
      en: 'Spread Kurimibit on top.',
      point: { jp: 'クリミビット30gをムラなく覆う（薄い部分を作らない）。薄いと下のクリームに熱が伝わって溶け出す。', en: 'Cover evenly with 30g of Kurimibit — no thin spots. Thin areas let heat reach the cream below and melt it.' } },
    { jp: '表面にグラニュー糖をつけ1分放置し、グラニュー糖が満遍なくついたら炙る。',
      en: 'Coat the surface with granulated sugar and leave for 1 minute; once the sugar has settled evenly, torch it.',
      point: { jp: '全体がきつね色になるまで、バーナーであぶる。', en: 'Heat with a burner until golden all over.' } }
  ],
  finish: { jp: '表面はパリッと全体がきつね色／クリミビットが全面を覆い下のクリームが透',
            en: 'Crisp golden surface; Kurimibit covers fully, cream not showing through' }
},
/* ---------------------------------------------------------------- AS-12 */
{
  id: 'as-12', code: 'AS-12', ver: '1.0', issued: '2026.06',
  insta: "【大学芋｜Candied Sweet Potatoes】\n日本生まれの伝統菓子・大学芋🍠\n蜜をまとったさつまいもに、芋クリームとホイップを重ねました。\nやさしい甘さを楽しめる和スイーツ揚げサンドです🤍\nDaigaku-imo, a traditional Japanese sweet🍠\nGlazed sweet potatoes with sweet potato cream and whipped cream🤍",
  name: '大学芋', en: 'Candied Sweet Potato',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: '3XJWZkX2J1k',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['芋クリーム', 'Sweet potato cream', '10', 'g'],
    ['大学芋（ピース）', 'Candied sweet potato pieces', '7', '個']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: '芋クリーム（10g）をクリームの中央に1本線を引くようにかける。',
      en: 'Pipe the sweet potato cream (10g) in a single line down the center of the cream.',
      point: null },
    { jp: '大学芋を下に6個・上に1個乗せるように盛り付けて完成。',
      en: 'Arrange the candied sweet potato — 6 on the bottom, 1 on top — to finish.',
      point: null }
  ],
  finish: { jp: '中央に芋クリームの線が見え、大学芋が下6個・上1個に盛られている',
            en: 'Center cream line visible; 6 pieces below and 1 on top' }
},
/* ---------------------------------------------------------------- AS-13 */
{
  id: 'as-13', code: 'AS-13', ver: '1.0', issued: '2026.06',
  insta: "【黒蜜きなこ｜Kuromitsu Kinako】\n黒砂糖から作る黒蜜と、焙煎大豆のきなこを使った日本ならではの和スイーツ🍯🇯🇵コク深い甘さと香ばしさを、なめらかなホイップと合わせた上品な揚げサンド🤍😌 Kuromitsu and kinako, classic Japanese flavors, are paired with smooth whipped cream for a refined dessert sandwich.",
  name: '黒蜜きなこ', en: 'Kuromitsu Kinako',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'NqhisK4REjc',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['きなこ', 'Kinako (roasted soybean flour)', '5', 'g'],
    ['黒蜜', 'Kuromitsu (brown sugar syrup)', '15', 'g']
  ],
  steps: [
    { jp: 'パンにクリーム（約80g）を詰める。',
      en: 'Fill the bread with cream (about 80g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'クリームの上に黒蜜（15g）をかける。',
      en: 'Drizzle kuromitsu (15g) over the cream.',
      point: null },
    { jp: 'その上にきなこ（5g）をかけて完成。',
      en: 'Dust kinako (5g) on top to finish.',
      point: { jp: '必ず黒蜜が先、きなこが後。順番が逆だときなこが黒蜜を弾いてのらない。', en: 'Always kuromitsu first, kinako second. Reversed, the kinako is repelled and will not stick.' } }
  ],
  finish: { jp: '黒蜜が見え、きなこが全体にかかっている',
            en: 'Kuromitsu visible, kinako dusted all over' }
},
/* ---------------------------------------------------------------- AS-14 */
{
  id: 'as-14', code: 'AS-14', ver: '1.0', issued: '2026.06',
  insta: "【黒蜜たっぷりきなこ｜Kuromitsu Extra Kinako】\n黒蜜×きなこを“きなこ増し”で贅沢に✨香ばしいきなこと黒蜜のコクが、なめらかホイップと好相性🤍きなこ好きのための和スイーツ揚げサンド🇯🇵 Extra kinako with rich kuromitsu and smooth whipped cream. For kinako lovers.",
  name: '黒蜜たっぷりきな粉', en: 'Kuromitsu Extra Kinako',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'OoP6B2a_kzs',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ホイップ', 'Whipped cream', '80', 'g'],
    ['きなこ', 'Kinako (roasted soybean flour)', '20', 'g'],
    ['黒蜜', 'Kuromitsu (brown sugar syrup)', '30', 'g']
  ],
  steps: [
    { jp: 'パンにホイップ（約80g）を詰める。',
      en: 'Fill the bread with whipped cream (about 80g).',
      point: { jp: '側面につけない。表面は平らにならす。', en: 'Keep cream off the sides; smooth the surface flat.' } },
    { jp: 'クリームの上に黒蜜をかける（1回目）。',
      en: 'Drizzle kuromitsu over the cream (1st time).',
      point: null },
    { jp: 'バーガー袋にサンドを入れ、きなこ（20g）を大量にかける。',
      en: 'Put the sandwich in a burger bag and coat generously with kinako (20g).',
      point: { jp: '袋の中で全体にたっぷりまぶす。これがエクストラの特徴。', en: 'Coat thoroughly inside the bag — this generous amount is what makes it "Extra".' } },
    { jp: 'その上からもう一度黒蜜をかけて完成（2回目）。',
      en: 'Drizzle kuromitsu once more on top to finish (2nd time).',
      point: null }
  ],
  finish: { jp: 'きなこがたっぷり全体を覆い、黒蜜が2回かかっている',
            en: 'Generously coated with kinako; kuromitsu drizzled twice' }
},
/* ---------------------------------------------------------------- AS-15 */
{
  id: 'as-15', code: 'AS-15', ver: '1.0', issued: '2026.06',
  insta: "【チョコベリーナッツ｜Chocolate Berry Nuts】\n金粉をあしらった高級感のある揚げサンド✨ ラズベリーのほどよい酸味がチョコの味わいを引き立てます🍫🍓ヘーゼルナッツチョコのやさしい甘さで、お子さまにも人気😊🤍\nLuxurious fried sandwich with chocolate and raspberries🍫🍓 Mildly sweet and enjoyed by all ages🤍",
  name: 'チョコベリーナッツ', en: 'Chocolate Cream Berry Nuts',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'cnRocqhA9j0',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['チョコホイップ', 'Chocolate whipped cream', '90', 'g'],
    ['いちご（ハート型カット）', 'Strawberry, heart-cut', '3〜4', '枚'],
    ['ナッツ', 'Nuts', '5', 'g'],
    ['ココアパウダー', 'Cocoa powder', '1', 'g'],
    ['ラズベリーソース', 'Raspberry sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンにチョコホイップ（約90g）を詰める。',
      en: 'Fill the bread with chocolate whipped cream (about 90g).',
      point: { jp: '側面につけない。表面は平らにならす。', en: 'Keep cream off the sides; smooth the surface flat.' } },
    { jp: 'ナッツ（5g）を全体にトッピングする。',
      en: 'Top with nuts (5g) all over.',
      point: null },
    { jp: 'ココアパウダー（1g）を全体に薄くかける。',
      en: 'Dust cocoa powder (1g) lightly over the whole surface.',
      point: { jp: 'かけすぎない。下のクリームが少し見えるくらい。かけすぎるとソースを弾く。', en: 'Do not over-dust — let some cream show through. Too much repels the sauce.' } },
    { jp: 'いちご（ハート型3〜4枚）を縦に並べる。',
      en: 'Arrange heart-cut strawberries (3–4 pcs) vertically.',
      point: null },
    { jp: 'ラズベリーソース（15g）をかけて完成。',
      en: 'Drizzle raspberry sauce (15g) to finish.',
      point: null }
  ],
  finish: { jp: 'ココアが薄くかかり（かかりすぎず下のクリームが少し見える）、ハートいち',
            en: 'Cocoa lightly dusted (not too much, cream slightly visible); 3–4 heart strawberries in a line; sauce drizzled' }
},
/* ---------------------------------------------------------------- AS-16 */
{
  id: 'as-16', code: 'AS-16', ver: '1.0', issued: '2026.06',
  insta: "【チョコクリームいちご｜Chocolate Cream Strawberry】\n濃厚なチョコレートホイップと、みずみずしいいちごを合わせた王道の揚げサンドです🍫🍓\nA classic fried sandwich with rich chocolate whipped cream and juicy strawberries, perfectly balanced in every bite.",
  name: 'チョコクリームいちご', en: 'Chocolate Cream Strawberry',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'o-UvWqqhEVk',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['チョコホイップ', 'Chocolate whipped cream', '90', 'g'],
    ['いちご（ハート型カット）', 'Strawberry, heart-cut', '3〜4', '枚'],
    ['チョコソース', 'Chocolate sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンにチョコホイップ（約90g）を詰める。',
      en: 'Fill the bread with chocolate whipped cream (about 90g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'いちごをハート型にカットし、3〜4枚を等間隔に縦に並べる。',
      en: 'Cut strawberries into heart shapes and arrange 3–4 vertically, evenly spaced.',
      point: { jp: 'ハートの向きと間隔をそろえる。断面が正面を向くように置く。', en: 'Align the heart shapes and spacing; face the cut sides forward.' } },
    { jp: 'チョコソース（15g）をかけて完成。',
      en: 'Drizzle chocolate sauce (15g) to finish.',
      point: { jp: '全体に細く線状にかける。いちごの赤が見えるように残す。', en: 'Drizzle in thin lines; keep the red of the strawberries visible.' } }
  ],
  finish: { jp: 'いちごが等間隔に見え、チョコが全体にかかっている',
            en: 'Strawberries evenly spaced, chocolate covering the whole top' }
},
/* ---------------------------------------------------------------- AS-17 */
{
  id: 'as-17', code: 'AS-17', ver: '1.0', issued: '2026.06',
  insta: "【チョコレートクリームバナナ｜Chocolate Cream Banana】\nコクのあるチョコレートホイップが、バナナの自然な甘さを引き立てる王道の揚げサンドです🍫🍌\nA classic fried sandwich where rich chocolate whipped cream enhances the natural sweetness of banana.",
  name: 'チョコクリームバナナ', en: 'Chocolate Cream Banana',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'UVoDjAkzws4',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['チョコホイップ', 'Chocolate whipped cream', '90', 'g'],
    ['バナナ（輪切り1cm幅）', 'Banana, sliced 1cm thick', '3', '枚'],
    ['チョコソース', 'Chocolate sauce', '15', 'g']
  ],
  steps: [
    { jp: 'パンにチョコホイップ（約90g）を詰める。',
      en: 'Fill the bread with chocolate whipped cream (about 90g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'バナナを1cm幅の輪切りにし、3枚を等間隔に縦に並べる。',
      en: 'Slice the banana into 1cm-thick rounds and arrange three vertically, evenly spaced.',
      point: { jp: '間隔をそろえる。切り口が正面を向くように置く。', en: 'Keep the spacing even; face the cut sides forward.' } },
    { jp: 'チョコソース（15g）をかけて完成。',
      en: 'Drizzle with chocolate sauce (15g) to finish.',
      point: { jp: '全体に細く線状にかける。バナナの黄が見えるように残す。', en: 'Drizzle in thin lines; keep the yellow of the banana visible.' } }
  ],
  finish: { jp: 'バナナが等間隔に見え、チョコが全体にかかっている',
            en: 'Banana evenly spaced, chocolate covering the whole top' }
},
/* ---------------------------------------------------------------- AS-18 */
{
  id: 'as-18', code: 'AS-18', ver: '1.0', issued: '2026.06',
  insta: "【生チョコ｜Ganache】\nココアパウダーのほろ苦さに、なめらかなチョコレートホイップと口どけの良い生チョコを重ねた、チョコレート尽くしの揚げサンドです🍫✨\nA rich yet balanced fried sandwich layered with cocoa powder, smooth chocolate whipped cream, and melt-in-your-mouth ganache.",
  name: '生チョコチョコ', en: 'Ganache',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'kwHfvb0aRrA',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['チョコホイップ', 'Chocolate whipped cream', '90', 'g'],
    ['生チョコ', 'Nama choco (ganache squares)', '10', '個'],
    ['ココアパウダー', 'Cocoa powder', '1', 'g']
  ],
  steps: [
    { jp: 'パンにチョコホイップ（約90g）を詰める。',
      en: 'Fill the bread with chocolate whipped cream (about 90g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: '生チョコ10個を乗せる。上から3個・4個・3個の並びにする。',
      en: 'Place 10 nama choco squares: 3, 4, then 3 from the top.',
      point: { jp: '間隔をそろえて全体に広げる。崩さないように置く。', en: 'Space them evenly across the surface; place gently without breaking.' } },
    { jp: 'ココアパウダーをかけて完成。',
      en: 'Dust with cocoa powder to finish.',
      point: { jp: 'クリーム部分が見えなくなるまで全体にかける。', en: 'Dust over the whole top until the cream is no longer visible.' } }
  ],
  finish: { jp: '生チョコが3・4・3で並び、ココアでクリームが見えない',
            en: 'Nama choco set 3-4-3, cream fully hidden by cocoa' }
},
/* ---------------------------------------------------------------- AS-19 */
{
  id: 'as-19', code: 'AS-19', ver: '1.0', issued: '2026.06',
  insta: "【生チョコ抹茶｜Ganache Matcha】\n香り高い抹茶クリームに生チョコを合わせ、ほどよい苦味とやさしい甘みを楽しめる大人向けの揚げサンドです🍵✨\nA refined fried sandwich featuring rich matcha cream and fresh chocolate, balanced with gentle sweetness and subtle bitterness.",
  name: '生チョコ抹茶', en: 'Ganache Matcha',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'G70NlcougSM',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['抹茶ホイップ', 'Matcha whipped cream', '90', 'g'],
    ['生チョコ', 'Nama choco (ganache squares)', '10', '個'],
    ['抹茶パウダー', 'Matcha powder', '1', 'g']
  ],
  steps: [
    { jp: 'パンに抹茶ホイップ（約90g）を詰める。',
      en: 'Fill the bread with matcha whipped cream (about 90g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: '生チョコ10個を乗せる。上から3個・4個・3個の並びにする。',
      en: 'Place 10 nama choco squares: 3, 4, then 3 from the top.',
      point: { jp: '間隔をそろえて全体に広げる。崩さないように置く。', en: 'Space them evenly across the surface; place gently without breaking.' } },
    { jp: '抹茶パウダーをかけて完成。',
      en: 'Dust with matcha powder to finish.',
      point: { jp: 'クリーム部分が見えなくなるまで全体にかける。', en: 'Dust over the whole top until the cream is no longer visible.' } }
  ],
  finish: { jp: '生チョコが3・4・3で並び、抹茶でクリームが見えない',
            en: 'Ganache set 3-4-3, cream fully hidden by matcha' }
},
/* ---------------------------------------------------------------- AS-20 */
{
  id: 'as-20', code: 'AS-20', ver: '1.0', issued: '2026.06',
  insta: "【はちみつレアチーズ｜Honey Rare Cheese】\n3種のチーズを使ったなめらかなレアチーズクリームに、やさしい甘さのはちみつを合わせた上品な揚げサンドです🧀🍯\nA light and refined fried sandwich combining smooth rare cheesecake cream made from three cheeses with gently sweet honey.",
  name: 'はちみつレアチーズ', en: 'Honey Cheesecake Cream',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'PB0Ar_wPeZQ',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['チーズクリーム', 'Cheese cream', '90', 'g'],
    ['寒天はちみつ', 'Agar honey', '20', 'g']
  ],
  steps: [
    { jp: '揚げパンにチーズクリーム（90g）を詰める。',
      en: 'Fill the bread with cheese cream (90g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: '寒天はちみつ（20g）を全体にかけて完成。',
      en: 'Top with agar honey (20g) to finish.',
      point: { jp: '中央に山形にのせる。垂らしすぎて白が消えないようにする。', en: 'Mound it in the center; don\'t cover all the white.' } }
  ],
  finish: { jp: '側面にクリームが付いておらず、はちみつが均一にかかっている',
            en: 'No cream on the sides, honey evenly drizzled' }
},
/* ---------------------------------------------------------------- AS-21 */
{
  id: 'as-21', code: 'AS-21', ver: '1.0', issued: '2026.06',
  insta: "【ベリーピスタチオ｜Berry Pistachio】\n自家製ピスタチオクリームにローストピスタチオを合わせ、フランボワーズの酸味がアクセントになる満足感のある揚げサンドです💚✨\nA satisfying fried sandwich with house-made pistachio cream and roasted pistachios, balanced by a hint of raspberry tartness.",
  name: 'ベリーピスタチオ', en: 'Berry Pistachio',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'baxvu2rqEJs',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ピスタチオホイップ', 'Pistachio whipped cream', '90', 'g'],
    ['ピスタチオクランチ', 'Pistachio crunch', '10', 'g'],
    ['ラズベリーソース', 'Raspberry sauce', '15', 'g']
  ],
  steps: [
    { jp: '揚げパンにピスタチオホイップ（90g）を詰める。',
      en: 'Fill the bread with pistachio whipped cream (90g).',
      point: { jp: '側面にクリームをつけない。表面は平らにならす。', en: 'Keep cream off the sides and smooth the surface flat.' } },
    { jp: 'ピスタチオクランチ（10g）を全面につける。',
      en: 'Coat the whole surface with pistachio crunch (10g).',
      point: { jp: 'クリームが見えなくなるまで全面につける。', en: 'Cover the surface until the cream is no longer visible.' } },
    { jp: 'ラズベリーソース（15g）をかけて完成。',
      en: 'Drizzle with raspberry sauce (15g) to finish.',
      point: { jp: '全体に細く線状にかける。緑が見えるように残す。', en: 'Drizzle in thin lines; keep the green visible.' } }
  ],
  finish: { jp: '全面がクランチで覆われ、ラズベリーソースが線状にかかっている',
            en: 'Surface fully coated with crunch, raspberry sauce drizzled in lines' }
},
/* ---------------------------------------------------------------- AS-35 */
{
  id: 'as-35', code: 'AS-35', ver: '1.0', issued: '2026.06',
  insta: "【シナモンアップルパイ｜Cinnamon Apple Pie】\nシロップ煮りんごとカスタードクリームにキャラメリゼの香ばしさとシナモンの香りを重ねた、アップルパイ仕立ての揚げサンドです🍎✨\nA fragrant apple pie–style fried sandwich with syrupy apples, custard cream, caramelized sugar, and a warm hint of cinnamon.",
  name: 'シナモンアップルパイ', en: 'Cinnamon Apple Pie',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  video: 'fiW4CwPA4XA',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['カスタードホイップ', 'Custard whipped cream', '60', 'g'],
    ['クリミビット', 'Kurimibit', '30', 'g'],
    ['りんご', 'Apple slices', '3', '枚'],
    ['砂糖（表面用）', 'Sugar (for surface)', '10', 'g'],
    ['シナモンパウダー', 'Cinnamon powder', '0.5', 'g'],
    ['キャラメルクランチ', 'Caramel crunch', '1', 'g']
  ],
  steps: [
    { jp: '揚げパンにカスタードホイップを擦り切りで詰める。',
      en: 'Fill the fried bread with custard whipped cream, level to the edge.',
      point: null },
    { jp: 'その上にクリミビット（30g）を塗る。',
      en: 'Spread Kurimibit (30g) on top.',
      point: { jp: 'クリミビット30gをムラなく覆う（薄い部分を作らない）。薄いと下のクリームに熱が伝わって溶け出す。', en: 'Cover evenly with 30g of Kurimibit — no thin spots. Thin areas let heat reach the cream below and melt it.' } },
    { jp: 'りんご3枚を均等に上に置く。',
      en: 'Place 3 apple slices evenly on top.',
      point: null },
    { jp: '砂糖をかけて全体に焼き目がつくようバーナーで炙る。',
      en: 'Coat with sugar and torch until golden all over.',
      point: { jp: '全体がきつね色になるまで、バーナーであぶる。', en: 'Heat with a burner until golden all over.' } },
    { jp: 'キャラメルクランチとシナモンパウダーをかけて完成。',
      en: 'Sprinkle caramel crunch and cinnamon powder to finish.',
      point: null }
  ],
  finish: { jp: '表面がきつね色に焦げ、りんごが均等に見える',
            en: 'Surface torched golden, apple slices evenly visible' }
},
/* ---------------------------------------------------------------- AS-36 */
{
  id: 'as-36', code: 'AS-36', ver: '1.0', issued: '2026.06',
  insta: "【バナナブリュレ｜Banana Brûlée】\nカスタードとブリュレバナナ🍌香ばしさと甘み、キャラメルが包む✨\nCustard & caramelized banana 🍌sweet & roasted, finished with caramel✨",
  name: 'バナナブリュレ', en: 'Banana Brûlée',
  serve: 'SWEETS 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-sweets',
  yield: '1個分', kind: 'sweets',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['カスタードホイップ', 'Custard whipped cream', '60', 'g'],
    ['クリミビット', 'Kurimibit', '30', 'g'],
    ['バナナ', 'Banana', '1/2', '本'],
    ['グラニュー糖（表面用）', 'Granulated sugar (for surface)', '10', 'g'],
    ['キャラメルソース', 'Caramel sauce', '15', 'g'],
    ['ミント', 'Mint', '1', '枚']
  ],
  steps: [
    { jp: 'バナナを厚さ1cmの輪切り3枚と斜め切りにカットする。',
      en: 'Cut the banana into 3 rounds (1cm thick) and diagonal slices.',
      point: null },
    { jp: '揚げパンにカスタードホイップを擦り切りで詰め、上にクリミビット（30g）を全体に塗る。',
      en: 'Fill the fried bread with custard whipped cream level to the edge, then spread Kurimibit (30g) over the top.',
      point: { jp: 'クリミビット30gをムラなく覆う（薄い部分を作らない）。薄いと下のクリームに熱が伝わって溶け出す。', en: 'Cover evenly with 30g of Kurimibit — no thin spots. Thin areas let heat reach the cream below and melt it.' } },
    { jp: '右側に輪切りバナナ3枚、左側に斜め切りバナナを乗せ、グラニュー糖をかける。',
      en: 'Place 3 banana rounds on the right, diagonal slices on the left, then coat with granulated sugar.',
      point: null },
    { jp: '表面をバーナーで炙りキャラメリゼする。',
      en: 'Torch the surface to caramelize.',
      point: { jp: '同じところに火を当てすぎてバナナを焦がさない。全体を均一に動かしながら炙る。', en: 'Don\'t hold the flame on one spot — keep it moving so the banana doesn\'t burn.' } },
    { jp: 'キャラメルソースをかけ、ミントを乗せて完成。',
      en: 'Drizzle caramel sauce and place a mint leaf to finish.',
      point: null }
  ],
  finish: { jp: '焦げている箇所がなく、表面がキャラメリゼされきつね色',
            en: 'No burnt spots, surface caramelized golden' }
},
/* ---------------------------------------------------------------- AS-22 */
{
  id: 'as-22', code: 'AS-22', ver: '1.1', issued: '2026.08',
  insta: "【月見照り焼き｜Tsukimi Teriyaki】\n香ばしく揚げたパンに、ジューシーなパティと甘辛い照り焼きソース。\nコクのあるマヨネーズと半熟卵が重なる、月見仕立ての惣菜系揚げサンドです。😌🌕️\nCrispy fried bread with a juicy patty, teriyaki sauce, rich mayo, and a soft-cooked egg.",
  name: '月見照り焼き', en: 'Teriyaki Burger + Egg',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'XdlAsvxL-Is',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['パティ', 'Patty', '1', '枚'],
    ['照り焼きソース', 'Teriyaki sauce', '10', 'g'],
    ['目玉焼き', 'Fried egg', '1', '枚'],
    ['レタス', 'Lettuce', '1', '枚'],
    ['マヨネーズ', 'Mayonnaise', '20', 'g']
  ],
  steps: [
    { jp: '揚げパンの内側にマヨネーズ（10g）を全体に塗り、レタスを差し込む。',
      en: 'Spread mayonnaise (10g) inside the bread and tuck in the lettuce.',
      point: null },
    { jp: '揚げたパティを半分に切り、照り焼きソース（10g）にくぐらせ、断面を下に向けて入れる。',
      en: 'Halve the fried patty, coat in teriyaki sauce (10g), and insert cut-side down.',
      point: { jp: '断面を下に向け、パティが2枚に見えるように入れる。', en: 'Place cut-side down so the patty looks like two pieces.' } },
    { jp: '揚げた目玉焼きをパティの脇に差し込む。',
      en: 'Tuck the fried egg in beside the patty.',
      point: { jp: '黄身が正面から見えるように差し込む。', en: 'Insert so the yolk faces forward.' } },
    { jp: 'マヨネーズ（10g）をかけて完成。',
      en: 'Drizzle with mayonnaise (10g) to finish.',
      point: { jp: '全体に細く線状にかける。具が見えるように残す。', en: 'Drizzle in thin lines; keep the fillings visible.' } }
  ],
  finish: { jp: 'パティが2枚に見え、黄身とレタスが正面から見えている',
            en: 'Patty looks like two pieces; yolk and lettuce visible from the front' }
},
/* ---------------------------------------------------------------- AS-23 */
{
  id: 'as-23', code: 'AS-23', ver: '1.0', issued: '2026.06',
  insta: "【たっぷりポテトサラダ｜Potato Salad】\nマヨネーズベースでコクのあるポテトサラダは、なめらかで口当たりの良い仕上がり🥔ホクホクとしたじゃがいもの旨みが広がり、揚げたパンとの相性も抜群です🤍\nOur mayonnaise-based potato salad is smooth and creamy.\nA hearty savory fried sandwich🥪",
  name: 'ポテトサラダ', en: 'Potato Salad',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'VXQqHodgg_g',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ポテトサラダ', 'Potato salad', '110', 'g'],
    ['スライス玉子', 'Sliced egg', '1', '枚'],
    ['パセリ', 'Parsley', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにポテトサラダ（110g）を詰める。',
      en: 'Fill the fried bread with potato salad (110g).',
      point: { jp: 'パンの端まで詰める。隙間を作らない。', en: 'Fill all the way to the edges — no gaps.' } },
    { jp: 'スライス玉子を中央に乗せる。',
      en: 'Place the sliced egg in the center.',
      point: { jp: '黄身が正面から見えるように置く。', en: 'Set it so the yolk faces forward.' } },
    { jp: 'パセリ（0.2g）をかけて完成。',
      en: 'Sprinkle parsley (0.2g) to finish.',
      point: { jp: '玉子と全体に軽く散らす。かけすぎない。', en: 'Scatter lightly over the egg and the whole top; don\'t overdo it.' } }
  ],
  finish: { jp: 'サラダが端まで詰まり、中央の玉子とパセリが見えている',
            en: 'Salad fills to the edges; egg and parsley visible in the center' }
},
/* ---------------------------------------------------------------- AS-24 */
{
  id: 'as-24', code: 'AS-24', ver: '1.0', issued: '2026.06',
  insta: "【たっぷりたまごサラダ｜Egg Salad】\nなめらかでコクのあるたまごサラダを、たっぷりとサンド🥚卵のやさしい旨みとマヨネーズのまろやかさが広がり、香ばしく揚げたパンとの相性も抜群です🤍\nOur egg salad is smooth, rich, and generously filled.\nA popular savory fried sandwich loved by all ages🥪",
  name: 'タマゴサラダ', en: 'Egg Salad',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'Ze9hBFeOk2g',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['タマゴサラダ', 'Egg salad', '110', 'g'],
    ['パセリ', 'Parsley', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにタマゴサラダ（110g）を詰める。',
      en: 'Fill the fried bread with egg salad (110g).',
      point: { jp: 'パンの端までしっかり詰める。隙間を作らない。', en: 'Fill firmly all the way to the edges — no gaps.' } },
    { jp: 'パセリ（0.2g）をかけて完成。',
      en: 'Sprinkle parsley (0.2g) to finish.',
      point: { jp: '中央に軽く散らす。かけすぎない。', en: 'Scatter lightly in the center; don\'t overdo it.' } }
  ],
  finish: { jp: 'サラダが端まで詰まり、パセリが中央に見えている',
            en: 'Salad fills to the edges; parsley visible in the center' }
},
/* ---------------------------------------------------------------- AS-25 */
{
  id: 'as-25', code: 'AS-25', ver: '1.0', issued: '2026.06',
  insta: "【ツナマヨネーズ｜Tuna Mayonnaise】\nパンの底までたっぷり詰めた、コク深いツナマヨネーズ🐟まろやかな味わいに、粗挽きブラックペッパーのキレが重なります🖤シャキッとしたレタスが後味を引き締め、軽やかな仕上がりに🥬🤍\nRich tuna mayonnaise generously filled. A well-balanced savory fried sandwich🥪",
  name: 'ツナマヨネーズ', en: 'Tuna Mayonnaise',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'TDqTJKHfnAU',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ツナ', 'Tuna', '110', 'g'],
    ['レタス', 'Lettuce', '1', '枚'],
    ['パセリ', 'Parsley', '0.2', 'g'],
    ['粗挽き胡椒', 'Coarse black pepper', '0.3', 'g']
  ],
  steps: [
    { jp: '揚げパンにレタスを差し込む。',
      en: 'Tuck the lettuce into the fried bread.',
      point: null },
    { jp: 'ツナマヨネーズ（110g）を詰める。',
      en: 'Fill with tuna mayonnaise (110g).',
      point: { jp: 'パンの端までしっかり詰める。隙間を作らない。', en: 'Fill firmly all the way to the edges — no gaps.' } },
    { jp: '粗挽き胡椒（0.3g）とパセリ（0.2g）をかけて完成。',
      en: 'Sprinkle coarse black pepper (0.3g) and parsley (0.2g) to finish.',
      point: { jp: '全体に軽く散らす。かけすぎない。', en: 'Scatter lightly over the top; don\'t overdo it.' } }
  ],
  finish: { jp: 'ツナが端まで詰まり、レタスの緑と胡椒・パセリが見えている',
            en: 'Tuna fills to the edges; green lettuce, pepper and parsley visible' }
},
/* ---------------------------------------------------------------- AS-26 */
{
  id: 'as-26', code: 'AS-26', ver: '1.0', issued: '2026.06',
  insta: "【焼きチーズクリームシチュー｜Grilled Cheesy Cream Stew】\n香ばしく揚げたパンに、コクのあるクリームシチューを詰め込み🥣\nとろけるチーズを炙って仕上げました🧀\n満足感のある惣菜系揚げサンドです🥪\nCrispy fried bread filled with creamy stew🥣\nFinished with grilled melted cheese🧀",
  name: '焼きチーズクリームシチュー', en: 'Grilled Cheesy Cream Stew',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'fDBvPTzM1ew',
  videoNote: 'プレイリストの動画名は「焼きチーズシチュー」。この品の名前（焼きチーズクリームシチュー）と表記が異なる。',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['シチュー', 'Cream stew', '110', 'g'],
    ['チーズ', 'Cheese', '10', 'g'],
    ['パセリ', 'Parsley', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにシチュー（110g）を詰める。',
      en: 'Fill the fried bread with cream stew (110g).',
      point: { jp: 'シチューがしっかり温まっているか必ず確認する。', en: 'Always check the stew is fully heated through.' } },
    { jp: 'チーズ（10g）を全体に乗せる。',
      en: 'Top evenly with cheese (10g).',
      point: null },
    { jp: 'チーズを溶かすように炙り、焼き目をつける。',
      en: 'Torch the cheese to melt it and brown the top.',
      point: { jp: '遠火で炙る。焦げすぎないようにする。', en: 'Torch from a distance; don\'t let it burn.' } },
    { jp: 'パセリ（0.2g）をかけて完成。',
      en: 'Sprinkle parsley (0.2g) to finish.',
      point: { jp: '中央に集めてかける。全体には散らさない。', en: 'Concentrate it in the center; don\'t spread it all over.' } }
  ],
  finish: { jp: 'チーズが溶けて焼き目がつき、パセリが中央に見えている',
            en: 'Cheese melted and browned; parsley visible in the center' }
},
/* ---------------------------------------------------------------- AS-27 */
{
  id: 'as-27', code: 'AS-27', ver: '1.0', issued: '2026.06',
  insta: "【焼きキーマカレー｜Grilled Keema Curry】\nスパイス香るキーマカレーを、香ばしく揚げたパンにたっぷり詰め込み🍛\n仕上げにチーズを炙り、コクをプラスしました🧀\nスタッフ人気No.1の惣菜系揚げサンドです🤍\nFragrant keema curry in crispy fried bread.\nOur staff’s No.1 savory sandwich🥪",
  name: '焼きキーマカレー', en: 'Grilled Keema Curry',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'hMb3xyBHXKk',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['カレー', 'Keema curry', '110', 'g'],
    ['チーズ', 'Cheese', '10', 'g'],
    ['パセリ', 'Parsley', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにカレー（110g）を詰める。',
      en: 'Fill the fried bread with curry (110g).',
      point: { jp: 'カレーがしっかり温まっているか必ず確認する。', en: 'Always check the curry is fully heated through.' } },
    { jp: 'チーズ（10g）を全体に乗せる。',
      en: 'Top evenly with cheese (10g).',
      point: null },
    { jp: 'チーズを溶かすように炙り、焼き目をつける。',
      en: 'Torch the cheese to melt it and brown the top.',
      point: { jp: '遠火で炙る。焦げすぎないようにする。', en: 'Torch from a distance; don\'t let it burn.' } },
    { jp: 'パセリ（0.2g）をかけて完成。',
      en: 'Sprinkle parsley (0.2g) to finish.',
      point: { jp: '中央に軽く散らす。かけすぎない。', en: 'Scatter lightly in the center; don\'t overdo it.' } }
  ],
  finish: { jp: 'チーズが溶けて焼き目がついている',
            en: 'Cheese melted and browned' }
},
/* ---------------------------------------------------------------- AS-28 */
{
  id: 'as-28', code: 'AS-28', ver: '1.1', issued: '2026.08',
  insta: "【激辛！焼きキーマカレー｜Hot! Grilled Keema Curry】\n焼きキーマカレーをベースに、チリパウダーを振りかけた激辛仕様🔥🌶️\n後からくる鋭い辛さがクセになる、辛党向けの惣菜系揚げサンドです🔥\nExtra-spicy grilled keema curry topped with chili powder🔥🌶️\nA bold savory fried sandwich for spice lovers🔥",
  name: '激辛！焼きキーマカレー', en: 'Hot! Grilled Keema Curry',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'Lmj704VxHY4',
  videoNote: 'プレイリストの動画名は「激辛焼きキーマカレー（新）」。この品の名前（激辛！焼きキーマカレー）と表記が異なる。',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['カレー', 'Keema curry', '120', 'g'],
    ['チーズ', 'Cheese', '10', 'g'],
    ['チリパウダー', 'Chili powder', '0.2', 'g'],
    ['パセリ', 'Parsley', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにカレー（120g）を詰める。',
      en: 'Fill the fried bread with curry (120g).',
      point: { jp: 'カレーがしっかり温まっているか必ず確認する。', en: 'Always check the curry is fully heated through.' } },
    { jp: 'チーズ（10g）を全体に乗せる。',
      en: 'Top evenly with cheese (10g).',
      point: null },
    { jp: 'チーズを溶かすように炙り、焼き目をつける。',
      en: 'Torch the cheese to melt it and brown the top.',
      point: { jp: '遠火で炙る。焦げすぎないようにする。', en: 'Torch from a distance; don\'t let it burn.' } },
    { jp: 'チリパウダー（0.2g）をかける。',
      en: 'Sprinkle chili powder (0.2g).',
      point: { jp: '中央に集めてかける。全体には散らさない。', en: 'Concentrate it in the center; don\'t spread it all over.' } },
    { jp: 'パセリ（0.2g）をかけて完成。',
      en: 'Sprinkle parsley (0.2g) to finish.',
      point: null }
  ],
  finish: { jp: 'チーズが溶けて焼き目がつき、中央に赤いチリパウダーが見えている',
            en: 'Cheese melted and browned; red chili powder visible in the center' }
},
/* ---------------------------------------------------------------- AS-29 */
{
  id: 'as-29', code: 'AS-29', ver: '1.1', issued: '2026.08',
  insta: "【とろタマナポリタン｜Egg + Napolitan】\nケチャップのコクが広がるナポリタンに、とろりとしたたまごを合わせた定番の組み合わせ🍝🥚\n仕上げにチーズを加え、まろやかさと旨みをプラスしました🧀\n懐かしい味わいの惣菜系揚げサンドです🥪\nKetchup-rich Napolitan pasta paired with soft egg🍝🥚\nFinished with cheese for extra creaminess🧀",
  name: 'とろたまナポリタン', en: 'Ketchup Spaghetti + Egg',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: '-0w8zAdAW4A',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['目玉焼き（冷凍）', 'Fried egg (frozen)', '1', '枚'],
    ['ナポリタン', 'Napolitan pasta', '100', 'g'],
    ['ザネッティチーズ', 'Zanetti cheese', '5', 'g']
  ],
  steps: [
    { jp: '揚げパンに、揚げた目玉焼き（1枚）を入れる。',
      en: 'Place the fried egg (1) inside the fried bread.',
      point: { jp: '黄身を割らないように静かに入れる。', en: 'Place it gently so the yolk doesn\'t break.' } },
    { jp: 'ナポリタン（100g）を詰める。',
      en: 'Fill with Napolitan pasta (100g).',
      point: { jp: 'ナポリタンがしっかり温まっているか必ず確認する。', en: 'Always check the pasta is fully heated through.' } },
    { jp: 'ザネッティチーズ（5g）を上から削りかける。',
      en: 'Grate Zanetti cheese (5g) over the top.',
      point: { jp: '中央に山高く削る。全体に散らさない。', en: 'Pile it high in the center; don\'t spread it all over.' } }
  ],
  finish: { jp: '麺が外にはみ出ていない',
            en: 'No pasta sticking out from the bread' }
},
/* ---------------------------------------------------------------- AS-30 */
{
  id: 'as-30', code: 'AS-30', ver: '1.1', issued: '2026.08',
  insta: "【とろたまナポリタン追いチーズ｜Egg + Napolitan Extra Cheese】\nナポリタン×とろたまに、削りたてチーズをたっぷり“追いチーズ”🍝🥚🧀チーズのコクと旨みに包まれる、贅沢な惣菜系揚げサンドです🤍\nNapolitan pasta + soft egg topped with extra shaved cheese🍝🥚🧀Rich savory fried sandwich🤍",
  name: 'とろたまナポリタン 追いチーズ', en: 'Ketchup Spaghetti + Egg, Extra Cheese',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'H0OhVkor01k',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['目玉焼き（冷凍）', 'Fried egg (frozen)', '1', '枚'],
    ['ナポリタン', 'Napolitan pasta', '100', 'g'],
    ['ザネッティチーズ', 'Zanetti cheese', '15', 'g']
  ],
  steps: [
    { jp: '揚げパンに、揚げた目玉焼き（1枚）を入れる。',
      en: 'Place the fried egg (1) inside the fried bread.',
      point: { jp: '黄身を割らないように静かに入れる。', en: 'Place it gently so the yolk doesn\'t break.' } },
    { jp: 'ナポリタン（100g）を詰める。',
      en: 'Fill with Napolitan pasta (100g).',
      point: { jp: 'ナポリタンがしっかり温まっているか必ず確認する。', en: 'Always check the pasta is fully heated through.' } },
    { jp: 'ザネッティチーズ（15g）を上から削りかける。',
      en: 'Grate Zanetti cheese (15g) over the top.',
      point: { jp: '麺が見えなくなるまで全体を覆う。', en: 'Cover the whole surface until the pasta is hidden.' } }
  ],
  finish: { jp: '麺が外にはみ出ていない／麺が見えなくなるようにチーズをかける',
            en: 'No pasta sticking out; cheese covers the pasta completely' }
},
/* ---------------------------------------------------------------- AS-31 */
{
  id: 'as-31', code: 'AS-31', ver: '1.1', issued: '2026.08',
  insta: "【とろタマ焼きそば｜Egg + Fried Noodles】\n中濃ソースのコクと甘みが広がる焼きそばに、とろりとしたたまごを合わせました🍜🥚どこか懐かしく、食べ応えのある惣菜系揚げサンドです🥪\nYakisoba noodles in a rich, mildly sweet sauce paired with soft egg 🍜🥚A hearty and nostalgic savory fried sandwich🥪",
  name: 'とろタマ焼きそば', en: 'Yakisoba Noodles + Egg',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'nuQiq05uMjg',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['目玉焼き（冷凍）', 'Fried egg (frozen)', '1', '枚'],
    ['焼きそば', 'Yakisoba noodles', '100', 'g'],
    ['中濃ソース', 'Tonkatsu-style sauce', '15', 'g'],
    ['紅生姜', 'Pickled red ginger', '5', 'g'],
    ['青のり', 'Green seaweed flakes', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンの内側に中濃ソース（5g）をかけ、揚げた目玉焼き（1枚）を入れる。',
      en: 'Brush sauce (5g) inside the fried bread, then place the fried egg (1).',
      point: { jp: '黄身を割らないように静かに入れる。', en: 'Place it gently so the yolk doesn\'t break.' } },
    { jp: '焼きそば（100g）を詰め、中濃ソース（10g）を上からかける。',
      en: 'Fill with yakisoba (100g), then drizzle sauce (10g) over the top.',
      point: { jp: '焼きそばがしっかり温まっているか必ず確認する。', en: 'Always check the yakisoba is fully heated through.' } },
    { jp: '紅生姜（5g）・青のり（0.2g）をかけて完成。',
      en: 'Top with pickled red ginger (5g) and green seaweed (0.2g) to finish.',
      point: { jp: '中央に集めてかける。全体には散らさない。', en: 'Concentrate it in the center; don\'t spread it all over.' } }
  ],
  finish: { jp: '麺が外にはみ出ていない／中央に紅生姜と青のりが見えている',
            en: 'No noodles sticking out; red ginger and green seaweed visible in the center' }
},
/* ---------------------------------------------------------------- AS-32 */
{
  id: 'as-32', code: 'AS-32', ver: '1.0', issued: '2026.06',
  insta: "【旨だれ牛カルビ焼肉｜Beef Short Rib Yakiniku with Special Barbecue Sauce】\n濃厚な旨だれを絡めたジューシーな牛カルビに、底に忍ばせたポテトサラダを合わせました🍖🥔さらに温泉卵を重ねた、ボリューム満点の惣菜系揚げサンドです🥚\nJuicy beef short ribs in rich sauce paired with potato salad🍖🥔Finished with a soft onsen-style egg🥚",
  name: '旨だれ牛カルビ焼肉', en: 'Japanese BBQ Beef + Egg',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'KGa9H1QcQwU',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['レタス', 'Lettuce', '1', '枚'],
    ['ポテトサラダ', 'Potato salad', '80', 'g'],
    ['焼肉（牛カルビ）', 'Beef short rib yakiniku', '1', 'pc'],
    ['半熟卵', 'Soft-boiled egg', '1', '個'],
    ['白胡麻', 'White sesame seeds', '1', 'g']
  ],
  steps: [
    { jp: '揚げパンにレタス（1枚）を入れ、ポテトサラダ（80g）を詰める。',
      en: 'Place lettuce (1) in the fried bread and fill with potato salad (80g).',
      point: { jp: 'レタスは3〜5cm外に出す。', en: 'Let the lettuce stick out 3–5cm.' } },
    { jp: '焼肉（1パック）をポテトサラダの上に盛り付ける。',
      en: 'Arrange the yakiniku (1 pack) on top of the potato salad.',
      point: { jp: '中央を窪ませ、卵が乗せやすいようにする。焼肉の汁は入れすぎない。パンに染みてふやけるため。', en: 'Make a hollow in the center for the egg. Don\'t add too much sauce — it soaks the bread and makes it soggy.' } },
    { jp: '半熟卵をのせて少し割り、白胡麻（1g）を振って完成。',
      en: 'Place the soft-boiled egg, cut it slightly, and sprinkle white sesame (1g) to finish.',
      point: { jp: '卵は必ず包丁で切れ目を入れる。箸や指で割らない。', en: 'Always cut the egg with a knife — never break it with chopsticks or fingers.' } }
  ],
  finish: { jp: '卵に切れ目が入り、黄身がとろり、レタスの緑が見えている',
            en: 'Egg cut with runny yolk; green lettuce visible' }
},
/* ---------------------------------------------------------------- AS-33 */
{
  id: 'as-33', code: 'AS-33', ver: '1.0', issued: '2026.06',
  insta: "【チキン南蛮｜Chicken Nanban】\nサクッと揚げたジューシーなチキンに、甘酢の酸味とコクのあるタルタルソースをたっぷり🍗中にはなめらかなたまごサラダを忍ばせました🥚\nCrispy fried chicken with tangy sweet vinegar and rich tartar sauce 🍗Smooth egg salad inside adds gentle richness🥚",
  name: 'チキン南蛮', en: 'Sweet & Sour Chicken with Tartar',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'mgzGwkJpu8Q',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['レタス', 'Lettuce', '1', '枚'],
    ['タマゴサラダ', 'Egg salad', '80', 'g'],
    ['唐揚げ', 'Fried chicken', '3', '個'],
    ['甘酢', 'Sweet vinegar sauce', '10', 'g'],
    ['タルタルソース', 'Tartar sauce', '15', 'g'],
    ['パセリ', 'Parsley', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにレタス（1枚）を入れる。',
      en: 'Place lettuce (1) in the fried bread.',
      point: { jp: 'レタスは3〜5cm外に出す。', en: 'Let the lettuce stick out 3–5cm.' } },
    { jp: 'タマゴサラダ（80g）を詰める。',
      en: 'Fill with egg salad (80g).',
      point: null },
    { jp: '唐揚げ（3個）を均等に並べる。',
      en: 'Arrange the fried chicken (3 pieces) evenly.',
      point: null },
    { jp: '甘酢（10g）をかけ、タルタルソース（15g）を乗せる。',
      en: 'Drizzle sweet vinegar sauce (10g), then top with tartar sauce (15g).',
      point: { jp: '甘酢が先、タルタルは後。順番を守る。', en: 'Sweet vinegar first, tartar second — keep the order.' } },
    { jp: 'パセリ（0.2g）をかけて完成。',
      en: 'Sprinkle parsley (0.2g) to finish.',
      point: null }
  ],
  finish: { jp: '唐揚げが均一に並び、甘酢が全体・タルタルが中央・パセリが全体にかかって',
            en: 'Chicken evenly arranged; sweet vinegar over all, tartar in the center, parsley over all' }
},
/* ---------------------------------------------------------------- AS-34 */
{
  id: 'as-34', code: 'AS-34', ver: '1.1', issued: '2026.08',
  insta: "【炙りチーズサーモン｜Grilled Cheese + Smoked Salmon】\n揚げパンにポテトサラダ、スモークサーモンとアボカドを重ね、仕上げにチーズを炙りました🥔🐟🥑🧀旨みとコクが調和する惣菜系揚げサンドです🥪\nFried bread layered with potato salad, smoked salmon, and avocado, finished with grilled cheese.",
  name: '炙りチーズスモークサーモン', en: 'Grilled Cheese + Smoked Salmon',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'regular-savory',
  video: 'f2PSzyX5Tj0',
  videoNote: 'プレイリストの動画名は「炙りチーズサーモン」。この品の名前（炙りチーズスモークサーモン）と表記が異なる。',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げパン（半分）', 'Fried bread (half)', '1/2', '個'],
    ['ポテトサラダ', 'Potato salad', '100', 'g'],
    ['スモークサーモン', 'Smoked salmon', '15', 'g'],
    ['アボカド', 'Avocado', '5', '個'],
    ['チーズ', 'Cheese', '10', 'g'],
    ['オリーブオイル', 'Olive oil', '1', 'g'],
    ['粗挽き胡椒', 'Coarse black pepper', '0.3', 'g'],
    ['パセリ', 'Parsley', '0.2', 'g']
  ],
  steps: [
    { jp: '揚げパンにポテトサラダ（100g）を詰める。',
      en: 'Fill the fried bread with potato salad (100g).',
      point: null },
    { jp: 'スモークサーモン（15g）を3枚、斜めに重ねて並べる。',
      en: 'Arrange smoked salmon (15g) in 3 slices, overlapping diagonally.',
      point: null },
    { jp: 'アボカド（5g）を5つ散らす。',
      en: 'Scatter avocado (5g) in 5 pieces.',
      point: { jp: '中央は開けておく。チーズが乗るため。', en: 'Leave the center open for the cheese.' } },
    { jp: 'チーズ（10g）を中央に乗せ、遠火で溶かすように炙り、焼き目をつける。',
      en: 'Place cheese (10g) in the center and torch from a distance to melt and brown.',
      point: { jp: '遠火で炙る。焦げていない。', en: 'Torch from a distance; not burnt.' } },
    { jp: 'オリーブオイル・粗挽き胡椒・パセリをかけて完成。',
      en: 'Drizzle olive oil, coarse pepper and parsley to finish.',
      point: null }
  ],
  finish: { jp: 'チーズが中央で溶けて焼き目がつき、サーモンとアボカドの緑が見えている',
            en: 'Cheese melted and browned in the center; salmon and green avocado visible' }
},

/* ---------------------------------------------------------------- 飛騨牛ステーキ（飛騨高山店限定） */
{
  id: 'hida-gyu-steak', code: null, ver: null, issued: null,
  insta: "【飛騨牛ステーキ｜Hidagyu Steak】 【飛騨高山店限定】飛騨牛100g✨とろける霜降りと脂の甘み、極上の一口をどうぞ [Hida Takayama Exclusive] 100g Hida beef✨Melting marbling, sweet fat & an exquisite bite.",
  name: '飛騨牛ステーキ', en: 'Hida Beef Steak',
  serve: 'Savory 提供 / SERVE', category: '揚げサンド', limited: false,
  group: 'season', stores: ['hida'], video: 'p9ylrlgzf7I',
  yield: '1個分', kind: 'savory',
  ing: [
    ['揚げたパン（半分）', 'Fried bread (half)', '1/2', '枚'],
    ['肉', 'Beef', '100', 'g'],
    ['ステーキソース', 'Steak sauce', '30', 'g'],
    ['ポテトサラダ', 'Potato salad', '100', 'g'],
    ['バター', 'Butter', '1/8', '個'],
    ['パセリ', 'Parsley', '適量', null],
    ['黒胡椒', 'Black pepper', '1', 'g'],
    ['塩', 'Salt', '2', 'g'],
    ['ニンニクチップ', 'Garlic chips', '3', '枚']
  ],
  steps: [
    { jp: '冷蔵の状態の肉を使用し、600Wの電子レンジで片面5秒ずつ加熱した後、全体に均一に塩を両面に振る。190〜200℃の油で約1分揚げる。揚げた肉は断面がきれいに見えるよう、斜めに6等分にカットする。',
      en: 'Use the beef straight from the fridge. Microwave at 600W for 5 seconds per side, then season both sides evenly with salt. Deep-fry in 190-200°C oil for about 1 minute. Cut the fried beef diagonally into 6 pieces so the cut surface looks clean.',
      point: null },
    { jp: 'カットしたパンの内側にステーキソース約10gをかけ、ポテトサラダ約100gを詰め、ポテトサラダの上にステーキソース約10gをかける。',
      en: 'Drizzle about 10g of steak sauce inside the cut bread, fill with about 100g of potato salad, then drizzle another 10g of steak sauce over the potato salad.',
      point: null },
    { jp: 'カットした肉をやや右寄りに盛り付け、中央の2枚のみ断面が見えるよう配置しつつ、左中央にはトッピング用のスペースを確保する。ステーキソース約10gをかけ、8分の1サイズにカットしたバターを乗せて軽く炙る。',
      en: 'Arrange the cut beef slightly to the right, positioning it so only the center two pieces show their cut surface, while leaving space in the center-left for toppings. Drizzle about 10g of steak sauce, place a 1/8-cut piece of butter on top, and lightly torch it.',
      point: null },
    { jp: 'バーガー袋に入れ、空けておいた左中央のスペースに、人参とインゲンをクロスになるように盛り付け、その横にニンニクチップを乗せる。黒胡椒を振り、後にパセリを振って完成。',
      en: 'Place in a burger bag. In the space left in the center-left, arrange the carrot and green beans crossed over each other, then place the garlic chips beside them. Sprinkle with black pepper, then finish with parsley on top.',
      point: null }
  ],
  notes: ['飛騨高山店限定。提供元資料（Pages文書）から登録。完成基準の記載なし。写真は未登録。']
}

];

/* ============================================================================
   インスタ投稿の店舗別テンプレート
   「{{POST}}」の位置に、各レシピの insta（投稿文）が自動で入る。
   ========================================================================== */
var RECIPE_IG_TEMPLATES = {
  ginza: "世界で話題の日本スイーツ✨\n今日のおすすめ\nJapanese sweets worldwide✨\nToday’s pick\n\n{{POST}}\n\n🕐 11:00〜19:00（無休）\n🌍 English menu available\n#GinzaStreetFood #TokyoStreetFood #JapaneseSweets #FriedSandwich #銀座食べ歩き",
  harajuku: "原宿で人気の映えグルメ✨\n今日のおすすめ\nTrendy food in Harajuku✨\nToday’s pick\n\n{{POST}}\n\n🕐 10:00〜19:00（無休）\n🌍 English menu available\n#HarajukuStreetFood #TokyoStreetFood #JapaneseSweets #FriedSandwich #原宿食べ歩き",
  asakusa: "浅草の食べ歩きで大人気✨\n今日のおすすめ\nPopular street food in Asakusa✨\nToday’s pick\n\n{{POST}}\n\n🕐 10:00〜19:00（無休）\n🌍 English menu available\n#AsakusaStreetFood #TokyoStreetFood #JapaneseSweets #FriedSandwich #浅草食べ歩き",
  narita: "成田山参道で食べ歩き✨\n今日のおすすめ\nPopular street food on Naritasan Omotesando✨\nToday’s pick\n\n{{POST}}\n\n🕐 9:00〜18:00（無休）\n🌍 English menu available\n#NaritasanStreetFood #NaritaStreetFood #JapaneseSweets #FriedSandwich #成田山食べ歩き",
  hida: "飛騨高山で体験する新しい食べ歩き✨\n今日のおすすめ\n\nPopular street food in Hida Takayama✨\nToday's pick\n\n{{POST}}\n\n🕐 9:00〜18:00（無休）\n🌍 English menu available\n#HidaTakayamaStreetFood #HidaTakayama #JapaneseStreetFood #飛騨高山食べ歩き #飛騨高山グルメ",
  niseko: "ニセコで揚げたてを✨\n今日のおすすめ\nFreshly fried in Niseko✨\nToday’s pick\n\n{{POST}}\n\n🕐 9:00〜20:00\n🌍 English menu available\n#NisekoStreetFood #HokkaidoStreetFood #JapaneseSweets #FriedSandwich #ニセコグルメ"
};
