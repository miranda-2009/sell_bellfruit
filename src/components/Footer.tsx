const columns = [
  { title: "商品", items: ["家庭分享箱", "精選禮盒", "黑珍珠大果"] },
  { title: "服務", items: ["開賣通知", "配送說明", "退換貨", "常見問題"] },
  { title: "追蹤", items: ["Instagram", "Facebook", "LINE"] },
];

const credits = [
  ["sylvar", "CC BY 2.0"],
  ["goosmurf", "CC BY 2.0"],
  ["jk+too", "CC BY-SA 2.0"],
  ["JIRCAS", "CC BY 2.0"],
  ["Dinesh Valke", "CC BY-SA 2.0"],
  ["Hafiz Issadeen", "CC BY 2.0"],
];

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-pearl text-paper">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-8 sm:pt-16">
        {/* 手機：聯絡資訊一整列＋連結兩欄；平板以上：四欄 */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12">
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <p className="mb-4 text-[10px] tracking-[0.3em] text-paper/50">CONTACT</p>
            <p className="font-serif text-2xl leading-relaxed">
              屏東縣林邊鄉
              <br />
              08-123-4567
            </p>
            <a
              href="mailto:hello@example.com"
              className="mt-4 inline-block border-b border-paper/30 pb-1 text-sm text-paper/70 transition hover:border-paper hover:text-paper"
            >
              hello@example.com
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-[10px] tracking-[0.3em] text-paper/50">{col.title}</p>
              <ul className="space-y-2.5 text-sm">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-paper/80 transition hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          aria-hidden
          data-parallax="50"
          className="mt-14 select-none font-serif text-[21vw] leading-none font-black tracking-tight whitespace-nowrap text-paper/[0.08] sm:mt-20 lg:text-[13rem] xl:text-[15rem]"
        >
          霧色果園
        </p>

        <p className="mt-6 text-[11px] leading-relaxed text-paper/40 sm:mt-8">
          照片來源（Flickr，經 Openverse）：
          {credits.map(([who, lic], i) => (
            <span key={who}>
              {i > 0 && "、"}
              {who}（{lic}）
            </span>
          ))}
        </p>

        <div className="mt-6 border-t border-paper/15 pt-6 text-xs text-paper/50">
          <p>© 2026 霧色果園 Wax Apple Farm</p>
        </div>
      </div>
    </footer>
  );
}
