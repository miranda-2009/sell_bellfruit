/**
 * 部落格文章資料
 * 新增文章：在 posts 陣列加一筆，slug 會變成網址 /blog/<slug>
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // YYYY-MM-DD
  readMinutes: number;
  cover: string;
  coverAlt: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "how-to-pick-wax-apples",
    title: "挑蓮霧的五個小訣竅，一眼看出哪顆最甜",
    excerpt:
      "顏色、果臍、光澤、重量和果皮，掌握這五個地方，在市場或收到箱子時，就能挑出最清脆多汁的那一顆。",
    category: "挑選",
    date: "2026-11-10",
    readMinutes: 4,
    cover: "/images/wax-3.jpg",
    coverAlt: "籃子裡剛採收的蓮霧",
    body: [
      {
        type: "p",
        text: "蓮霧看起來每顆都紅通通的，但吃起來的甜度和口感其實差很多。下次在市場挑蓮霧時，可以先從這五個地方看起。",
      },
      { type: "h2", text: "1. 顏色：深而均勻" },
      {
        type: "p",
        text: "以黑珍珠這類品種來說，顏色越深紅、越均勻，通常代表日照足、熟度夠。如果只有一面紅、另一面偏白或偏綠，口感可能會比較淡。",
      },
      { type: "h2", text: "2. 果臍：張開、飽滿" },
      {
        type: "p",
        text: "蓮霧底部像花瓣一樣的部分叫做果臍。果臍張開、看起來飽滿的蓮霧，一般被認為比較成熟；果臍緊緊閉合的，可能還沒完全熟。",
      },
      { type: "h2", text: "3. 光澤：表皮亮亮的" },
      {
        type: "p",
        text: "新鮮的蓮霧表皮有一層自然的光澤，像打過蠟一樣，這也是它英文叫 Wax Apple 的原因。表皮霧霧暗暗的，通常已經放了一段時間。",
      },
      { type: "h2", text: "4. 重量：拿起來沉沉的" },
      {
        type: "p",
        text: "兩顆差不多大的蓮霧，拿起來比較重的那顆，代表水分比較多，咬下去會更多汁。",
      },
      { type: "h2", text: "5. 果皮：沒有壓傷和裂口" },
      {
        type: "p",
        text: "蓮霧的皮很薄，碰撞後容易出現褐色壓痕，也容易從壓傷處開始變質。挑選時記得輕拿輕放，選表面完整、沒有軟爛的。",
      },
      {
        type: "quote",
        text: "顏色深、果臍開、表皮亮、拿起來重、沒有傷——五個都符合，基本上就不會錯。",
      },
    ],
  },
  {
    slug: "how-to-store-and-eat-wax-apples",
    title: "蓮霧買回家怎麼放？保存與吃法一次看",
    excerpt:
      "蓮霧水分多、皮又薄，放錯地方很快就會軟掉。這篇整理冷藏保存的方法，還有幾種在家就能做的吃法。",
    category: "保存",
    date: "2026-11-17",
    readMinutes: 3,
    cover: "/images/wax-2.jpg",
    coverAlt: "一顆紅色的蓮霧",
    body: [
      {
        type: "p",
        text: "蓮霧最好吃的時候，就是剛採收後的那幾天。買回家或收到宅配後，掌握幾個保存重點，就能讓清脆的口感維持久一點。",
      },
      { type: "h2", text: "冷藏前不要先洗" },
      {
        type: "p",
        text: "蓮霧表面沾水後再放冰箱，容易從果臍附近開始變質。建議保持乾燥，要吃之前再洗就好。",
      },
      { type: "h2", text: "包起來再冷藏" },
      {
        type: "list",
        items: [
          "用報紙或廚房紙巾把蓮霧包起來，吸收多餘的水氣",
          "外面再套一層塑膠袋，避免冰箱的冷風讓果皮變乾",
          "放在冰箱冷藏室，盡量不要堆疊，避免壓傷",
          "建議在幾天內吃完，越早吃越清脆",
        ],
      },
      { type: "h2", text: "怎麼洗比較乾淨" },
      {
        type: "p",
        text: "先用流動的清水沖洗表面，再把底部的果臍切掉，因為果臍的縫隙比較容易卡灰塵。不需要長時間泡水，沖洗乾淨即可。",
      },
      { type: "h2", text: "除了直接吃，還可以這樣吃" },
      {
        type: "list",
        items: [
          "冰鎮後切塊：放冰箱冰一下再吃，口感更清爽",
          "沾梅子粉：酸酸甜甜，是很多人小時候的回憶",
          "加進沙拉：切片後和生菜一起拌，增加脆度",
        ],
      },
      {
        type: "quote",
        text: "保持乾燥、包好冷藏、吃前再洗——記住這三件事就夠了。",
      },
    ],
  },
  {
    slug: "from-flower-to-fruit",
    title: "一顆冬天的蓮霧，要在果園裡走過多久？",
    excerpt:
      "從開花、結果、套袋到採收，蓮霧要經過好幾個月的照顧。帶你看看一顆蓮霧在果園裡的一生。",
    category: "果園",
    date: "2026-11-24",
    readMinutes: 5,
    cover: "/images/wax-6.jpg",
    coverAlt: "樹上結實纍纍的蓮霧",
    body: [
      {
        type: "p",
        text: "我們吃到的每一顆蓮霧，背後都是果農好幾個月的工作。這篇用簡單的方式，介紹蓮霧從開花到採收的幾個階段。",
      },
      { type: "h2", text: "開花：一切的開始" },
      {
        type: "p",
        text: "蓮霧的花是白色的，有很多細長的花絲，看起來像小小的毛球。果農會透過修剪枝條、控制水分等方式來調整開花的時間，讓果實在想要的季節成熟。",
      },
      { type: "h2", text: "疏果：留下最好的" },
      {
        type: "p",
        text: "花謝之後，枝頭上會冒出一串串小小的青色幼果。如果全部留下，養分會被分散，每顆都長不大。所以果農會一串一串檢查，只留下形狀好、位置好的幾顆。",
      },
      { type: "h2", text: "套袋：幫果實穿衣服" },
      {
        type: "p",
        text: "疏果之後，果農會替每一串果實套上袋子。袋子可以減少蟲害和鳥害，也能讓果皮更乾淨漂亮。這是非常花人力的工作，一棵樹就有很多串要套。",
      },
      { type: "h2", text: "轉色：慢慢變紅" },
      {
        type: "p",
        text: "在袋子裡，果實會從白綠色慢慢轉成粉紅、再轉成深紅。冬天日夜溫差大，果實轉色和累積糖分的過程比較慢，這也是很多人覺得冬天的蓮霧特別好吃的原因之一。",
      },
      { type: "h2", text: "採收：清晨最適合" },
      {
        type: "p",
        text: "等顏色和果臍都到位，就可以採收了。很多果農習慣在清晨天氣涼爽時採收，減少果實受熱，採下來後再一顆顆挑選、裝箱。",
      },
      {
        type: "quote",
        text: "下次咬下一口清脆的蓮霧時，可以想想它在果園裡走過的這幾個月。",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (date: string) => {
  const [y, m, d] = date.split("-");
  return `${y}.${m}.${d}`;
};
