// 商品データ(admin.htmlで編集できます)
const PRODUCTS = [
  {
    "cat": "circulator",
    "maker": "アイリスオーヤマ",
    "model": "PCF-SDC15T",
    "name": "サーキュレーターアイ DC JET",
    "price": 6980,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 3,
      "power": 2.7,
      "care": 2,
      "eco": 2.6,
      "compact": 2,
      "multi": 1
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/irisplaza-r/cabinet/description_home02/kogata/imgrc0110314610.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkadenrand%2F274315%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fkadenrand%2F274315%2F",
    "point": "静音とパワーを両立した定番DCモデル",
    "features": [
      "DCモーターで静音・省エネ",
      "上下左右の自動首振り",
      "〜24畳対応のパワフル送風",
      "風量10段階調整"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0D9JDC17F?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/circulator-i/circulator-i-jet/"
  },
  {
    "cat": "circulator",
    "maker": "siroca",
    "model": "SF-16A351",
    "name": "3Dサーキュレーター",
    "price": 9328,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 3,
      "eco": 1.6,
      "compact": 1.9,
      "multi": 2
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/siroca/cabinet/sf-16a351/imgrc0124102990.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4589919849260%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4589919849260%2F",
    "point": "3D首振り＋衣類乾燥モード搭載の新モデル",
    "features": [
      "3D首振りで部屋全体の空気を循環",
      "最大約28畳対応",
      "衣類乾燥モード搭載",
      "前カバー・羽根が外せてお手入れ簡単"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0GWQPL2BL?tag=tanosiikitaic-22",
    "officialUrl": "https://www.siroca.co.jp/product/3dcirculator/"
  },
  {
    "cat": "circulator",
    "maker": "シャーク",
    "model": "FA222J",
    "name": "FlexBreeze コードレスサーキュレーターファン",
    "price": 23380,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 0.8,
      "care": 3,
      "eco": 1.8,
      "compact": 1.6,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/shark/cabinet/renamethum/p10/fa222j_46off.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fb-surprise2%2F0622356326919%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fb-surprise2%2F0622356326919%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FQJJSQY8?tag=tanosiikitaic-22",
    "point": "コードレスで屋内外どこでも使える防水設計",
    "features": [
      "充電式コードレスで最大24時間駆動",
      "最大180°の自動首振りで広範囲をカバー",
      "ミストアタッチメントで屋外でも涼しく",
      "BLDCモーター搭載でパワフルなのに静か"
    ],
    "officialUrl": "https://www.sharkninja.jp/products/fa222j"
  },
  {
    "cat": "circulator",
    "maker": "アイリスオーヤマ",
    "model": "PCF-MKM15",
    "name": "コンパクトサーキュレーター",
    "price": 2180,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 1,
      "care": 2,
      "eco": 0.8,
      "compact": 3,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/enetroom/cabinet/11375185/11760512/i271000.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fenetroom%2Fi271000%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fenetroom%2Fi271000%2F",
    "point": "2,000円台で買える入門モデル",
    "features": [
      "圧倒的な低価格",
      "〜8畳の小部屋にちょうどいい",
      "シンプル操作で迷わない",
      "軽量コンパクト"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B087RJLZMR?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/circulator/macaron-type/compact-circulator-mcaron-swing"
  },
  {
    "cat": "circulator",
    "maker": "ボルネード",
    "model": "633-JP",
    "name": "サーキュレーター 30畳 ブラック",
    "price": 12480,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 1,
      "eco": 0.8,
      "compact": 0.8,
      "multi": 2
    },
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/903/0043765010501.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F0043765010501%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F0043765010501%2F",
    "point": "竜巻状の直進気流で大空間もしっかり循環",
    "features": [
      "竜巻状の風で部屋全体の空気を循環",
      "〜30畳対応で広いリビングや吹き抜けに",
      "風量3段階・角度は上下90°で調節",
      "カバーとプロペラは外して丸洗いできる"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B01DNUDYSI?tag=tanosiikitaic-22",
    "officialUrl": "https://vornado.jp/store/products_item/633-JP"
  },
  {
    "cat": "fan",
    "maker": "パナソニック",
    "model": "F-C339D-W",
    "name": "DCモーター搭載 リビング扇",
    "price": 27580,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 2,
      "care": 2,
      "eco": 2.6,
      "compact": 1.8,
      "multi": 2
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/jism/cabinet/0068/4550719157718.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fandonya%2Ff-c339d-w%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fandonya%2Ff-c339d-w%2F",
    "point": "9枚羽根の1/fゆらぎ＋温度センサー",
    "features": [
      "9枚羽根と「1/fゆらぎ」のなめらかな風",
      "DCモーターで風量8段階",
      "温度センサー連動の自動・おやすみ運転",
      "リモコンと入・切タイマーを搭載"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0GS8RSPVF?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/fan/products/F-C339D.html"
  },
  {
    "cat": "fan",
    "maker": "バルミューダ",
    "model": "EGF-1800",
    "name": "The GreenFan",
    "price": 30800,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2.9,
      "power": 2,
      "care": 2,
      "eco": 2.7,
      "compact": 1.6,
      "multi": 2
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/702/4560330111532.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-shop1one%2F4560330111532%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-shop1one%2F4560330111532%2F",
    "point": "自然界の風を再現した高級扇風機の代名詞",
    "features": [
      "二重構造の羽根で面で広がる自然な風",
      "最小運転音は図書館より静か",
      "消費電力最小1.5Wの省エネ性",
      "デザイン性が高くインテリアに映える"
    ],
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%90%E3%83%AB%E3%83%9F%E3%83%A5%E3%83%BC%E3%83%80%20%E6%89%87%E9%A2%A8%E6%A9%9F%20EGF-1800&tag=tanosiikitaic-22",
    "officialUrl": "https://www.balmuda.com/jp/greenfan/spec"
  },
  {
    "cat": "fan",
    "maker": "ツインバード",
    "model": "EF-E995W",
    "name": "サーキュレーション扇風機3D Lite",
    "price": 13283,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 3,
      "care": 2,
      "eco": 2.7,
      "compact": 1.8,
      "multi": 1
    },
    "point": "大風量なのに静かな、サーキュレーター兼用の扇風機",
    "features": [
      "風量7以下なら35dB未満の静かさ",
      "上下約100°・左右約120°の3D首振り",
      "11枚羽根「エクセルブレード」で大風量",
      "羽根とガードは水洗いできる"
    ],
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9135/4975058599515.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4975058599515%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4975058599515%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0F3N3WD64?tag=tanosiikitaic-22",
    "officialUrl": "https://store.twinbird.jp/products/efe995"
  },
  {
    "cat": "fan",
    "maker": "山善",
    "model": "YLX-AJD30E",
    "name": "DCリビング扇風機",
    "price": 6980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 2,
      "eco": 1.9,
      "compact": 1.8,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/yamazenkaden/cabinet/main-img/018/main-r9w50.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-kurashi%2F25226%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-kurashi%2F25226%2F",
    "point": "節電センサー付きで1万円以下の高機能DC扇風機",
    "features": [
      "DCモーター・風量10段階",
      "24・26・28℃の節電センサー運転",
      "1〜8時間の入・切タイマー",
      "最大消費電力18W"
    ],
    "amazon": "https://www.amazon.co.jp/s?k=%E5%B1%B1%E5%96%84%20%E6%89%87%E9%A2%A8%E6%A9%9F%20YLX-AJD30E&tag=tanosiikitaic-22",
    "officialUrl": "https://book.yamazen.co.jp/product/detail/I00005376"
  },
  {
    "cat": "fan",
    "maker": "日立",
    "model": "HEF-DL300H",
    "name": "DC扇風機 うちわ風搭載",
    "price": 21780,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 3,
      "care": 3,
      "eco": 1.6,
      "compact": 0.8,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9192_01/4526044017645_01.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4526044017645%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4526044017645%2F",
    "point": "うちわのようなやさしい風が特徴",
    "features": [
      "独自の「うちわ風」機能",
      "8枚羽根・風量6段階",
      "切・入タイマーとおやすみ運転",
      "チャイルドロック搭載"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0H6LX73VD?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/air/hef-dl300h/"
  },
  {
    "cat": "humidifier",
    "maker": "象印",
    "model": "EE-DG50",
    "name": "スチーム式加湿器 4.0L",
    "price": 21285,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 0.8,
      "power": 1.9,
      "care": 3,
      "eco": 0.7,
      "compact": 2,
      "multi": 2
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/fansfactory/cabinet/images258/4974305232533_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjetprice%2Fx420tp%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fjetprice%2Fx420tp%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HGF5B9D8?tag=tanosiikitaic-22",
    "point": "フィルターレスで手入れが圧倒的にラク。リビング向けの4.0L",
    "features": [
      "定格加湿能力480mL/h・タンク約4.0L",
      "適用床面積 木造和室〜8畳／プレハブ洋室〜13畳",
      "連続加湿 強8h／中16h／弱32h",
      "フィルター不要・広口容器でお手入れ簡単",
      "消費電力 湯沸かし985W／加湿410W",
      "外形寸法 24×27.5×36.5cm・約2.9kg"
    ],
    "officialUrl": "https://www.zojirushi.co.jp/syohin/life/humidifier/ee-dg/"
  },
  {
    "cat": "humidifier",
    "maker": "象印",
    "model": "EE-DG35",
    "name": "スチーム式加湿器 3.0L",
    "price": 18000,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 0.8,
      "power": 1.6,
      "care": 3,
      "eco": 1,
      "compact": 2,
      "multi": 2
    },
    "img": "https://tshop.r10s.jp/jhb-trade/cabinet/13438392/imgrc0134231627.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjhb-trade%2F4974305232519%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fjhb-trade%2F4974305232519%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HGF9J1MT?tag=tanosiikitaic-22",
    "point": "寝室・個室向けのコンパクトなスチーム式",
    "features": [
      "定格加湿能力350mL/h・タンク約3.0L",
      "適用床面積 木造和室〜6畳／プレハブ洋室〜10畳",
      "連続加湿 強8h／中16h／弱32h",
      "フィルター不要・広口容器でお手入れ簡単",
      "消費電力 湯沸かし985W／加湿305W",
      "外形寸法 24×27.5×32.5cm・約2.7kg"
    ],
    "officialUrl": "https://www.zojirushi.co.jp/syohin/life/humidifier/ee-dg/"
  },
  {
    "cat": "dehumidifier",
    "maker": "コロナ",
    "model": "CD-S6326",
    "name": "コンプレッサー式除湿機 6.3L",
    "price": 26775,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 2.6,
      "multi": 2
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9193/4906128569336.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4906128569336%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4906128569336%2F",
    "point": "一人暮らしの部屋干しにちょうどいい定番機",
    "features": [
      "6.3L/日（60Hz）でワンルームに最適",
      "夏に強いコンプレッサー式",
      "省エネ性に優れたコロナ製",
      "日本製で安心の品質"
    ],
    "officialUrl": "https://www.corona.co.jp/aircon/dehumidifier2/s/lineup.html",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B3%E3%83%AD%E3%83%8A%20%E9%99%A4%E6%B9%BF%E6%A9%9F&tag=tanosiikitaic-22"
  },
  {
    "cat": "dehumidifier",
    "maker": "シャープ",
    "model": "CV-U71",
    "name": "プラズマクラスター除湿機 7.1L",
    "price": 34800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 2,
      "eco": 2,
      "compact": 2,
      "multi": 2
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/kaden-sakura/cabinet/gazou82/cv-u71-w.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4550556189699%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4550556189699%2F",
    "point": "プラズマクラスターで部屋干し臭も抑える",
    "features": [
      "除湿6.3L/日（50Hz）・7.1L/日（60Hz）",
      "プラズマクラスターで生乾き臭対策",
      "衣類乾燥モード搭載",
      "コンパクトで移動もラク"
    ],
    "officialUrl": "https://jp.sharp/joshitsu/products/cv-u71/",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B7%E3%83%A3%E3%83%BC%E3%83%97%20%E9%99%A4%E6%B9%BF%E6%A9%9F&tag=tanosiikitaic-22"
  },
  {
    "cat": "dehumidifier",
    "maker": "アイリスオーヤマ",
    "model": "IJC-P70",
    "name": "衣類乾燥除湿機 7L（コンプレッサー式）",
    "price": 24013,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 2,
      "care": 2,
      "eco": 2,
      "compact": 2.6,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/matsuyoshi-web/cabinet/13834171/00364734.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmatsuyoshi-web%2F00364734%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmatsuyoshi-web%2F00364734%2F",
    "point": "軽くて手ごろ、除湿機デビューの入門機",
    "features": [
      "除湿能力5.9L/日（50Hz）・7.3L/日（60Hz）",
      "約2.5Lの水タンク",
      "約8.3kgの軽量コンパクト（幅約24.4cm）",
      "鉄筋なら最大18畳（60Hz）まで"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0C1S1PJG5?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/dehumidifier/search/"
  },
  {
    "cat": "dehumidifier",
    "maker": "三菱電機",
    "model": "MJ-P180ZX",
    "name": "衣類乾燥除湿機 18L",
    "price": 56800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 3,
      "power": 3,
      "care": 2,
      "eco": 2,
      "compact": 0.6,
      "multi": 2
    },
    "rank": 3,
    "img": "https://tshop.r10s.jp/jyupro/cabinet/kaden9/mj-p180zx-w.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4573637000478%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4573637000478%2F",
    "point": "18L/日級のパワーで家族の部屋干しも一気に乾く",
    "features": [
      "除湿能力15.5L/日（50Hz）・18L/日（60Hz）",
      "広角オートスイングで大量の洗濯物に対応",
      "冬モード・おまかせ霜取りを搭載",
      "切り忘れ防止機能付きで安心（解除も可能）"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0H69PYJPM?tag=tanosiikitaic-22",
    "officialUrl": "https://www.mitsubishielectric.co.jp/home/jyoshitsuki/product/mj-p180zx/"
  },
  {
    "cat": "dehumidifier",
    "maker": "コロナ",
    "model": "CD-WH1826",
    "name": "衣類乾燥除湿機 18L クリスタルホワイト",
    "price": 56036,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 3,
      "compact": 0.8,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/jism/cabinet/0066/4906128578536.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4906128578536%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4906128578536%2F",
    "point": "大能力＋ヒーター温風乾燥のハイエンド機",
    "features": [
      "18L/日（60Hz）の大能力コンプレッサー式",
      "広範囲スイング送風",
      "梅雨の大量部屋干しに強い"
    ],
    "officialUrl": "https://www.corona.co.jp/aircon/dehumidifier2/wh/lineup.html",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B3%E3%83%AD%E3%83%8A%20%E9%99%A4%E6%B9%BF%E6%A9%9F&tag=tanosiikitaic-22"
  },
  {
    "cat": "purifier",
    "maker": "シャープ",
    "model": "KC-U50",
    "name": "加湿空気清浄機 プラズマクラスター",
    "price": 25560,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 2,
      "eco": 1.7,
      "compact": 2,
      "multi": 3
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/denkichiweb/cabinet/12627487/4550556176194_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbeisiadenki%2F4550556176194%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fbeisiadenki%2F4550556176194%2F",
    "point": "迷ったらこれ、加湿もできる国民的定番機",
    "features": [
      "空気清浄＋加湿の1台2役",
      "プラズマクラスター7000搭載",
      "花粉・ホコリ・ニオイに幅広く対応",
      "価格と性能のバランスが優秀"
    ],
    "amazon": "",
    "officialUrl": "https://jp.sharp/kuusei/products/kcu50/"
  },
  {
    "cat": "purifier",
    "maker": "シャープ",
    "model": "FU-U40",
    "name": "空気清浄機 Purefit",
    "price": 26778,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2.9,
      "power": 1.8,
      "care": 2,
      "eco": 2.8,
      "compact": 3,
      "multi": 2
    },
    "img": "https://tshop.r10s.jp/ecolotop/cabinet/shohin04/imgrc0125272082.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fthree-1-r%2Ffu-u40-w%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fthree-1-r%2Ffu-u40-w%2F",
    "point": "寝室・自室向けの静音スリムモデル",
    "features": [
      "脱臭性能とセンサー感度が優秀",
      "静音性が高く寝室向き",
      "スリムで置き場所を選ばない",
      "〜18畳対応"
    ],
    "officialUrl": "https://jp.sharp/kuusei/products/fuu40/",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B7%E3%83%A3%E3%83%BC%E3%83%97%20%E7%A9%BA%E6%B0%97%E6%B8%85%E6%B5%84%E6%A9%9F&tag=tanosiikitaic-22"
  },
  {
    "cat": "purifier",
    "maker": "ダイキン",
    "model": "MC557A",
    "name": "ストリーマ空気清浄機",
    "price": 53028,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 3,
      "eco": 1.8,
      "compact": 1,
      "multi": 2
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001872/4573535556954_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4573535556954%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4573535556954%2F",
    "point": "加湿なしで〜16畳（新基準）、5.8kgの軽量ストリーマ空気清浄機",
    "features": [
      "適用床面積 〜16畳（新基準）・8畳を12分で清浄",
      "ストリーマ＋TAFUフィルター（交換目安10年）",
      "本体5.8kgと軽く動かしやすい",
      "加湿機能なしで手入れがシンプル"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0HFMQFJ5K?tag=tanosiikitaic-22",
    "officialUrl": "https://www.ac.daikin.co.jp/cleanair/co"
  },
  {
    "cat": "purifier",
    "maker": "パナソニック",
    "model": "F-VXW55",
    "name": "加湿空気清浄機 ナノイーX搭載",
    "price": 46623,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.7,
      "care": 2,
      "eco": 1.7,
      "compact": 1,
      "multi": 3
    },
    "rank": 3,
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9099/4549980751855.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4549980751855%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4549980751855%2F",
    "point": "花粉撃退気流と上質な加湿にこだわる人へ",
    "features": [
      "ナノイーX 4.8兆搭載",
      "床上の花粉を吸い取る花粉撃退気流",
      "加湿クオリティが高い",
      "〜25畳対応（旧基準）"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0CL954B27?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/airrich/products/F-VXW55.html"
  },
  {
    "cat": "vacuum",
    "maker": "ダイソン",
    "model": "Micro Plus SV33",
    "name": "Dyson Micro Plus",
    "price": 60960,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 3,
      "care": 2,
      "eco": 1.7,
      "compact": 2.7,
      "multi": 3
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/jism/cabinet/0033/5025155082423.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjism%2F5025155082423-21-46756-n%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fjism%2F5025155082423-21-46756-n%2F",
    "point": "1.5kgの軽さにダイソンの吸引力",
    "features": [
      "本体約1.5kgの軽量ボディ",
      "ダイソンならではの強力吸引",
      "小回りが利いて掃除がラク",
      "ワンルーム〜2LDKに最適"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0DZ2R2T1L?tag=tanosiikitaic-22",
    "officialUrl": "https://www.dyson.co.jp/vacuum-cleaners/cordless/micro/plus-nickel-iron"
  },
  {
    "cat": "vacuum",
    "maker": "日立",
    "model": "PV-BL3P",
    "name": "ラクかるスティック",
    "price": 32280,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 2,
      "eco": 2.7,
      "compact": 2.8,
      "multi": 2
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9174/4549873218595.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmagoden%2Fpvbl3pc%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmagoden%2Fpvbl3pc%2F",
    "point": "スティック時1.1kg（本体のみ0.8kg）の軽さで毎日の掃除が苦にならない",
    "features": [
      "スティック時1.1kg・ハンディ時0.8kg",
      "高い所や隙間もラクに届く",
      "自走式ヘッドで軽い操作感",
      "運転時間は標準 約30分・強 約8分"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0GR4JYNTV?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/clean/lineup/pv-bl3p/feature01.html"
  },
  {
    "cat": "vacuum",
    "maker": "シャーク",
    "model": "EVOPOWER SYSTEM NEO+",
    "name": "エヴォパワーシステム NEO+",
    "price": 54999,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 1.6,
      "compact": 0.6,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/mobileshop1/cabinet/622356274975.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fgiga-web%2F64950%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fgiga-web%2F64950%2F",
    "point": "自動ゴミ収集ドック付きのハイエンド機",
    "features": [
      "ドックに戻すだけで自動ゴミ収集",
      "iQセンサーで吸引力を自動調整",
      "本体約1.7kg",
      "ハンディとしても使える2WAY"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0F8HDTNLT?tag=tanosiikitaic-22",
    "officialUrl": "https://www.sharkninja.jp/shark/stickcleaner/evopowersystem_neo/spec/"
  },
  {
    "cat": "vacuum",
    "maker": "アイリスオーヤマ",
    "model": "SCD-L3PD",
    "name": "マジカリーナ ゴミ回収ドック付き",
    "price": 44655,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 3,
      "eco": 2,
      "compact": 2,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/value-shopping/cabinet/11252016/4967576732918.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fnanshindo%2Fj227844%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fnanshindo%2Fj227844%2F",
    "point": "ゴミ自動回収ドック付き",
    "features": [
      "ゴミ捨ては最大約90日に1回でOK（メーカー公表）",
      "軽量で扱いやすい",
      "静電モップ付きモデルも選べる"
    ],
    "officialUrl": "https://www.irisohyama.co.jp/products/support/4967576732918",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20%E3%82%B3%E3%83%BC%E3%83%89%E3%83%AC%E3%82%B9%E6%8E%83%E9%99%A4%E6%A9%9F%20SCD-L3PD&tag=tanosiikitaic-22"
  },
  {
    "cat": "vacuum",
    "maker": "ダイソン",
    "model": "PencilVac Fluffycones SV50 FC",
    "name": "Dyson PencilVac Fluffycones",
    "price": 61290,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 3,
      "care": 2,
      "eco": 0.8,
      "compact": 2.6,
      "multi": 2
    },
    "rank": 3,
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001444/5025155116425_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F5025155116425%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F5025155116425%2F",
    "point": "本体3.8cm・全方位に動く世界最スリム",
    "features": [
      "前後2つのLEDで見えないホコリを可視化",
      "約9.5cmの低い家具下まで入る薄さ",
      "毛が絡まない4本の円すい形ブラシ",
      "ゴミを圧縮して舞い上げずに捨てられる"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0F7WJW98P?tag=tanosiikitaic-22",
    "officialUrl": "https://www.dyson.co.jp/vacuum-cleaners/powerbroom/pencilvac/fluffycones"
  },
  {
    "cat": "robot",
    "maker": "エコバックス",
    "model": "DEEBOT T50 PRO OMNI",
    "name": "DEEBOT T50 PRO OMNI",
    "price": 159800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 2.9,
      "eco": 2,
      "compact": 0.8,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/dejikura/cabinet/ir024/6970135034697.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fstore-ecovacs-japan%2Fddx67-12ee%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fstore-ecovacs-japan%2Fddx67-12ee%2F",
    "point": "吸引力15,000Pa、水拭きまで全自動のハイエンド機",
    "features": [
      "吸引力15,000Pa（メーカー公表）",
      "水拭き＋モップ洗浄・乾燥まで全自動",
      "ゴミ収集ドック付きで手間いらず",
      "セールで大幅値下げされることも"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0DRVBP6B2?tag=tanosiikitaic-22",
    "officialUrl": "https://www.ecovacs.com/jp/deebot-robotic-vacuum-cleaner/deebot-t50-pro-omni-white"
  },
  {
    "cat": "robot",
    "maker": "シャオミ",
    "model": "H50 Pro",
    "name": "ロボット掃除機 H50 Pro",
    "price": 69800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 2.9,
      "eco": 3,
      "compact": 0.8,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/xiaomiofficial/cabinet/14067582/14281728/14281739/roll-1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fxiaomiofficial%2Fm69967%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fxiaomiofficial%2Fm69967%2F",
    "point": "全自動ステーション付きで7万円を切る新モデル",
    "features": [
      "吸引力15,000Pa・129°広角レーザーで障害物を回避",
      "自動ゴミ収集＋モップ自動洗浄・乾燥のオールインワンステーション",
      "伸びるサイドブラシとモップで壁際・コーナーまで",
      "カーペットを検知してモップを自動で持ち上げ"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0HMHQ5P53?tag=tanosiikitaic-22",
    "officialUrl": "https://www.mi.com/jp/product/xiaomi-robot-vacuum-h50-pro/"
  },
  {
    "cat": "robot",
    "maker": "アイロボット",
    "model": "Roomba Mini",
    "name": "ルンバ Mini（AutoEmpty 充電ステーション付き）",
    "price": 43780,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2.6,
      "eco": 2,
      "compact": 3,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_540/0885155053053_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F0885155053053%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F0885155053053%2F",
    "point": "最小ルンバに、ゴミを自動で捨てる充電ステーション付き",
    "features": [
      "ルンバ史上最小の本体 24.5×24.5×高さ9.2cm・約2kg",
      "AutoEmpty充電ステーションが最大3か月分のゴミを紙パックへ自動排出",
      "ClearView LiDARでマッピング・障害物回避",
      "吸引＋使い捨て床拭きシートで水拭き（市販シートも可）"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0GN2FQYQR?tag=tanosiikitaic-22",
    "officialUrl": "https://store.irobot-jp.com/item/F155260.html"
  },
  {
    "cat": "robot",
    "maker": "ロボロック",
    "model": "Qrevo L",
    "name": "Roborock Qrevo L",
    "price": 59800,
    "size": [
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.7,
      "care": 3,
      "eco": 1,
      "compact": 0.8,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/roborockjapandirect/cabinet/products/12574614/12574615/imgrc0130333896.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Froborockjapandirect%2F6936905903426%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Froborockjapandirect%2F6936905903426%2F",
    "point": "10,000Pa吸引＋4way全自動ドック",
    "features": [
      "10,000Paのパワフルな吸引力",
      "最大毎分200回転の2つの丸形モップ",
      "モップ洗浄・乾燥・給水・ゴミ収集を自動化",
      "ストラクチャードライトとLDSで回避・マッピング"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0F6NGXD99?tag=tanosiikitaic-22",
    "officialUrl": "https://jp.roborock.com/pages/roborock-qrevo-l"
  },
  {
    "cat": "robot",
    "maker": "Anker",
    "model": "Eufy Auto-Empty C10",
    "name": "Eufy Robot Vacuum Auto-Empty C10",
    "price": 29990,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.6,
      "care": 2.6,
      "eco": 3,
      "compact": 1.8,
      "multi": 2
    },
    "point": "3万円前後で、ゴミ捨てまで自動のレーザーマッピング機",
    "features": [
      "レーザーで部屋の地図を作り、進入禁止エリアもアプリで設定",
      "4000Paの吸引力と角で伸びるサイドブラシ",
      "自動ゴミ収集ステーション付き・厚さ約7.2cm"
    ],
    "img": "https://tshop.r10s.jp/matsukageya/cabinet/root_sniper_folder/sniper_folder_00066/imgrc0119793579.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fanker%2Ft2292%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fanker%2Ft2292%2F",
    "officialUrl": "https://www.ankerjapan.com/products/t2292",
    "amazon": "https://www.amazon.co.jp/s?k=Eufy%20Auto-Empty%20C10&tag=tanosiikitaic-22"
  },
  {
    "cat": "ricecooker",
    "maker": "象印",
    "model": "NW-QC10",
    "name": "IH炊飯ジャー 豪熱大火力 5.5合",
    "price": 29045,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 2,
      "eco": 2,
      "compact": 0.9,
      "multi": 2
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/yas-online/cabinet/11334967/4974305232342.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F6614975017%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F6614975017%2F",
    "point": "人気機NW-QB10と仕様が同じ2026年9月発売の後継機",
    "features": [
      "大火力IH・黒まる厚釜（1.7mm）・内釜3年保証",
      "IHの強火で甘みのある炊き上がり",
      "メニュー豊富で炊き分け可能",
      "5.5合でファミリーに最適"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0HCL87WNM?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/rice/ricecooker/nw-qc/"
  },
  {
    "cat": "ricecooker",
    "maker": "タイガー",
    "model": "JPV-X100",
    "name": "圧力IHジャー炊飯器〈炊きたて〉",
    "price": 32800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.9,
      "care": 3,
      "eco": 2,
      "compact": 0.8,
      "multi": 2
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/den-mart/cabinet/item_photo3/6a100e049fb1c.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-shop1one%2F4904710443415%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-shop1one%2F4904710443415%2F",
    "point": "圧力IHでもちもち食感、手入れもラク",
    "features": [
      "圧力IHでもちもちの炊き上がり",
      "内ぶた・内なべの2点洗いでお手入れ簡単",
      "粒立ち炊飯で冷めてもおいしい",
      "内なべの内面コーティングは3年保証"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0H6M2MMWX?tag=tanosiikitaic-22",
    "officialUrl": "https://www.tiger-corporation.com/ja/jpn/product/rice-cooker/jpv-x/"
  },
  {
    "cat": "ricecooker",
    "maker": "パナソニック",
    "model": "SR-N510E",
    "name": "おどり炊き 可変圧力IH炊飯器 5.5合",
    "price": 43959,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 1.8,
      "care": 2,
      "eco": 2,
      "compact": 1.8,
      "multi": 2
    },
    "point": "2〜3人暮らしにちょうどいい圧力IH",
    "features": [
      "圧力IH「おどり炊き」でふっくら食感",
      "2〜3人分にちょうどいい5.5合サイズ",
      "ダイヤモンド竈釜（釜厚2.2mm）",
      "可変圧力IH・炊飯容量0.5〜5.5合"
    ],
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9236_01/4550719160626_01.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4550719160626%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4550719160626%2F",
    "officialUrl": "https://panasonic.jp/suihan/products/SR-N510E/spec.html",
    "amazon": "https://www.amazon.co.jp/dp/B0GX3FRHR3?tag=tanosiikitaic-22"
  },
  {
    "cat": "ricecooker",
    "maker": "タイガー",
    "model": "JBH-G102",
    "name": "マイコン炊飯器〈炊きたて〉5.5合",
    "price": 9689,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 0.8,
      "care": 2,
      "eco": 3,
      "compact": 1,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_158/4904710429082_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdenkichiweb%2F4904710429082%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdenkichiweb%2F4904710429082%2F",
    "point": "9千円台で買える定番マイコン機",
    "features": [
      "9千円台の手頃な価格",
      "シンプル操作で使いやすい",
      "遠赤黒厚釜採用",
      "コスパ最優先ならこれ"
    ],
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%20%E7%82%8A%E9%A3%AF%E5%99%A8%20JBH-G102&tag=tanosiikitaic-22",
    "officialUrl": "https://www.tiger-corporation.com/ja/jpn/product/rice-cooker/jbh-g2/"
  },
  {
    "cat": "ricecooker",
    "maker": "タイガー",
    "model": "JRX-S100",
    "name": "土鍋ご泡火炊き",
    "price": 84480,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 3,
      "care": 2,
      "eco": 1,
      "compact": 0.8,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/e-cutestyle/cabinet/img051/p000000909871_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-cutestyle%2Fp000000909871%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-cutestyle%2Fp000000909871%2F",
    "point": "本物の土鍋で炊く最高峰の一杯",
    "features": [
      "本土鍋の遠赤外線と泡立ちで炊く",
      "雑誌「家電批評」の高級炊飯器部門でBEST BUY（メーカー公表）",
      "ごはんの香り・甘みが別格",
      "お米にこだわり抜きたい人へ"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0FZY9ZQ6J?tag=tanosiikitaic-22",
    "officialUrl": "https://www.tiger-corporation.com/ja/jpn/product/rice-cooker/jrx-s/"
  },
  {
    "cat": "kettle",
    "maker": "ティファール",
    "model": "ジャスティン ロック 1.2L",
    "name": "ジャスティン ロック 1.2L",
    "price": 6555,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 2,
      "care": 2,
      "eco": 2,
      "compact": 1,
      "multi": 1
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9125/3045387293079.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcompmoto-r%2F3045387293079%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fcompmoto-r%2F3045387293079%2F",
    "point": "カップ1杯約1分で沸く1.2Lの定番",
    "features": [
      "カップ1杯分が約1分で沸騰",
      "転倒お湯もれロック機能",
      "1.2Lでファミリーにも十分",
      "消費電力1,250W"
    ],
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%86%E3%82%A3%E3%83%95%E3%82%A1%E3%83%BC%E3%83%AB%20%E9%9B%BB%E6%B0%97%E3%82%B1%E3%83%88%E3%83%AB%20%E3%82%B8%E3%83%A3%E3%82%B9%E3%83%86%E3%82%A3%E3%83%B3%20%E3%83%AD%E3%83%83%E3%82%AF%201.2L&tag=tanosiikitaic-22",
    "officialUrl": "https://www.t-fal.co.jp/kettle/products/justine-lock-7211419308/"
  },
  {
    "cat": "kettle",
    "maker": "象印",
    "model": "STAN. CK-PA08",
    "name": "STAN. 電気ケトル 0.8L",
    "price": 8719,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 3,
      "eco": 2,
      "compact": 2.6,
      "multi": 1
    },
    "rank": 3,
    "img": "https://tshop.r10s.jp/payoff/cabinet/muryou_07/b07854.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fendless02%2F4974305230799%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fendless02%2F4974305230799%2F",
    "point": "カップ1杯約60秒の速さとデザイン性を両立",
    "features": [
      "満水0.8Lで約4分・カップ1杯約60秒で沸騰",
      "転倒湯もれ防止など安全設計",
      "ハンドドリップしやすい注ぎ口",
      "インテリアに映えるSTAN.デザイン"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0FH6DQ7FW?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/corp/news/2025/250818/STAN.html"
  },
  {
    "cat": "kettle",
    "maker": "ティファール",
    "model": "アプレシア ロック KO6401JP",
    "name": "アプレシア ロック 0.8L",
    "price": 4003,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 2,
      "eco": 3,
      "compact": 2.8,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/ksdenki/cabinet/images/n0000000001/3045387293147_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F3045387293147%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F3045387293147%2F",
    "point": "コンパクトで一人暮らしにちょうどいい",
    "features": [
      "0.8Lの省スペースサイズ",
      "転倒お湯もれロック付き",
      "軽くて扱いやすい",
      "本体約770gの軽さ"
    ],
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%86%E3%82%A3%E3%83%95%E3%82%A1%E3%83%BC%E3%83%AB%20%E3%82%A2%E3%83%97%E3%83%AC%E3%82%B7%E3%82%A2%20%E3%83%AD%E3%83%83%E3%82%AF%20KO6401JP&tag=tanosiikitaic-22",
    "officialUrl": "https://www.t-fal.co.jp/kettle/products/aprecia-lock-7211419314/"
  },
  {
    "cat": "kettle",
    "maker": "象印",
    "model": "CK-VB15",
    "name": "電気ケトル 1.5L",
    "price": 6600,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 3,
      "eco": 3,
      "compact": 0.6,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001522/4974305230997_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4974305230997%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4974305230997%2F",
    "point": "安全機能全部入りの大容量モデル",
    "features": [
      "1.5Lの大容量でファミリー向け",
      "転倒湯もれ防止・本体二重構造",
      "蒸気セーブ構造で蒸気の量を抑える",
      "ハイパワー1300Wで満水1.5Lを約7分で沸かす"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0FH6HBN65?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/pot_kettle/kettle/ck-vb/"
  },
  {
    "cat": "kettle",
    "maker": "山善",
    "model": "EGL-C1281",
    "name": "温度調節電気ケトル 0.8L",
    "price": 8980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.6,
      "power": 3,
      "care": 2,
      "eco": 2,
      "compact": 1.6,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/yamazenkaden/cabinet/main-img/018/main-s4x25.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamazenkaden%2F76033%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamazenkaden%2F76033%2F",
    "point": "1℃単位の温度調節でコーヒー党に人気",
    "features": [
      "50〜100℃を1℃単位で設定可能",
      "細口ノズルでドリップしやすい",
      "保温機能付き",
      "1200Wのハイパワー"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0BR3PTQHG?tag=tanosiikitaic-22",
    "officialUrl": "https://book.yamazen.co.jp/product/detail/I00003952"
  },
  {
    "cat": "dryer",
    "maker": "パナソニック",
    "model": "EH-NA0K",
    "name": "ヘアードライヤー ナノケア",
    "price": 34967,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 2
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/panasonic-store/cabinet/banner/thumb/eh-na0k_004.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4549980975022%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4549980975022%2F",
    "point": "高浸透ナノイーでうるおい最高峰",
    "features": [
      "高浸透ナノイーで髪にうるおい",
      "人気ランキング常連の定番",
      "スマートセンシングで熱をコントロール",
      "仕上がり重視ならこれ"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0FHGWST7P?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/hair/products/EH-NA0K.html"
  },
  {
    "cat": "dryer",
    "maker": "パナソニック",
    "model": "EH-NA0J",
    "name": "ヘアードライヤー ナノケア（旧モデル）",
    "price": 32600,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 1
    },
    "point": "EH-NA0Kの1世代前。流通量が減った旧モデル",
    "features": [
      "EH-NA0Kとほぼ同機能",
      "メーカー公式はEH-NA0Kへ案内中（2025年9月に世代交代）",
      "高浸透ナノイー搭載",
      "新品の数が減り、EH-NA0Kより高くなることもある"
    ],
    "img": "https://tshop.r10s.jp/alljapan-online-shop/cabinet/kaden/08229209/imgrc0096194198.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmedicell51%2F4549980652961%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmedicell51%2F4549980652961%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%83%98%E3%82%A2%E3%83%89%E3%83%A9%E3%82%A4%E3%83%A4%E3%83%BC%20%E3%83%8A%E3%83%8E%E3%82%B1%E3%82%A2%20EH-NA0J&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/hair/products/EH-NA0J.html"
  },
  {
    "cat": "dryer",
    "maker": "コイズミ",
    "model": "KHD-B200",
    "name": "ハイスピードドライヤー IMPULSE",
    "price": 9840,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 2.9,
      "multi": 2
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/ksdenki/cabinet/images/n0000000042/4981747085443_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4981747085443%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4981747085443%2F",
    "point": "約375gの軽量ボディに温冷自動切替を搭載したコスパ機",
    "features": [
      "BLDCモーターで最大10万回転/分のパワフルな風",
      "HOT/SCALP/AUTO H&C/COOLの4モード切替",
      "温冷自動切替で熱ダメージを抑制",
      "約375gの軽量ボディで旅行にも便利"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0FXK2BRLJ?tag=tanosiikitaic-22",
    "officialUrl": "https://www.koizumiseiki.jp/products/detail/1562"
  },
  {
    "cat": "dryer",
    "maker": "ダイソン",
    "model": "Supersonic Travel",
    "name": "Dyson Supersonic Travel",
    "price": 42799,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 2.8,
      "care": 2,
      "eco": 2,
      "compact": 2.6,
      "multi": 2
    },
    "rank": 3,
    "point": "小型軽量で持ち運びやすく、100〜240Vで海外でも使える",
    "features": [
      "従来のダイソンドライヤーより32%小さく25%軽い",
      "風量は抑えめだがAir Multiplierで高圧・高速の風",
      "過度な熱を防ぐインテリジェント・ヒートコントロール",
      "100〜240V対応で海外でも使える"
    ],
    "img": "https://tshop.r10s.jp/dyson/cabinet/product/13066113/kf09_gallery_10.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdyson%2F492452-01%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdyson%2F492452-01%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0GV2XFS51?tag=tanosiikitaic-22",
    "officialUrl": "https://www.dyson.co.jp/hair-care/hair-dryers/supersonic-travel/ceramic-pink"
  },
  {
    "cat": "dryer",
    "maker": "パナソニック",
    "model": "EH-NE7N",
    "name": "イオニティ 大風量ドライヤー",
    "price": 7480,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 1,
      "eco": 3,
      "compact": 1.8,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/hmy-select/cabinet/steamer/2025q3/eh-ne7n_001.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719001479%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719001479%2F",
    "point": "1万円以下で大風量1.6m³/分",
    "features": [
      "風量1.6m³/分の速乾クラス",
      "Wミネラル&マイナスイオン搭載",
      "低温ケアモード付き",
      "コスパと速乾の両立"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0FRQV5XB2?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/hair/products/EH-NE7N.html"
  },
  {
    "cat": "toothbrush",
    "maker": "フィリップス",
    "model": "ソニッケアー プロテクトクリーン",
    "name": "ソニッケアー プロテクトクリーン",
    "price": 9980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 3,
      "eco": 2,
      "compact": 2,
      "multi": 0.8
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/trend-line-store/cabinet/imgrc0117273484.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftrend-line-store%2F8710103994473%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ftrend-line-store%2F8710103994473%2F",
    "point": "音波水流で歯ぐきにやさしい定番機",
    "features": [
      "毎分約31,000回の音波振動",
      "歯間・歯周ポケットの汚れもケア",
      "過圧防止センサー搭載",
      "迷ったらこれの定番モデル"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B09JYMGMPT?tag=tanosiikitaic-22",
    "officialUrl": "https://www.philips.co.jp/c-e/pe/oral-healthcare/protectclean.html"
  },
  {
    "cat": "toothbrush",
    "maker": "ブラウン",
    "model": "オーラルB iO4",
    "name": "オーラルB iO4",
    "price": 10780,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 2,
      "eco": 2,
      "compact": 2,
      "multi": 1.8
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_379/4210201442196_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F4210201442196%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F4210201442196%2F",
    "point": "回転式のパワフル洗浄で磨き残しなし",
    "features": [
      "丸型ブラシの回転＋遠心マイクロモーション",
      "歯科クリーニング後のような磨き上がり",
      "押し付け防止センサーが赤・緑・白で圧をガイド",
      "iOシリーズの中価格帯モデル"
    ],
    "officialUrl": "https://www.oralb.braun.co.jp/ja-jp/products/electric-toothbrushes/oral-b-io-series-4-electric-toothbrush",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%20%E3%82%AA%E3%83%BC%E3%83%A9%E3%83%ABB%20%E9%9B%BB%E5%8B%95%E6%AD%AF%E3%83%96%E3%83%A9%E3%82%B7&tag=tanosiikitaic-22"
  },
  {
    "cat": "toothbrush",
    "maker": "フィリップス",
    "model": "ソニッケアー 3100",
    "name": "ソニッケアー 3100",
    "price": 8910,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 3,
      "eco": 3,
      "compact": 3,
      "multi": 0.8
    },
    "img": "https://tshop.r10s.jp/onhome/cabinet/08607899/imgrc0078474330.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhobinavi%2F8710103995470%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fhobinavi%2F8710103995470%2F",
    "point": "1万円以下で買える音波式エントリー",
    "features": [
      "音波式をこの価格で",
      "USB充電対応で旅行にも",
      "過圧防止センサー付き",
      "電動歯ブラシデビューに最適"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0CZDVSHFD?tag=tanosiikitaic-22",
    "officialUrl": "https://www.documents.philips.com/assets/20220818/4d0b3cd08bbd4c20939daef5005959c1.pdf"
  },
  {
    "cat": "toothbrush",
    "maker": "ブラウン",
    "model": "オーラルB すみずみクリーン",
    "name": "オーラルB すみずみクリーン",
    "price": 2711,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 2,
      "care": 1,
      "eco": 3,
      "compact": 3,
      "multi": 0.8
    },
    "img": "https://tshop.r10s.jp/ksdenki/cabinet/images/n0000000002/4210201438458_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4210201438458%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4210201438458%2F",
    "point": "3千円以下の回転式入門機",
    "features": [
      "回転式のパワフル洗浄を手頃に",
      "替えブラシも安くて続けやすい",
      "シンプル操作",
      "まず試したい人にぴったり"
    ],
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%AA%E3%83%BC%E3%83%A9%E3%83%ABB+%E3%81%99%E3%81%BF%E3%81%9A%E3%81%BF%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%B3+%E3%83%9E%E3%83%AB%E3%83%81%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3&tag=tanosiikitaic-22",
    "officialUrl": "https://www.oralb.braun.co.jp/ja-jp/product-collections/electric-toothbrushes/vitality"
  },
  {
    "cat": "toothbrush",
    "maker": "ブラウン",
    "model": "iOM10442ADCB",
    "name": "オーラルB iO10",
    "price": 50080,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 1,
      "compact": 2,
      "multi": 3
    },
    "img": "https://tshop.r10s.jp/akibasoko/cabinet/imgrc0085601581.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fwantobe%2Fiom10442adcb%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fwantobe%2Fiom10442adcb%2F",
    "point": "AIガイド付きの最上位フラッグシップ",
    "features": [
      "AIが磨き残しをリアルタイム表示",
      "押し付けすぎを3色で知らせる圧力センサー",
      "充電機能付きトラベルケース付き",
      "口腔ケアを極めたい人へ"
    ],
    "officialUrl": "https://www.oralb.braun.co.jp/ja-jp/products/electric-toothbrushes/oral-b-io-series-10-electric-toothbrush",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%20%E3%82%AA%E3%83%BC%E3%83%A9%E3%83%ABB%20%E9%9B%BB%E5%8B%95%E6%AD%AF%E3%83%96%E3%83%A9%E3%82%B7&tag=tanosiikitaic-22"
  },
  {
    "cat": "circulator",
    "maker": "バルミューダ",
    "model": "GreenFan C2",
    "name": "GreenFan C2 サーキュレーター",
    "price": 34100,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 2,
      "eco": 2,
      "compact": 1.8,
      "multi": 2
    },
    "rank": 3,
    "point": "静音と美しいデザインの高級サーキュレーター",
    "features": [
      "寝室でも気にならない静音性",
      "GreenFanの技術を活かした心地よい送風",
      "インテリアに溶け込むデザイン",
      "コンパクトで持ち運びやすい"
    ],
    "img": "https://tshop.r10s.jp/gbft-ltd/cabinet/image35/5z-fym8-dkvd_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Froomy%2Fmtb19jun27b01%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Froomy%2Fmtb19jun27b01%2F",
    "amazon": "https://www.amazon.co.jp/dp/B07T3KH7G4?tag=tanosiikitaic-22",
    "officialUrl": "https://www.balmuda.com/jp/greenfan-c2/spec"
  },
  {
    "cat": "circulator",
    "maker": "無印良品",
    "model": "MJ-OCFG06",
    "name": "360度首振りサーキュレーター 6畳",
    "price": 4990,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 0.6,
      "care": 2,
      "eco": 1.9,
      "compact": 2.6,
      "multi": 1
    },
    "point": "5,000円以下で買える無印のシンプル定番",
    "features": [
      "360度首振りで空気をまんべんなく循環",
      "飽きのこない無印デザイン",
      "6畳の個室にちょうどいい",
      "静音設計"
    ],
    "img": "https://tshop.r10s.jp/mujirushi-ryohin/cabinet/item34/4550584865336.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmujirushi-ryohin%2F4550584865336%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmujirushi-ryohin%2F4550584865336%2F",
    "officialUrl": "https://www.muji.com/jp/ja/store/cmdty/detail/4550584865336",
    "amazon": ""
  },
  {
    "cat": "fan",
    "maker": "シャープ",
    "model": "PJ-U3DS",
    "name": "プラズマクラスター扇風機 DC",
    "price": 16498,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 2,
      "care": 2,
      "eco": 2.7,
      "compact": 1.6,
      "multi": 2
    },
    "rank": 3,
    "point": "プラズマクラスターで空気もきれいにするDC扇",
    "features": [
      "プラズマクラスター7000搭載",
      "DCモーターで静音・省エネ",
      "部屋干しの消臭にも活躍",
      "コスパの高い1.7万円以下"
    ],
    "img": "https://tshop.r10s.jp/ei-one/cabinet/syouhin_seikatu/03265069/imgrc0137633654.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4550556198226%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4550556198226%2F",
    "officialUrl": "https://jp.sharp/pci_fan/products/pj-u3ds/spec/",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B7%E3%83%A3%E3%83%BC%E3%83%97%20%E6%89%87%E9%A2%A8%E6%A9%9F&tag=tanosiikitaic-22"
  },
  {
    "cat": "fan",
    "maker": "ドウシシャ",
    "model": "K-F28AY",
    "name": "カモメファン リビングファン",
    "price": 25300,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 2
    },
    "point": "カモメの羽根から生まれたやわらかい微風",
    "features": [
      "カモメの羽根を模した独自形状で自然な風",
      "業界トップクラスの静音性",
      "羽根が外せてお手入れ簡単",
      "コードレスでも使えるモデルあり"
    ],
    "img": "https://tshop.r10s.jp/doshisha-marche/cabinet/kamome/p10/k-f28ay-4700.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdoshisha-marche%2Fk-f28ay%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdoshisha-marche%2Fk-f28ay%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%89%E3%82%A6%E3%82%B7%E3%82%B7%E3%83%A3%20%E3%82%AB%E3%83%A2%E3%83%A1%E3%83%95%E3%82%A1%E3%83%B3%20K-F28AY&tag=tanosiikitaic-22",
    "officialUrl": "https://www.kamome-d.jp/kamomefan/k-f28ay/"
  },
  {
    "cat": "fan",
    "maker": "アイリスオーヤマ",
    "model": "LFD-307L",
    "name": "リモコン式DCリビング扇",
    "price": 7980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 2,
      "eco": 3,
      "compact": 2,
      "multi": 1
    },
    "point": "1万円弱で買えるDC扇風機の低価格モデル",
    "features": [
      "DCモーター搭載でこの価格",
      "風量調節も細かくできる",
      "リモコン・タイマー付き",
      "コスパ最優先ならこれ"
    ],
    "img": "https://tshop.r10s.jp/emedama/cabinet/4574/4967576774574_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkadenrand%2F538969%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fkadenrand%2F538969%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0F5PZN96T?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/tower-fan-fan/living-fan/remote-controlled-living-fan"
  },
  {
    "cat": "humidifier",
    "maker": "シャープ",
    "model": "HV-T55",
    "name": "プラズマクラスター加湿器",
    "price": 15800,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 3,
      "eco": 1.8,
      "compact": 1,
      "multi": 2
    },
    "rank": 3,
    "point": "上からも注げる「どっちも給水」。ハイブリッド式で電気代も控えめ",
    "features": [
      "加湿量 強550mL/h／静音200mL/h・タンク約4.0L",
      "適用床面積 木造和室〜9畳／プレハブ洋室〜15畳",
      "上からも下からも注げる「どっちも給水」",
      "消費電力 強190W／静音12W／エコ強24W",
      "電気代 強 約5.9円/時・静音 約0.37円/時（31円/kWh）",
      "プラズマクラスター7000・連続加湿 強7.2h／静音19h"
    ],
    "img": "https://tshop.r10s.jp/kabuozaki/cabinet/09052302/imgrc0126295884.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4550556140669%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4550556140669%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FPWXNQ3G?tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/kashitsu/products/hvt55/"
  },
  {
    "cat": "humidifier",
    "maker": "象印",
    "model": "EE-TC60",
    "name": "スチーム式加湿器 ハイパワー 4.0L",
    "price": 29480,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 0.8,
      "power": 2.6,
      "care": 3,
      "eco": 0.6,
      "compact": 1,
      "multi": 2
    },
    "point": "広いリビング向けのハイパワースチーム式（600mL/h）",
    "features": [
      "定格加湿能力600mL/h・タンク約4.0L",
      "適用床面積 木造和室〜10畳／プレハブ洋室〜17畳",
      "連続加湿 強6h／中10h／弱（静音）20h",
      "消費電力 加湿時450W／湯沸かし立ち上げ時985W",
      "フィルター不要・広口容器でお手入れ簡単"
    ],
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9303/4974305232502.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4974305232502%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4974305232502%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HGFKGF2N?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/life/humidifier/ee-tc/"
  },
  {
    "cat": "dehumidifier",
    "maker": "パナソニック",
    "model": "F-YEX120B",
    "name": "エコ・ハイブリッド方式 衣類乾燥除湿機",
    "price": 69935,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 2,
      "eco": 3,
      "compact": 1,
      "multi": 3
    },
    "point": "消費電力を約69%削減。1年中カラッと乾かす省エネ機",
    "features": [
      "エコ・ハイブリッド方式で除湿205W／225W(50/60Hz)",
      "定格除湿 10.5／12.5L/日（50/60Hz）",
      "約2kgの洗濯物を速乾90分（梅雨時）",
      "ナノイーX 48兆・ツインルーバー",
      "タンク約3.2L・連続排水に対応",
      "583×370×225mm・13.0kg"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001279/4549980784358_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F394451013%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F394451013%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0D1764L6D?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/joshitsu/products/F-YEX120B.html"
  },
  {
    "cat": "dehumidifier",
    "maker": "シャープ",
    "model": "CV-UH160",
    "name": "ハイブリッド式除湿機 プラズマクラスター",
    "price": 64800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.9,
      "care": 2,
      "eco": 2,
      "compact": 0.8,
      "multi": 3
    },
    "point": "夏も冬も使える年中速乾タイプ",
    "features": [
      "ハイブリッド式で季節を問わず速乾",
      "除湿は最大16L/日（60Hz）、衣類乾燥は約54分（2kg・梅雨時）",
      "プラズマクラスターで生乾き臭対策",
      "移動しやすいキャスター付き"
    ],
    "img": "https://tshop.r10s.jp/nanahachi/cabinet/kadencamera/cv-uh160-w.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fgiga-web%2F68242%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fgiga-web%2F68242%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0H5JZZKD7?tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/joshitsu/products/cv-uh160/"
  },
  {
    "cat": "dehumidifier",
    "maker": "アイリスオーヤマ",
    "model": "IJD-I50",
    "name": "サーキュレーター衣類乾燥除湿機",
    "price": 26447,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 1.6,
      "care": 2,
      "eco": 3,
      "compact": 2.8,
      "multi": 3
    },
    "point": "送風+除湿のW効果で部屋干しが早く乾く",
    "features": [
      "サーキュレーターと除湿機の1台2役",
      "風を直接当てて部屋干しを時短",
      "楽天ランキング常連の人気機",
      "2万円台の手頃な価格"
    ],
    "img": "https://tshop.r10s.jp/irisplaza-r/cabinet/12113165/imgrc0112889968.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmatsuyoshi-web%2F00315141%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmatsuyoshi-web%2F00315141%2F",
    "amazon": "https://www.amazon.co.jp/dp/B07RVT4BK3?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/dehumidifier/dehumidifier-with-circulator/circulator-clothes-drying-dehumidifier"
  },
  {
    "cat": "purifier",
    "maker": "ダイキン",
    "model": "MCK707A",
    "name": "加湿ストリーマ空気清浄機",
    "price": 67800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 3,
      "eco": 1.6,
      "compact": 1,
      "multi": 3
    },
    "point": "ツインストリーマ搭載、加湿700mL/hの21畳（新基準）対応モデル",
    "features": [
      "適用床面積 21畳（新基準）・8畳を9分で清浄",
      "加湿量700mL/h・タンク約3.4L",
      "ツインストリーマとPM2.5センサー搭載",
      "スマホ接続・エアコン連動に対応"
    ],
    "img": "https://tshop.r10s.jp/denkichiweb/cabinet/13814909/4573535586852_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4573535586852%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4573535586852%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HFMFXGXD?tag=tanosiikitaic-22",
    "officialUrl": "https://www.ac.daikin.co.jp/cleanair/hg"
  },
  {
    "cat": "purifier",
    "maker": "Levoit",
    "model": "Core 300S",
    "name": "スマート空気清浄機",
    "price": 17980,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.6,
      "power": 2,
      "care": 2,
      "eco": 2.6,
      "compact": 3,
      "multi": 3
    },
    "point": "静音・スマホ連携のコンパクト機",
    "features": [
      "最小24dBの静音運転",
      "スマホアプリ・音声操作対応",
      "コンパクトで寝室・個室向き",
      "世界的に人気の新興ブランド"
    ],
    "img": "https://tshop.r10s.jp/ryohinseikatsukan/cabinet/levoit-od/05.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fryohinseikatsukan%2Ftsuhan-123-c300s%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fryohinseikatsukan%2Ftsuhan-123-c300s%2F",
    "amazon": "https://www.amazon.co.jp/dp/B092D322HR?tag=tanosiikitaic-22",
    "officialUrl": "https://vesync.jp/products/levoit-airpurifier-core-300s"
  },
  {
    "cat": "purifier",
    "maker": "ブルーエア",
    "model": "Blue Max 3250i",
    "name": "Blue Max 3250i 空気清浄機",
    "price": 27500,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 2.6,
      "care": 2,
      "eco": 2,
      "compact": 2,
      "multi": 2
    },
    "point": "北欧ブランドの高性能フィルター",
    "features": [
      "微細粒子まで捕集する高性能フィルター",
      "オートモードで自動運転",
      "北欧デザインで置き場所を選ばない",
      "花粉・PM2.5対策に強い"
    ],
    "img": "https://tshop.r10s.jp/blueair/cabinet/airpurifiers/new_thum/b-110157.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fblueair%2Fb-110157%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fblueair%2Fb-110157%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0G81FHVBL?tag=tanosiikitaic-22",
    "officialUrl": "https://store.blueair.jp/category/BLUE_MAX/110157.html"
  },
  {
    "cat": "vacuum",
    "maker": "パナソニック",
    "model": "MC-NX500K",
    "name": "セパレート型コードレス掃除機",
    "price": 69935,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 3,
      "eco": 1.9,
      "compact": 1.9,
      "multi": 3
    },
    "point": "ゴミ捨て自動、クリーンドックで手間いらず",
    "features": [
      "ドックに戻すだけで自動ゴミ収集",
      "スティック時1.2kgの軽さ",
      "ドック側は紙パック式でゴミ捨ての手間最小",
      "スゴ取れセンサーとLEDライトで取り残しを防ぐ"
    ],
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_517/4550719036754_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fpanasonic-store%2Fmc-nx500k-a%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fpanasonic-store%2Fmc-nx500k-a%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0G2XZ3JDK?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/soji/products/MC-NX500K.html"
  },
  {
    "cat": "vacuum",
    "maker": "日立",
    "model": "PV-BL50P",
    "name": "パワかるスティック",
    "price": 44800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 2,
      "eco": 2.6,
      "compact": 1,
      "multi": 2
    },
    "point": "軽さとパワーを両立した日立の上位機",
    "features": [
      "軽量1.4kgのボディに強力モーター",
      "前後左右から吸う4方向吸引",
      "自走式ヘッドでラクに進む",
      "前と左右を照らす緑色LEDライト"
    ],
    "img": "https://tshop.r10s.jp/087481ai/cabinet/nrmsimg5/2100000017873.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmagoden%2Fpvbl50pc%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmagoden%2Fpvbl50pc%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%97%A5%E7%AB%8B%20PV-BL50P&tag=tanosiikitaic-22",
    "officialUrl": "https://www.kadenova.global/ja-jp/hitachi/clean/lineup/pv-bl50p/"
  },
  {
    "cat": "vacuum",
    "maker": "マキタ",
    "model": "CL107FDSHW",
    "name": "充電式クリーナー",
    "price": 15910,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1,
      "care": 2,
      "eco": 2.7,
      "compact": 2.8,
      "multi": 1
    },
    "point": "サッと使える軽さでプロにも人気の定番",
    "features": [
      "約1.1kgの軽量ボディ",
      "紙パック式でゴミ捨て簡単",
      "バッテリーは工具と共用可能",
      "2万円以下のロングセラー"
    ],
    "img": "https://tshop.r10s.jp/yamamura/cabinet/point3/cl107fdshw-main.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamamura%2Fcl107fdshw01%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamamura%2Fcl107fdshw01%2F",
    "amazon": "https://www.amazon.co.jp/dp/B01LWLI39X?tag=tanosiikitaic-22",
    "officialUrl": "https://www.makita.co.jp/product/detail/?model=CL107FD"
  },
  {
    "cat": "robot",
    "maker": "SwitchBot",
    "model": "K11+",
    "name": "ロボット掃除機 K11+",
    "price": 21998,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 2.6,
      "eco": 2,
      "compact": 3,
      "multi": 3
    },
    "rank": 3,
    "point": "世界最小クラスがさらにパワフルに、狭い部屋・家具の多い家に",
    "features": [
      "6000Paの強力吸引（前モデルの2倍）",
      "直径24.8cmの世界最小クラス",
      "静音設計（運転音45dB以下・メーカー公表）で夜も使いやすい",
      "ゴミ収集ドック付きで一人暮らしのワンルームに最適"
    ],
    "img": "https://tshop.r10s.jp/biccamera/cabinet/product/13219/00000014193275_a01.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F0810150544824%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F0810150544824%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0F8VWZ2J6?tag=tanosiikitaic-22",
    "officialUrl": "https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k11"
  },
  {
    "cat": "robot",
    "maker": "アイロボット",
    "model": "Roomba Mini Slim",
    "name": "ルンバ Mini Slim（SlimCharge 充電スタンド付き）",
    "price": 39800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 0.8,
      "eco": 3,
      "compact": 3,
      "multi": 2
    },
    "rank": 1,
    "point": "ルンバ史上最小。家具の下やすき間に入り込む入門機",
    "features": [
      "ルンバ史上最小の本体 24.5×24.5×高さ9.2cm・約2kg",
      "ClearView LiDARでマッピング、水拭き中はラグを自動で回避",
      "吸引＋使い捨て床拭きシートで水拭き（市販シートも可）",
      "立てて置けるSlimCharge充電スタンド（自動ゴミ収集なし）"
    ],
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_540/0885155053633_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F0885155053633%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F0885155053633%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0GN2RTSP1?tag=tanosiikitaic-22",
    "officialUrl": "https://store.irobot-jp.com/item/F115060.html"
  },
  {
    "cat": "ricecooker",
    "maker": "象印",
    "model": "NX-AB10",
    "name": "炎舞炊き 圧力IH 5.5合",
    "price": 107600,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 2,
      "eco": 1,
      "compact": 0.6,
      "multi": 3
    },
    "point": "炎舞炊きシリーズ。炎のゆらぎを再現して炊く極上ごはん",
    "features": [
      "3DローテーションIHで炎のゆらぎを再現",
      "鉄を仕込んだ豪炎かまど釜（2026年モデル）",
      "炊き分け圧力でメニュー豊富",
      "食感は15通りに炊き分け・保温は最長40時間"
    ],
    "img": "https://tshop.r10s.jp/asahiprocureace/cabinet/zojirushi/nx/nx-ab10-bz_top.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fgiga-web%2F67844%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fgiga-web%2F67844%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0H1VZDQ7G?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/rice/ricecooker/nx-ab/"
  },
  {
    "cat": "ricecooker",
    "maker": "象印",
    "model": "NP-GM05",
    "name": "IH炊飯ジャー 3合",
    "price": 17458,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 2.8,
      "multi": 1
    },
    "point": "一人暮らしにちょうどいい3合IH",
    "features": [
      "3合サイズで少量でもおいしく炊ける",
      "IH加熱でマイコンより格上の炊き上がり",
      "コンパクトで置き場所に困らない",
      "ランキング上位の定番3合機"
    ],
    "img": "https://tshop.r10s.jp/winkstore/cabinet/265000/264576.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdenkichiweb%2F4974305228000%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdenkichiweb%2F4974305228000%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DQPZ3Z4Y?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/rice/ricecooker/np-gm/"
  },
  {
    "cat": "kettle",
    "maker": "バルミューダ",
    "model": "The Pot KPT03JP",
    "name": "BALMUDA The Pot 0.55L",
    "price": 18920,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.6,
      "power": 2,
      "care": 2,
      "eco": 1,
      "compact": 3,
      "multi": 1
    },
    "point": "ドリップに最適なノズルと美しいデザイン",
    "features": [
      "コーヒードリップに最適な細口ノズル",
      "灯台のようにほんのり光る電源ランプ付き",
      "キッチンに映えるデザイン",
      "0.55Lの1〜2人用サイズ"
    ],
    "img": "https://tshop.r10s.jp/kazamidori/cabinet/products26/4560330113772.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fplywood%2F14949004%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fplywood%2F14949004%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0GZZKM8GQ?tag=tanosiikitaic-22",
    "officialUrl": "https://www.balmuda.com/jp/pot/spec"
  },
  {
    "cat": "kettle",
    "maker": "デロンギ",
    "model": "KBOV1240J",
    "name": "アイコナ・ヴィンテージ 電気ケトル 1.0L",
    "price": 8800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 2,
      "eco": 2,
      "compact": 1.8,
      "multi": 1
    },
    "point": "キッチンが華やぐイタリアンデザイン",
    "features": [
      "レトロで華やかなデザイン",
      "1.0Lで日常使いにちょうどいい",
      "注ぎやすい注ぎ口",
      "ギフトにも人気"
    ],
    "img": "https://tshop.r10s.jp/delonghi/cabinet/06618479/item/0210100062/0210100062_01.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdelonghi%2F0210100062%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdelonghi%2F0210100062%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0GX88CPFY?tag=tanosiikitaic-22",
    "officialUrl": "https://www.delonghi.com/ja-jp/p/KBOV1240J-BG.html"
  },
  {
    "cat": "dryer",
    "maker": "リファ",
    "model": "ビューテック ドライヤースマート ダブル",
    "name": "ReFa BEAUTECH DRYER SMART W",
    "price": 40000,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 3
    },
    "point": "サロン級の仕上がり、美容室でも採用",
    "features": [
      "センシングプログラムで熱ダメージを抑制",
      "サロン帰りのようなツヤ髪に",
      "コンパクト設計・海外電圧対応（AC100〜240V）",
      "美容感度の高い人に人気"
    ],
    "img": "https://tshop.r10s.jp/mtgec-beauty/cabinet/refa/refa_dryer_smart_w/imgrc0128428312.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmtgec-beauty%2F1382920101%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmtgec-beauty%2F1382920101%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FQ4Y2169?tag=tanosiikitaic-22",
    "officialUrl": "https://www.refa.net/item/refa_beautech_dryer_smart_w/"
  },
  {
    "cat": "dryer",
    "maker": "シャープ",
    "model": "IB-NP9",
    "name": "プラズマクラスタードライヤー",
    "price": 11000,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.7,
      "care": 3,
      "eco": 3,
      "compact": 1.8,
      "multi": 1
    },
    "point": "1万円前後でケア機能付きのコスパ機",
    "features": [
      "プラズマクラスターで髪の静電気を抑制",
      "大風量で速乾",
      "1万円前後の手頃な価格",
      "家族で使いやすいバランス型"
    ],
    "img": "https://tshop.r10s.jp/shopch-r/cabinet/item/ele/4000765255001/4000765255001-1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fshopch-r%2F4000765255001%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fshopch-r%2F4000765255001%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0B5Q44D28?tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/beauty/products/ibnp9/"
  },
  {
    "cat": "dryer",
    "maker": "サロニア",
    "model": "スピーディーイオンドライヤー SL-013",
    "name": "スピーディーイオンドライヤー",
    "price": 4940,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 3,
      "care": 1,
      "eco": 3,
      "compact": 2,
      "multi": 1
    },
    "point": "4千円台の大風量、SNSでも人気",
    "features": [
      "大風量でとにかく速く乾く",
      "マイナスイオン搭載",
      "4千円台の圧倒的コスパ",
      "シンプルでおしゃれなデザイン"
    ],
    "img": "https://tshop.r10s.jp/beautyeveryday/cabinet/heakea/11920277/salonia-iondryer3.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbearmarche%2F4582267399890-2%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fbearmarche%2F4582267399890-2%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DYNWMQ7F?tag=tanosiikitaic-22",
    "officialUrl": "https://salonia.jp/product/hair/dryerbrush/dryer/"
  },
  {
    "cat": "toothbrush",
    "maker": "パナソニック",
    "model": "EW-DP38",
    "name": "ドルツ 音波振動ハブラシ",
    "price": 26500,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 1,
      "compact": 2,
      "multi": 2.6
    },
    "point": "ヨコ磨き対応、日本メーカーの上位モデル",
    "features": [
      "歯科医推奨のヨコ磨きを再現",
      "付属の「歯間フィット」ブラシで歯と歯の間をケア",
      "W音波振動でパワフル洗浄",
      "防水（IPX7）・連続使用は約11〜22日間"
    ],
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_363/4550719010105_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fwinkstore%2F268989%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fwinkstore%2F268989%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FKFQZ2TW?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/teeth/products/EW-DP38.html"
  },
  {
    "cat": "toothbrush",
    "maker": "オムロン",
    "model": "HT-B304",
    "name": "音波式電動歯ブラシ",
    "price": 3580,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 3,
      "power": 1,
      "care": 2,
      "eco": 3,
      "compact": 3,
      "multi": 0.8
    },
    "point": "約46gの超軽量、初めての1本に",
    "features": [
      "約46gで手磨き感覚の軽さ",
      "4千円以下で音波式デビュー",
      "替えブラシが安く続けやすい",
      "持ち運びにも便利"
    ],
    "img": "https://tshop.r10s.jp/townland-neo/cabinet/dendouhaburasi/ht-b304-w-1-1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftownland-neo%2Fy-ht-b304-w%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ftownland-neo%2Fy-ht-b304-w%2F",
    "amazon": "https://www.amazon.co.jp/dp/B07HNH255V?tag=tanosiikitaic-22",
    "officialUrl": "https://store.healthcare.omron.co.jp/item/HT_B304_W.html"
  },
  {
    "cat": "circulator",
    "maker": "siroca",
    "model": "SF-C151",
    "name": "DC サーキュレーター扇風機",
    "price": 12980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 1.8,
      "care": 2,
      "eco": 2.6,
      "compact": 1.8,
      "multi": 1
    },
    "point": "扇風機にもなる背高サーキュレーター",
    "features": [
      "サーキュレーターと扇風機の1台2役",
      "DCモーターで静音・省エネ",
      "高さがあり扇風機として自然に使える",
      "シロカ公式ストアで購入可"
    ],
    "img": "https://tshop.r10s.jp/siroca/cabinet/sf-c151/thumb_sf-c151w_p2.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fsiroca%2Fsf-c151%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fsiroca%2Fsf-c151%2F",
    "amazon": "https://www.amazon.co.jp/dp/B086PGT5KC?tag=tanosiikitaic-22",
    "officialUrl": "https://www.siroca.co.jp/product/dccirculatorfan_sf-c151/"
  },
  {
    "cat": "fan",
    "maker": "東芝",
    "model": "TF-30DL29",
    "name": "DCリモコン扇風機",
    "price": 12597,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 2,
      "care": 2,
      "eco": 3,
      "compact": 1.9,
      "multi": 1
    },
    "point": "老舗東芝の安定した静音DC扇",
    "features": [
      "DCモーターでなめらかな風量調整",
      "静音性に優れ寝室でも快適",
      "リモコン・タイマー付き",
      "最大消費電力16W・本体3.5kg"
    ],
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9201/4904530144356.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4904530144356%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4904530144356%2F",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/fans/tf-30dl29",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%9D%B1%E8%8A%9D%20%E6%89%87%E9%A2%A8%E6%A9%9F&tag=tanosiikitaic-22"
  },
  {
    "cat": "fan",
    "maker": "ダイソン",
    "model": "Purifier Cool Gen1",
    "name": "Dyson Purifier Cool 空気清浄ファン",
    "price": 30900,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 3,
      "eco": 0.8,
      "compact": 1.8,
      "multi": 3
    },
    "point": "空気清浄機能付きの羽根なしファン",
    "features": [
      "扇風機と空気清浄機の1台2役",
      "羽根がなく掃除も安全性も安心",
      "HEPAフィルターで微細粒子を捕集",
      "夏以外も空気清浄機として活躍"
    ],
    "img": "https://tshop.r10s.jp/e-kurashi/cabinet/main-img/021/main-s4f79.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-shop1one%2F5025155100264%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-shop1one%2F5025155100264%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0F4K8Y2J2?tag=tanosiikitaic-22",
    "officialUrl": "https://www.dyson.co.jp/air-treatment/purifiers/purifier-cool-gen1/white-white"
  },
  {
    "cat": "humidifier",
    "maker": "ダイニチ",
    "model": "HD-LX1026",
    "name": "ハイブリッド式加湿器 LX TYPE",
    "price": 40165,
    "size": [
      "l"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 3,
      "care": 3,
      "eco": 1.6,
      "compact": 1,
      "multi": 3
    },
    "point": "大容量×静音×お手入れ簡単の最上位",
    "features": [
      "広いリビング向けの大加湿量",
      "業界トップクラスの静音性",
      "タンク・トレイが洗いやすい設計",
      "加湿器シェア上位ダイニチの上位機"
    ],
    "img": "https://tshop.r10s.jp/cuticle/cabinet/kaden/x-0/x-43/4951272037248_0.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4951272037248%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4951272037248%2F",
    "officialUrl": "https://www.dainichi-net.co.jp/products/humidifier/lineup/lx2026/",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%80%E3%82%A4%E3%83%8B%E3%83%81%20%E5%8A%A0%E6%B9%BF%E5%99%A8%20HD-LX1026&tag=tanosiikitaic-22"
  },
  {
    "cat": "humidifier",
    "maker": "ダイニチ",
    "model": "HD-RXT926",
    "name": "ハイブリッド式加湿器 RXT TYPE",
    "price": 33080,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 3,
      "power": 2.9,
      "care": 2,
      "eco": 1.6,
      "compact": 1,
      "multi": 2
    },
    "point": "24畳まで対応の大容量を4万円以下で",
    "features": [
      "定格加湿能力860mL/h・タンク約6.3L",
      "適用床面積 木造和室〜14.5畳／プレハブ洋室〜24畳",
      "最小運転音13dB・「おやすみ快適」で就寝時も静か",
      "消費電力 標準470W／静音283W／eco 18W(50Hz)",
      "外形寸法 37.5×37.5×21cm・約5.1kg"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001881/4951272037170_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4951272037170%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4951272037170%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%80%E3%82%A4%E3%83%8B%E3%83%81%20%E5%8A%A0%E6%B9%BF%E5%99%A8%20HD-RXT926&tag=tanosiikitaic-22",
    "officialUrl": "https://www.dainichi-net.co.jp/products/humidifier/lineup/rxt2026/"
  },
  {
    "cat": "humidifier",
    "maker": "Stadler Form",
    "model": "Oliver",
    "name": "ハイブリッド加湿器 Oliver",
    "price": 19800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 1.8,
      "care": 3,
      "eco": 2,
      "compact": 2,
      "multi": 2
    },
    "point": "UV除菌×北欧デザインで清潔に加湿",
    "features": [
      "スイスのデザイン家電ブランドStadler Formの人気作",
      "内蔵UVランプで99.99%除菌してからミスト化",
      "6.8Lタンクで給水回数が少ない",
      "アロマオイル対応で香りも楽しめる"
    ],
    "img": "https://tshop.r10s.jp/entresquare/cabinet/stadler/7630850303902_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fentresquare%2F7630850303902%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fentresquare%2F7630850303902%2F",
    "amazon": "https://www.amazon.co.jp/s?k=Stadler%20Form%20Oliver%20%E5%8A%A0%E6%B9%BF%E5%99%A8&tag=tanosiikitaic-22",
    "officialUrl": "https://stadlerform.jp/showroom/oliver/"
  },
  {
    "cat": "dehumidifier",
    "maker": "山善",
    "model": "YDC-H601",
    "name": "衣類乾燥除湿機 6L/日",
    "price": 21800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 1.8,
      "multi": 1
    },
    "point": "6L/日をコンパクト筐体で。部屋干し対策の入門機",
    "features": [
      "コンプレッサー式・除湿能力 5L/6L(50/60Hz)",
      "衣類モードで約2kgを約197分",
      "タンク4.5L・キャスター付き",
      "湿度40〜70%を5%刻みで設定"
    ],
    "img": "https://tshop.r10s.jp/lamd/cabinet/image154/455053314631_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fonly-select%2Fyamazen_ydc_h601%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fonly-select%2Fyamazen_ydc_h601%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0F4KHNVBT?tag=tanosiikitaic-22",
    "officialUrl": "https://book.yamazen.co.jp/product/detail/I00008838"
  },
  {
    "cat": "vacuum",
    "maker": "シャーク",
    "model": "EVOPOWER DX WV516J",
    "name": "EVOPOWER DX ハンディクリーナー",
    "price": 33550,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 3,
      "eco": 3,
      "compact": 3,
      "multi": 1
    },
    "point": "延長ノズル付きで床の「ちょい掃除」もこなすハンディ",
    "features": [
      "机・車・ソファの「ちょい掃除」に最適",
      "最長約40分（エコモード）・本体約680g",
      "フローリング用延長ノズル付き",
      "ドックに置くだけで充電"
    ],
    "img": "https://tshop.r10s.jp/select-rainbow/cabinet/12791086/12971895/0622356295550_.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fshark%2Fwv516j%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fshark%2Fwv516j%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B7%E3%83%A3%E3%83%BC%E3%82%AF%20%E3%83%8F%E3%83%B3%E3%83%87%E3%82%A3%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%8A%E3%83%BC%20WV516J&tag=tanosiikitaic-22",
    "officialUrl": "https://www.sharkninja.jp/products/wv516j"
  },
  {
    "cat": "vacuum",
    "maker": "東芝",
    "model": "VC-CLZ74DS",
    "name": "トルネオ コードレススティック",
    "price": 62800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 2,
      "eco": 1.8,
      "compact": 0.8,
      "multi": 2
    },
    "point": "遠心分離で吸引力が持続するトルネオ",
    "features": [
      "サイクロンの遠心分離でパワー持続",
      "本体のゴミはダストステーションに自動で収集",
      "手元の動きにヘッドが連動して操作しやすい"
    ],
    "img": "https://tshop.r10s.jp/denkichiweb/cabinet/12405600/4904530134388_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fl-nana%2F4904530134388%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fl-nana%2F4904530134388%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FYN7ZCLY?tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/vacuum_cleaners/vc-clz74ds/"
  },
  {
    "cat": "vacuum",
    "maker": "ツインバード",
    "model": "TC-E124",
    "name": "サイクロンスティック掃除機",
    "price": 6980,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 1,
      "care": 2,
      "eco": 2.8,
      "compact": 2.8,
      "multi": 1
    },
    "point": "7千円以下で買えるコード式の自立スティック",
    "features": [
      "コード式で充電切れなし・吸込仕事率100W",
      "自立式で収納いらず",
      "軽量でサッと使える",
      "一人暮らしのサブ機にも"
    ],
    "img": "https://tshop.r10s.jp/twinbird/cabinet/06297082/51241/51241new2.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftwinbird%2F51241%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ftwinbird%2F51241%2F",
    "amazon": "https://www.amazon.co.jp/dp/B09GTMV4LY?tag=tanosiikitaic-22",
    "officialUrl": "https://store.twinbird.jp/products/tce124"
  },
  {
    "cat": "robot",
    "maker": "エコバックス",
    "model": "DEEBOT N20 PRO PLUS",
    "name": "DEEBOT N20 PRO PLUS ロボット掃除機",
    "price": 32800,
    "priceNote": "クーポン利用時",
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 2.6,
      "eco": 3,
      "compact": 1.8,
      "multi": 3
    },
    "rank": 2,
    "point": "3万円台で自動ゴミ収集付きの高コスパ",
    "features": [
      "8000Paの強力吸引",
      "自動ゴミ収集ステーション付き",
      "吸引+水拭き対応",
      "エコバックス公式ストアで購入可"
    ],
    "img": "https://tshop.r10s.jp/store-ecovacs-japan/cabinet/campaign/260717/dkx55-12ee.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fstore-ecovacs-japan%2Fdkx55-12ee%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fstore-ecovacs-japan%2Fdkx55-12ee%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0D45R4YVL?tag=tanosiikitaic-22",
    "officialUrl": "https://www.ecovacs.com/jp/shop/deebot-robotic-vacuum-cleaner/deebot-n20-pro-plus"
  },
  {
    "cat": "ricecooker",
    "maker": "日立",
    "model": "RZ-V100JM",
    "name": "圧力&スチームIH炊飯器 ふっくら御膳 RZ-V100JM 5.5合",
    "price": 35799,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.9,
      "care": 2,
      "eco": 2,
      "compact": 0.7,
      "multi": 2
    },
    "rank": 3,
    "point": "圧力とスチームで外硬内軟の炊き上がり",
    "features": [
      "圧力＋スチームの合わせ技",
      "蒸気カットで置き場所を選ばない",
      "少量でもおいしく炊ける",
      "日立の人気シリーズ"
    ],
    "img": "https://tshop.r10s.jp/ai-corporation/cabinet/compass1751975060.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhongchuang%2F4549873213705%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fhongchuang%2F4549873213705%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FC655FF7?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/kitchen/lineup/rzv100jm/"
  },
  {
    "cat": "ricecooker",
    "maker": "東芝",
    "model": "RC-10RVA",
    "name": "真空IH炊飯器 炎匠炊き 5.5合",
    "price": 27593,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 0.9,
      "multi": 2
    },
    "point": "真空技術でお米の芯まで吸水",
    "features": [
      "真空ひたしでお米の芯まで吸水",
      "真空保温に対応",
      "熱対流で旨さを高める「かまど銅釜」",
      "幅24.4cm・本体約4.3kgの5.5合炊き"
    ],
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9330/4904530148613.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4904530148613%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4904530148613%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%9D%B1%E8%8A%9D%20RC-10RVA&tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/rice-cookers/rc-10rva/spec/"
  },
  {
    "cat": "ricecooker",
    "maker": "山善",
    "model": "YJT-M05",
    "name": "マイコン炊飯器 3合",
    "price": 7980,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 0.8,
      "care": 2,
      "eco": 3,
      "compact": 2.8,
      "multi": 1
    },
    "point": "8千円以下、初めての1台に",
    "features": [
      "圧倒的な低価格",
      "3合で一人暮らしにぴったり",
      "シンプル操作で迷わない",
      "山善公式ストアで購入可"
    ],
    "img": "https://tshop.r10s.jp/e-kurashi/cabinet/main-img/020/main-t0f25.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-kurashi%2F33518%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-kurashi%2F33518%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FP1MPVCW?tag=tanosiikitaic-22",
    "officialUrl": "https://book.yamazen.co.jp/product/detail/I00009240"
  },
  {
    "cat": "kettle",
    "maker": "タイガー",
    "model": "PCM-N080",
    "name": "電気ケトル QUICK＆SAFE＋ 0.8L",
    "price": 4980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 2,
      "eco": 3,
      "compact": 2.9,
      "multi": 1
    },
    "rank": 2,
    "point": "蒸気を抑えた安全設計のコンパクトケトル",
    "features": [
      "蒸気を抑える省スチーム設計",
      "転倒お湯もれ防止など安全設計",
      "カップ1杯が約60秒のスピード沸騰",
      "1300W・容量0.8L"
    ],
    "img": "https://tshop.r10s.jp/tiger-online/cabinet/pcm-n080_ra260710.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftiger-online%2Fpcm-a080%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ftiger-online%2Fpcm-a080%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DH7WLPB5?tag=tanosiikitaic-22",
    "officialUrl": "https://www.tiger-corporation.com/ja/jpn/product/kettle-pot/pcm-n/"
  },
  {
    "cat": "kettle",
    "maker": "ハリオ",
    "model": "ECK-80",
    "name": "電気ケトル Lyra（リラ）",
    "price": 20370,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 3,
      "care": 2,
      "eco": 1,
      "compact": 2.8,
      "multi": 2
    },
    "point": "ドリップ特化、コーヒー好きの本命",
    "features": [
      "湯量を操りやすい細口ノズル",
      "コーヒー器具の名門ハリオ製",
      "温度にこだわる抽出に対応",
      "デザイン性も高い"
    ],
    "img": "https://tshop.r10s.jp/interior-palette/cabinet/maker_hario3/472408ip.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ffirst23%2Febm-2509350%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ffirst23%2Febm-2509350%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DSHTKFHH?tag=tanosiikitaic-22",
    "officialUrl": "https://www.hario.com/product/coffee/kettle/ECK.html"
  },
  {
    "cat": "dryer",
    "maker": "パナソニック",
    "model": "EH-NA2K",
    "name": "ナノケア コンパクトタイプ",
    "price": 18830,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 3,
      "eco": 3,
      "compact": 2.7,
      "multi": 1
    },
    "point": "ナノケア最軽量475g、風量1.3m³/分のコンパクトモデル",
    "features": [
      "ナノケアシリーズ最軽量 約475g",
      "風量1.3m³/分・消費電力1200W",
      "「ナノイー」搭載で静電気を抑制",
      "高さ21.7cmで持ち運びやすい"
    ],
    "img": "https://tshop.r10s.jp/gs-trade/cabinet/compass1782704451.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flifestyle-007%2F62288%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Flifestyle-007%2F62288%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CC8QVYG9?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/hair/products/EH-NA2K.html"
  },
  {
    "cat": "dryer",
    "maker": "KINUJO",
    "model": "絹女 ドライヤー KH301/KH302",
    "name": "KINUJO Hair Dryer",
    "price": 24500,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 2,
      "compact": 2.9,
      "multi": 2
    },
    "point": "超軽量×大風量、美容感度の高い人気機",
    "features": [
      "約348gの軽量ボディ",
      "大風量で速乾なのに静か",
      "遠赤外線でうるおいケア",
      "サロン品質の仕上がり"
    ],
    "img": "https://tshop.r10s.jp/fastep/cabinet/09581633/imgrc0115029990.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ffastep%2Fft-1009%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ffastep%2Fft-1009%2F",
    "officialUrl": "https://kinujo.jp/products/kinujo-hair-dryer",
    "amazon": "https://www.amazon.co.jp/s?k=KINUJO%20%E3%83%89%E3%83%A9%E3%82%A4%E3%83%A4%E3%83%BC&tag=tanosiikitaic-22"
  },
  {
    "cat": "dryer",
    "maker": "テスコム",
    "model": "Nobby NB1906",
    "name": "Nobby ヘアードライヤー",
    "price": 5895,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 2.8,
      "care": 1,
      "eco": 3,
      "compact": 1.8,
      "multi": 1
    },
    "point": "美容室シェアNo.1ブランドの業務用",
    "features": [
      "サロンで使われるプロ仕様",
      "大風量でとにかく速乾",
      "タフで長持ちする作り",
      "6千円以下の高コスパ"
    ],
    "img": "https://tshop.r10s.jp/atomya/cabinet/bte02/nb_dr_nb1906_m01.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fatomya%2Fnb-dr-fps-ec%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fatomya%2Fnb-dr-fps-ec%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%86%E3%82%B9%E3%82%B3%E3%83%A0%20%E3%83%89%E3%83%A9%E3%82%A4%E3%83%A4%E3%83%BC&tag=tanosiikitaic-22"
  },
  {
    "cat": "toothbrush",
    "maker": "フィリップス",
    "model": "ダイヤモンドクリーン 9000",
    "name": "ソニッケアー ダイヤモンドクリーン 9000",
    "price": 24940,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 3,
      "care": 3,
      "eco": 1,
      "compact": 2,
      "multi": 2.6
    },
    "point": "ソニッケアーの上位モデル。歯ぐきにやさしい音波式",
    "features": [
      "ホワイトニングに強い上位モデル",
      "4つのモード+3段階の強さ調整",
      "過圧防止センサー搭載",
      "スタイリッシュなデザイン"
    ],
    "img": "https://tshop.r10s.jp/murauchi-dvd/cabinet/m2/00968/8720689027915.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fakibasoko%2F8720689027915%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fakibasoko%2F8720689027915%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FGWXVQ8J?tag=tanosiikitaic-22",
    "officialUrl": "https://www.philips.co.jp/c-p/HX9911_70/diamondclean-9000-sonic-electric-toothbrush-with-app"
  },
  {
    "cat": "circulator",
    "maker": "QUADS",
    "model": "QSR506",
    "name": "ツインブレード3D DCサーキュレーター DUOAIR DC",
    "price": 10800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 1.7,
      "compact": 1.9,
      "multi": 1
    },
    "point": "前後二重羽根のパワフル送風、丸洗いできる清潔設計",
    "features": [
      "前後二重羽根でパワフルな送風",
      "適用畳数約38畳のハイパワー",
      "風量12段階で細かく調整可能",
      "全分解できて丸洗いOK、衣類乾燥モードも搭載"
    ],
    "img": "https://tshop.r10s.jp/quads/cabinet/26ss/top_tmb/qs506_507_top_tmb_2.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fquads%2Fqs303%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fquads%2Fqs303%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0F3NDPW49?tag=tanosiikitaic-22",
    "officialUrl": "https://quads.co.jp/product/duoair-dc/"
  },
  {
    "cat": "circulator",
    "maker": "アイリスオーヤマ",
    "model": "PCF-SCC15T",
    "name": "サーキュレーターアイ 3D送風 18畳",
    "price": 5980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.6,
      "care": 2,
      "eco": 1.8,
      "compact": 1.8,
      "multi": 1
    },
    "point": "6千円弱で上下左右首振り付きの中堅機",
    "features": [
      "上下左右の自動首振りで3D送風",
      "〜18畳対応",
      "5千円台の高コスパ",
      "アイリス公式ストアで購入可"
    ],
    "img": "https://tshop.r10s.jp/irisplaza-r/cabinet/11073544/12096888/imgrc0110283253.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fakarie%2F282763%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fakarie%2F282763%2F",
    "amazon": "https://www.amazon.co.jp/dp/B087RM7DD6?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/support/4967576463041"
  },
  {
    "cat": "humidifier",
    "maker": "象印",
    "model": "EE-RV35",
    "name": "スチーム式加湿器 ベーシック 2.2L",
    "price": 14197,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 0.8,
      "power": 1.6,
      "care": 3,
      "eco": 1,
      "compact": 3,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/jetprice/cabinet/cz8/6242ba.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjhb-trade%2F4974305232557%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fjhb-trade%2F4974305232557%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HGFBYKPN?tag=tanosiikitaic-22",
    "point": "象印スチーム式の入門ベーシック機。1万円台半ばで買える",
    "features": [
      "定格加湿能力350mL/h・タンク約2.2L",
      "適用床面積 木造和室〜6畳／プレハブ洋室〜10畳",
      "連続加湿 強6h／弱27h",
      "フィルター不要・広口容器でお手入れ簡単",
      "消費電力 湯沸かし985W／加湿305W",
      "外形寸法 24×26×27.5cm・約2.3kg"
    ],
    "officialUrl": "https://www.zojirushi.co.jp/syohin/life/humidifier/ee-rv/"
  },
  {
    "cat": "dehumidifier",
    "maker": "三菱電機",
    "model": "MJ-M120ZX",
    "name": "衣類乾燥除湿機 サラリ 12L",
    "price": 53800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 3,
      "power": 2.6,
      "care": 2,
      "eco": 2,
      "compact": 0.9,
      "multi": 3
    },
    "point": "部屋干しおまかせムーブアイ搭載、賢く乾かすサラリ",
    "features": [
      "部屋干しおまかせムーブアイが濡れた衣類を狙って送風",
      "除湿能力 11L/日（50Hz）・12L/日（60Hz）",
      "運転音 除湿 強47dB／弱39dB",
      "洗濯物は約6kgまで・2kgなら約105分で乾燥"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/998/0-4573637000485.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fpremoa%2F4573637000485%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fpremoa%2F4573637000485%2F",
    "officialUrl": "https://www.mitsubishielectric.co.jp/home/jyoshitsuki/product/mj-m120zx/",
    "amazon": "https://www.amazon.co.jp/s?k=%E4%B8%89%E8%8F%B1%E9%9B%BB%E6%A9%9F%20%E9%99%A4%E6%B9%BF%E6%A9%9F%20MJ-M120ZX&tag=tanosiikitaic-22"
  },
  {
    "cat": "dehumidifier",
    "maker": "トヨトミ",
    "model": "TD-C60R",
    "name": "コンプレッサー式除湿機 6L",
    "price": 17930,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 1.6,
      "multi": 1
    },
    "point": "老舗トヨトミの手堅い定番機",
    "features": [
      "夏に強いコンプレッサー式",
      "6L/日（60Hz）でワンルーム〜寝室に",
      "シンプルで使いやすい操作性",
      "本体 約10kg・冷凍サイクルは3年保証"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/1215/4963505218799.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4963505218799%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4963505218799%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0C5DJV9S4?tag=tanosiikitaic-22",
    "officialUrl": "https://www.toyotomi.jp/products/air/clothes-drying/td-c60"
  },
  {
    "cat": "purifier",
    "maker": "Airdog",
    "model": "Airdog mini",
    "name": "Airdog mini 空気清浄機",
    "price": 41800,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 0.8,
      "care": 3,
      "eco": 0.8,
      "compact": 3,
      "multi": 1
    },
    "point": "フィルター交換不要のTPAフィルター",
    "features": [
      "ペットボトルほどの小型ボディ（高さ約22cm）",
      "フィルター買い替え不要で洗って繰り返し使える",
      "デスクまわり向け（30分で約4.3m²分を清浄・メーカー公表）",
      "コンパクトで持ち運びやすい"
    ],
    "img": "https://tshop.r10s.jp/toconnect/cabinet/07831354/09225771/rakuten_mini01-1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftoconnect%2F10000022%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ftoconnect%2F10000022%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0BCFK5MKP?tag=tanosiikitaic-22",
    "officialUrl": "https://airdogjapan.com/mini.html"
  },
  {
    "cat": "vacuum",
    "maker": "パナソニック",
    "model": "MC-SB54K",
    "name": "コードレススティック からまないブラシ",
    "price": 37001,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 3,
      "eco": 1.7,
      "compact": 1.6,
      "multi": 2
    },
    "point": "髪の毛が絡まないブラシでお手入れ激減",
    "features": [
      "独自の「からまないブラシ」搭載",
      "髪の毛・ペットの毛の掃除に強い",
      "軽量で取り回しやすい",
      "お手入れの手間を減らしたい人に"
    ],
    "img": "https://tshop.r10s.jp/yamada-denki/cabinet/a07000384/1384973010.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdenitselect%2F4549980860977%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdenitselect%2F4549980860977%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DBH8HWN5?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/soji/products/MC-SB54K.html"
  },
  {
    "cat": "vacuum",
    "maker": "日立",
    "model": "PKV-BK3K",
    "name": "かるパック スティック",
    "price": 30800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 2,
      "compact": 2,
      "multi": 2
    },
    "point": "紙パック式コードレスでゴミ捨ては約2か月に1回",
    "features": [
      "紙パック式でゴミ捨ては約2か月に1回（メーカー公表）",
      "ホコリが舞わず衛生的",
      "パワフル吸引と軽さを両立",
      "ゴミ捨てが苦手な人の最適解"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/orj/30/0-4549873161426.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fshopworld%2F000000149253%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fshopworld%2F000000149253%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0BQXCZX1D?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/clean/lineup/pkv-bk3k/"
  },
  {
    "cat": "ricecooker",
    "maker": "パナソニック",
    "model": "ビストロ SR-X710D",
    "name": "ビストロ 可変圧力IHジャー炊飯器 5.5合",
    "price": 58806,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.9,
      "care": 3,
      "eco": 2,
      "compact": 0.7,
      "multi": 3
    },
    "point": "おどり炊きの進化系、ビストロの実力機",
    "features": [
      "可変圧力でお米が踊る炊き上がり",
      "銘柄炊き分けに対応",
      "お手入れ点数が少なく簡単"
    ],
    "img": "https://tshop.r10s.jp/a-denki/cabinet/shouhingazou/13/77108.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Foutletplaza%2F40001100416%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Foutletplaza%2F40001100416%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FHPG2PJS?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/suihan/products/SR-X710D.html"
  },
  {
    "cat": "ricecooker",
    "maker": "アイリスオーヤマ",
    "model": "RC-IL30",
    "name": "銘柄炊き IHジャー炊飯器 3合",
    "price": 11781,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 2.8,
      "multi": 2
    },
    "point": "1万円台前半でIH+銘柄炊き分け",
    "features": [
      "50銘柄の炊き分けに対応",
      "IH加熱でふっくら",
      "一人暮らしにちょうどいい3合"
    ],
    "img": "https://tshop.r10s.jp/irisplaza-r/cabinet/10172579/12541977/imgrc0117628162.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Firisplaza-r%2F517435%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Firisplaza-r%2F517435%2F",
    "amazon": "https://www.amazon.co.jp/dp/B09BB1T4Z1?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/ricecooker/ih-jar-il/"
  },
  {
    "cat": "ricecooker",
    "maker": "バーミキュラ",
    "model": "RP23A",
    "name": "バーミキュラ ライスポット 5合",
    "price": 95370,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 2.8,
      "care": 1,
      "eco": 1,
      "compact": 0.8,
      "multi": 3
    },
    "point": "鋳物ホーロー鍋で炊く至高のごはん",
    "features": [
      "鋳物ホーロー鍋×IHの本格炊飯",
      "保温なし、炊きたて特化の思想",
      "無水調理鍋としても使える",
      "料理好きの憧れの一台"
    ],
    "img": "https://tshop.r10s.jp/vermicular-rshop/cabinet/11432399/rp23_sv_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fvermicular-rshop%2Frp23a-sv%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fvermicular-rshop%2Frp23a-sv%2F",
    "amazon": "https://www.amazon.co.jp/dp/B077P24PYR?tag=tanosiikitaic-22",
    "officialUrl": "https://www.vermicular.jp/products/ricepot/"
  },
  {
    "cat": "kettle",
    "maker": "山善",
    "model": "YKR-SC1280",
    "name": "電気式バリスタポット",
    "price": 11000,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 3,
      "care": 2,
      "eco": 2,
      "compact": 2.8,
      "multi": 3
    },
    "point": "50〜100度の温度調節でコーヒーを美味しく",
    "features": [
      "50〜100度を細かく設定できる温度調節機能",
      "細口ノズルでドリップに最適",
      "設定温度で1時間保温可能",
      "ドリップ時間を計れるタイマー付き"
    ],
    "img": "https://tshop.r10s.jp/yamazenkaden/cabinet/pc_sub/089/s1d33-01.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamazenkaden%2Fs1d33%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamazenkaden%2Fs1d33%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DPLTLCMN?tag=tanosiikitaic-22",
    "officialUrl": "https://www.yamazen.co.jp/news/entry-2142.html"
  },
  {
    "cat": "kettle",
    "maker": "象印",
    "model": "CK-JA10",
    "name": "電気ケトル 1.0L",
    "price": 5174,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 3,
      "eco": 3,
      "compact": 2.8,
      "multi": 1
    },
    "point": "蒸気を本体の外に出さない「蒸気レス」で5千円台",
    "features": [
      "蒸気レス構造（室温・水温23℃、満水時）",
      "転倒湯もれ防止構造・本体二重構造・給湯ロック",
      "1.0L・カップ1杯約60秒／満水約4分45秒",
      "本体約0.8kg・注ぎ口ほこりブロックつき"
    ],
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_630/4974305232052_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F4974305232052%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F4974305232052%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E8%B1%A1%E5%8D%B0%20%E9%9B%BB%E6%B0%97%E3%82%B1%E3%83%88%E3%83%AB%20CK-JA10&tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/pot_kettle/kettle/ck-ja/"
  },
  {
    "cat": "dryer",
    "maker": "ホリスティックキュアーズ",
    "model": "マグネットヘアプロ ドライヤーゼロプラス HCD-G07CB",
    "name": "マグネットヘアプロ ドライヤーゼロプラス",
    "price": 25980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 3,
      "eco": 2,
      "compact": 2.9,
      "multi": 2
    },
    "point": "美容室愛用、キューティクルケアの名機",
    "features": [
      "美容師の支持が厚いプロ仕様",
      "速乾なのに髪がまとまる",
      "独自ミネラル・テラヘルツ加工",
      "メーカー保証1年"
    ],
    "img": "https://tshop.r10s.jp/holistic-cures/cabinet/mg/0000mg_0001.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-zoa%2Fitm0015863791%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-zoa%2Fitm0015863791%2F",
    "officialUrl": "https://item.rakuten.co.jp/holistic-cures/mhp-dryer0/",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%9E%E3%82%B0%E3%83%8D%E3%83%83%E3%83%88%E3%83%98%E3%82%A2%E3%83%97%E3%83%AD%20%E3%83%89%E3%83%A9%E3%82%A4%E3%83%A4%E3%83%BC&tag=tanosiikitaic-22"
  },
  {
    "cat": "dryer",
    "maker": "ヤーマン",
    "model": "リフトドライヤー スマート",
    "name": "リフトドライヤー スマート",
    "price": 27500,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 3
    },
    "point": "UP・SHINY・SMOOTHの3モードで艶髪に仕上げる折りたたみ式",
    "features": [
      "UP・SHINY・SMOOTHの3つのモード",
      "折りたたみ式・海外電圧対応（100〜240V）",
      "美容機器メーカーならではの発想",
      "ヤーマン公式ストアで購入可"
    ],
    "img": "https://tshop.r10s.jp/ya-man/cabinet/06031355/ma/r2503c-ma10x.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fya-man%2Fr2503c%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fya-man%2Fr2503c%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FQB5SDHM?tag=tanosiikitaic-22"
  },
  {
    "cat": "toothbrush",
    "maker": "クラプロックス",
    "model": "ハイドロソニック イージー",
    "name": "ハイドロソニック イージー",
    "price": 21780,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 3,
      "eco": 1,
      "compact": 2,
      "multi": 1.8
    },
    "point": "スイス生まれ、歯ぐきにやさしい設計",
    "features": [
      "超極細毛ブラシでやさしく磨ける",
      "歯ぐきが敏感な人に人気",
      "スイスの口腔ケア専門ブランド",
      "公式ストアで購入可"
    ],
    "img": "https://tshop.r10s.jp/curaprox/cabinet/thumbnails/normal/73349336.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fcuraprox%2F73349336%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fcuraprox%2F73349336%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CHYC5XD4?tag=tanosiikitaic-22",
    "officialUrl": "https://www.curaprox.shop/c/cat_all/electric_toothbrush_all/73349336"
  },
  {
    "cat": "toothbrush",
    "maker": "フィリップス",
    "model": "ソニッケアー 2100",
    "name": "ソニッケアー 2100シリーズ",
    "price": 5913,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 2,
      "eco": 3,
      "compact": 3,
      "multi": 0.8
    },
    "point": "6千円以下でソニッケアーデビュー",
    "features": [
      "音波水流をこの価格で",
      "シンプルな1モード設計",
      "初めての電動歯ブラシに最適",
      "替えブラシも入手しやすい"
    ],
    "img": "https://tshop.r10s.jp/denkichiweb/cabinet/13344250/8720689050920_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F8720689050920%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F8720689050920%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%95%E3%82%A3%E3%83%AA%E3%83%83%E3%83%97%E3%82%B9%20%E3%82%BD%E3%83%8B%E3%83%83%E3%82%B1%E3%82%A2%E3%83%BC%202100%20%E9%9B%BB%E5%8B%95%E6%AD%AF%E3%83%96%E3%83%A9%E3%82%B7%20%E6%9C%AC%E4%BD%93&tag=tanosiikitaic-22"
  },
  {
    "cat": "circulator",
    "maker": "スリーアップ",
    "model": "CF-AZ2601",
    "name": "DCモーターサーキュレーター",
    "price": 4980,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 0.8,
      "care": 2,
      "eco": 3,
      "compact": 2.8,
      "multi": 1
    },
    "point": "5千円以下でDCモーター搭載",
    "features": [
      "DCモーターをこの価格で",
      "省エネ運転（消費電力17W）",
      "コンパクトで置き場所自由"
    ],
    "img": "https://tshop.r10s.jp/bluxe-store/cabinet/thumb/cfaz2601_main.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbluxe-store%2Fcfaz2601%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fbluxe-store%2Fcfaz2601%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B9%E3%83%AA%E3%83%BC%E3%82%A2%E3%83%83%E3%83%97%20%E3%82%B5%E3%83%BC%E3%82%AD%E3%83%A5%E3%83%AC%E3%83%BC%E3%82%BF%E3%83%BC&tag=tanosiikitaic-22"
  },
  {
    "cat": "humidifier",
    "maker": "アイリスオーヤマ",
    "model": "AHM-UU28B",
    "name": "上給水超音波加湿器 4.0L",
    "price": 5780,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 0.8,
      "care": 2,
      "eco": 2.9,
      "compact": 3,
      "multi": 1
    },
    "rank": 2,
    "point": "上から注ぐだけ、6千円以下の手軽さ",
    "features": [
      "上から注ぐだけの上給水・タンク約4.0L",
      "加湿量280mL/h・消費電力24W（HI時）",
      "適用床面積 和室約4畳／洋室約7畳",
      "連続運転 約14時間（HI時）・本体約1.4kg"
    ],
    "img": "https://tshop.r10s.jp/171online-shop/cabinet/home/04/4967576705516.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2F171online-shop%2F4967576705516%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2F171online-shop%2F4967576705516%2F",
    "officialUrl": "https://www.irisohyama.co.jp/products/support/4967576705516",
    "amazon": "https://www.amazon.co.jp/dp/B0F41WSN26?tag=tanosiikitaic-22"
  },
  {
    "cat": "humidifier",
    "maker": "ダイニチ",
    "model": "HD-C500H",
    "name": "ハイブリッド式加湿器 C TYPE 4.0L",
    "price": 15180,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 1.9,
      "care": 2,
      "eco": 2.6,
      "compact": 2,
      "multi": 2
    },
    "point": "2万円以下で買えるダイニチのハイブリッド式。eco運転なら11W",
    "features": [
      "加湿量 標準500mL/h（静音375／eco365mL/h）・タンク約4.0L",
      "適用床面積 木造和室〜8.5畳／プレハブ洋室〜14畳",
      "消費電力 標準163W／eco運転11W（eco時 約0.34円/時）",
      "運転音 最小15dB・連続加湿 標準8.0h／eco11.0h",
      "外形寸法 37.5×37.5×19cm・約4.5kg"
    ],
    "img": "https://tshop.r10s.jp/jetprice/cabinet/cz8/6117ba.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flife-ma%2Fhd-c500h-h%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Flife-ma%2Fhd-c500h-h%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FH9XNYMQ?tag=tanosiikitaic-22",
    "officialUrl": "https://www.dainichi-net.co.jp/products/humidifier/lineup/c2025/"
  },
  {
    "cat": "humidifier",
    "maker": "パナソニック",
    "model": "FE-KF07D",
    "name": "ヒーターレス気化式加湿機",
    "price": 27480,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 2.7,
      "care": 2,
      "eco": 3,
      "compact": 1,
      "multi": 2
    },
    "point": "ヒーターを使わない気化式。強運転でも11W、電気代は月約84円",
    "features": [
      "加湿量 強700mL/h（お急ぎ800mL/h）・タンク約4.2L",
      "適用床面積 木造和室〜12畳／プレハブ洋室〜19畳",
      "消費電力 強11W／静音1.6W（1か月の電気代 約84円＝強運転・1日8時間×30日・メーカー公表）",
      "運転音 静か15dB〜お急ぎ44dB・フィルターは月1回の手洗いで交換目安約10年",
      "外形寸法 37.5×37.5×18cm・約4.7kg"
    ],
    "img": "https://tshop.r10s.jp/ecjoy/cabinet/image1439/22249226.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmasanios%2Fpanasonic-fe-kf07d-w%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmasanios%2Fpanasonic-fe-kf07d-w%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E5%8A%A0%E6%B9%BF%E5%99%A8%20FE-KF07D&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/kashitsu/products/FE-KF07D.html"
  },
  {
    "cat": "purifier",
    "maker": "シャープ",
    "model": "KI-UX100",
    "name": "プレミアム加湿空気清浄機 KI-UX100",
    "price": 97200,
    "size": [
      "l"
    ],
    "focus": {
      "quiet": 1.9,
      "power": 3,
      "care": 3,
      "eco": 1.6,
      "compact": 1,
      "multi": 3
    },
    "point": "プラズマクラスターNEXT搭載のシャープ最上位、〜46畳対応",
    "features": [
      "プラズマクラスターNEXT（適用床面積 約23畳）",
      "空気清浄は〜46畳、8畳をわずか6分で清浄",
      "最大加湿量1,100mL/h・タンク約4.3L",
      "ホコリ・照度まで見る5種センサーとAIモニター"
    ],
    "img": "https://tshop.r10s.jp/a-denki/cabinet/shouhingazou/13/76801.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdandorie%2F155119000000%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdandorie%2F155119000000%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HK1483N1?tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/kuusei/products/kiux100/"
  },
  {
    "cat": "vacuum",
    "maker": "シャープ",
    "model": "EC-AR11-B",
    "name": "SHARP RACTIVE Air EC-AR11",
    "price": 29800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 2,
      "care": 2,
      "eco": 2.7,
      "compact": 2.8,
      "multi": 2
    },
    "point": "RACTIVE Air史上最軽量1.2kg、低騒音も両立",
    "features": [
      "RACTIVE Air史上最軽量1.2kgのボディ",
      "遮音防振構造とダンピングコントロールで不快音を低減",
      "着脱式バッテリーでスタミナ運転＆急速充電",
      "からみにく〜いブラシで髪の毛のお手入れが簡単"
    ],
    "img": "https://tshop.r10s.jp/winkstore/cabinet/269000/268918.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fvictoryslife%2F4550556174084%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fvictoryslife%2F4550556174084%2F",
    "officialUrl": "https://jp.sharp/souji/products/ecar11/spec/",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B7%E3%83%A3%E3%83%BC%E3%83%97%20%E6%8E%83%E9%99%A4%E6%A9%9F%20EC-AR11&tag=tanosiikitaic-22"
  },
  {
    "cat": "robot",
    "maker": "エコバックス",
    "model": "DEEBOT mini",
    "name": "DEEBOT mini ロボット掃除機",
    "price": 34800,
    "priceNote": "クーポン利用時",
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2.8,
      "eco": 2,
      "compact": 2.8,
      "multi": 3
    },
    "point": "小型なのに水拭き・ゴミ収集まで全自動",
    "features": [
      "狭い家でも置ける小型全自動モデル",
      "吸引+水拭き+自動ゴミ収集",
      "エコバックス公式ストアで購入可"
    ],
    "img": "https://tshop.r10s.jp/store-ecovacs-japan/cabinet/campaign/260717/djx11-11ee.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fstore-ecovacs-japan%2Fdjx11-11ee%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fstore-ecovacs-japan%2Fdjx11-11ee%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0F32SK8QX?tag=tanosiikitaic-22",
    "officialUrl": "https://www.ecovacs.com/jp/shop/deebot-robotic-vacuum-cleaner/deebot-mini-black"
  },
  {
    "cat": "ricecooker",
    "maker": "三菱電機",
    "model": "NJ-BW10G",
    "name": "本炭釜 紬 IH炊飯器 5.5合",
    "price": 60600,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 2,
      "eco": 1,
      "compact": 0.8,
      "multi": 2
    },
    "point": "純度99.9%の炭釜で炊く粒立ちごはん",
    "features": [
      "削り出しの本物の炭釜",
      "大火力で甘みを引き出す",
      "かため好きに刺さる粒立ち食感"
    ],
    "img": "https://tshop.r10s.jp/hikaritv/cabinet/plala/201/01253/2010125340_k.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjyousui%2Fnj-bw10g-b-001%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fjyousui%2Fnj-bw10g-b-001%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0D78WW85Q?tag=tanosiikitaic-22"
  },
  {
    "cat": "ricecooker",
    "maker": "シャープ",
    "model": "KS-CF05B",
    "name": "ジャー炊飯器 3合（マイコン式）",
    "price": 7980,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 2.8,
      "multi": 1
    },
    "point": "8千円以下のマイコン3合、黒厚釜でふっくら",
    "features": [
      "黒厚釜＋球面炊きでふっくら炊ける",
      "玄米・雑穀米の炊き分けメニュー付き",
      "キッチンに馴染むシンプルデザイン",
      "一人暮らしにちょうどいい3合"
    ],
    "img": "https://tshop.r10s.jp/emedama/cabinet/9820/4974019149820_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4974019149820%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4974019149820%2F",
    "amazon": "https://www.amazon.co.jp/dp/B082NWX2GQ?tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/ricecooker/products/kscf05b/"
  },
  {
    "cat": "kettle",
    "maker": "ティファール",
    "model": "KO8608J0",
    "name": "アプレシア ロック コントロール 0.8L",
    "price": 10067,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 2,
      "eco": 2,
      "compact": 2,
      "multi": 3
    },
    "point": "9段階の温度設定と転倒お湯もれロックを両立",
    "features": [
      "40〜100℃の9段階温度設定",
      "設定温度で60分間保温",
      "転倒お湯もれロック搭載",
      "容量0.8Lの軽量コンパクト設計"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001501/3045387296971_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F3045387296971%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F3045387296971%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FMWMY986?tag=tanosiikitaic-22",
    "officialUrl": "https://www.t-fal.co.jp/kettle/products/aprecia-lock-control-7211419697/"
  },
  {
    "cat": "dryer",
    "maker": "モッズヘア",
    "model": "MHD-1246",
    "name": "アドバンススマート ダブルイオンヘアードライヤー",
    "price": 5940,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 1.8,
      "multi": 1
    },
    "point": "サロン発ブランドを6千円以下で",
    "features": [
      "ダブルイオンで静電気を抑える",
      "ヘアサロン発の人気ブランド",
      "手頃な価格でデザインも良い"
    ],
    "img": "https://tshop.r10s.jp/ksdenki/cabinet/images/n0000000055/4968291313826_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4968291313826%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4968291313826%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DXZVJ853?tag=tanosiikitaic-22",
    "officialUrl": "https://mods-stylingtools.com/products/mhd-1246"
  },
  {
    "cat": "toothbrush",
    "maker": "ブラウン",
    "model": "オーラルB iO5",
    "name": "オーラルB iO5",
    "price": 18548,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 2,
      "compact": 2,
      "multi": 1.8
    },
    "rank": 3,
    "point": "AI磨きガイド付きのiOシリーズ中位機",
    "features": [
      "遠心マイクロモーションの磨き心地",
      "AI磨きガイド対応",
      "iO9より手が届きやすい価格帯"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000000675/4210201442233_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fpremoa%2F4210201442233%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fpremoa%2F4210201442233%2F",
    "officialUrl": "https://www.oralb.braun.co.jp/ja-jp/products/electric-toothbrushes/oral-b-io-series-5-electric-toothbrush",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%20%E3%82%AA%E3%83%BC%E3%83%A9%E3%83%ABB%20%E9%9B%BB%E5%8B%95%E6%AD%AF%E3%83%96%E3%83%A9%E3%82%B7&tag=tanosiikitaic-22"
  },
  {
    "cat": "toothbrush",
    "maker": "パナソニック",
    "model": "ポケットドルツ",
    "name": "音波式電動歯ブラシ ポケットドルツ",
    "price": 2585,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 3,
      "power": 1,
      "care": 2,
      "eco": 3,
      "compact": 3,
      "multi": 0.8
    },
    "point": "ポーチに入る携帯用、外出先の歯みがきに",
    "features": [
      "ペン型で持ち運びに特化",
      "職場や旅行先でサッと使える",
      "3千円前後の手軽さ"
    ],
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_167/4549980052068_ll.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F3461890012%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F3461890012%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E9%9B%BB%E5%8B%95%E6%AD%AF%E3%83%96%E3%83%A9%E3%82%B7%20%E3%83%9D%E3%82%B1%E3%83%83%E3%83%88%E3%83%89%E3%83%AB%E3%83%84&tag=tanosiikitaic-22"
  },
  {
    "cat": "robot",
    "maker": "Anker Eufy",
    "model": "Clean X10 Pro Omni",
    "name": "Eufy Clean X10 Pro Omni",
    "price": 69300,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 2.9,
      "eco": 2,
      "compact": 1.8,
      "multi": 3
    },
    "point": "全自動ステーション付きで実力十分、価格も手頃な人気モデル",
    "features": [
      "8,000Paの強力吸引",
      "モップ自動洗浄・乾燥",
      "自動ゴミ収集ドック付き",
      "コスパに優れた全自動モデル"
    ],
    "img": "https://tshop.r10s.jp/arc-market-kaden/cabinet/10911043/4571411226663.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-shop1one%2F4571411226663%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-shop1one%2F4571411226663%2F",
    "amazon": "https://www.amazon.co.jp/s?k=Anker%20Eufy%20%E3%83%AD%E3%83%9C%E3%83%83%E3%83%88%E6%8E%83%E9%99%A4%E6%A9%9F%20X10%20Pro%20Omni&tag=tanosiikitaic-22",
    "officialUrl": "https://www.ankerjapan.com/products/t2351"
  },
  {
    "cat": "robot",
    "maker": "SwitchBot",
    "model": "S10",
    "name": "SwitchBot S10",
    "price": 65890,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 3
    },
    "point": "水の自動給排水に対応、モップの手入れがほぼ不要に",
    "features": [
      "給水・排水を自動化する新方式",
      "水拭きの手間を大幅カット",
      "スマートホーム連携が得意",
      "本体の高さは約11.5cm（家具下の隙間は事前に確認を）"
    ],
    "img": "https://tshop.r10s.jp/switchbot/cabinet/09377790/s10/ebc/imgrc0092497597.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flifestyle-007%2F60964%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Flifestyle-007%2F60964%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CQK6R9HJ?tag=tanosiikitaic-22",
    "officialUrl": "https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-s10"
  },
  {
    "cat": "purifier",
    "maker": "シャープ",
    "model": "KI-TS50",
    "name": "加湿空気清浄機 プラズマクラスター25000",
    "price": 32800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 2.6,
      "care": 2,
      "eco": 1.8,
      "compact": 1,
      "multi": 3
    },
    "point": "プラズマクラスター25000搭載、奥行23cmの薄型加湿空気清浄機",
    "features": [
      "プラズマクラスター25000（適用床面積 約13畳）",
      "空気清浄は〜23畳、8畳を12分で清浄",
      "最大加湿量600mL/h・タンク約2.7L",
      "奥行23cmの薄型で置き場所を選ばない",
      "静電HEPA・脱臭フィルターとも交換目安10年"
    ],
    "img": "https://tshop.r10s.jp/premoa/cabinet/orj/49/0-4550556135832.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhikaritv%2F2010127348%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fhikaritv%2F2010127348%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DP2KLMMT?tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/support/air_purifier/lineup/kius50_ts50_spec.html"
  },
  {
    "cat": "dryer",
    "maker": "ダイソン",
    "model": "Supersonic Nural",
    "name": "Dyson Supersonic Nural",
    "price": 36600,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 3,
      "eco": 2,
      "compact": 1.6,
      "multi": 3
    },
    "point": "頭皮を感知して自動で風温を調整する最新ダイソン",
    "features": [
      "大風量で速乾",
      "距離センサーで温度を自動調整",
      "髪のダメージを抑える",
      "アタッチメント3種付き"
    ],
    "img": "https://tshop.r10s.jp/b-bell/cabinet/products/dyson/20901002.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbeisia%2F5025155120507%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fbeisia%2F5025155120507%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0D4TH6D4T?tag=tanosiikitaic-22",
    "officialUrl": "https://www.dyson.co.jp/hair-care/hair-dryers/supersonic-nural-shine/dark-blue-copper"
  },
  {
    "cat": "dryer",
    "maker": "リファ",
    "model": "ビューテック ドライヤー S+",
    "name": "ReFa BEAUTECH DRYER S+",
    "price": 39600,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 2
    },
    "point": "コンパクトな速乾力とサロン級のツヤ仕上げ",
    "features": [
      "センシングプログラムで頭皮50℃・毛先60℃以下をキープ",
      "ハイドロイオンでうるおいとツヤ",
      "クールボタンでワンタッチ冷風仕上げ",
      "コンパクトで持ち運びやすい"
    ],
    "img": "https://tshop.r10s.jp/mtgec-beauty/cabinet/refa/refa_dryer_splus/imgrc0120473542.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmtgec-beauty%2F1850320101%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmtgec-beauty%2F1850320101%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DMN9CX52?tag=tanosiikitaic-22",
    "officialUrl": "https://www.refa.net/item/refa_beautech_dryer_s_plus/"
  },
  {
    "cat": "circulator",
    "maker": "アイリスオーヤマ",
    "model": "PCF-SDS15T-EC",
    "name": "静音サーキュレーター 上下左右首振り",
    "price": 7980,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 3,
      "power": 2.6,
      "care": 2,
      "eco": 2.7,
      "compact": 1.9,
      "multi": 2
    },
    "point": "DCモーターで静か。上下左右の自動首振りで部屋の空気を循環",
    "features": [
      "DCモーター・風量1〜3は静音運転",
      "上下左右に自動で首振り",
      "風量6段階＋2/4/8時間タイマー",
      "適用床面積22畳・消費電力23W",
      "羽根とガードは分解して水洗い可"
    ],
    "img": "https://tshop.r10s.jp/enetroom/cabinet/11375185/11760512/imgrc0100049267.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fenetroom%2F273516-ss%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fenetroom%2F273516-ss%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DHCYCJQ2?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/circulator/ball-type/circulator-ai-dc-silent"
  },
  {
    "cat": "ricecooker",
    "maker": "象印",
    "model": "NW-SB10",
    "name": "STAN. IH炊飯ジャー",
    "price": 33298,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 2
    },
    "point": "インテリアになじむSTAN.デザインのIH炊飯器",
    "features": [
      "フラットな本体で拭き取りが簡単",
      "内ぶたは食器洗い乾燥機に対応",
      "白米炊き分け3コース",
      "5.5合炊き"
    ],
    "img": "https://tshop.r10s.jp/jhb-trade/cabinet/listing-man0002/4974305230768-1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fakindo%2Fnw-sb10-wa%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fakindo%2Fnw-sb10-wa%2F",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/stan/product/ricecooker/nw-sb.html",
    "amazon": "https://www.amazon.co.jp/dp/B0FH6CPYXY?tag=tanosiikitaic-22"
  },
  {
    "cat": "toothbrush",
    "maker": "ブラウン",
    "model": "オーラルB iO9",
    "name": "オーラルB iO9",
    "price": 38470,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 3,
      "eco": 2,
      "compact": 2,
      "multi": 2.9
    },
    "point": "リニアマグネット振動と歯ぐきケアの上位モデル",
    "features": [
      "やわらかな振動で歯垢を除去",
      "カラーディスプレイでガイド",
      "押しつけ防止センサー",
      "アプリで磨き残しチェック"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000000027/4210201328223_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4987176272409%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4987176272409%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%20%E3%82%AA%E3%83%BC%E3%83%A9%E3%83%ABB%20iO9&tag=tanosiikitaic-22",
    "officialUrl": "https://www.oralb.braun.co.jp/ja-jp/products/electric-toothbrushes/oral-b-io-series-9-electric-toothbrush"
  },
  {
    "cat": "heater",
    "maker": "シャープ",
    "model": "HX-TK12",
    "name": "プラズマクラスター加湿セラミックファンヒーター",
    "price": 22170,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2.6,
      "care": 3,
      "eco": 0.8,
      "compact": 0.8,
      "multi": 3
    },
    "rank": 1,
    "img": "https://tshop.r10s.jp/selectkoh/cabinet/11307696/imgrc0179154750.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fselectkoh%2Fwho836%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fselectkoh%2Fwho836%2F",
    "point": "暖房と加湿を1台で。加湿量650mL/hは電気温風機クラス最大級",
    "features": [
      "暖房強 1200W（50Hz）・木造3畳/コンクリ4.5畳まで",
      "加湿量650mL/h・タンク3.1L（強＋加湿で連続約4.8h）",
      "加湿の適用は木造11畳・プレハブ18畳",
      "プラズマクラスター7000搭載・フィルター自動洗浄",
      "電気代 強 約37円/時（31円/kWh・50Hz）"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0DM8JRW5B?tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/danbou/products/hxtk12/"
  },
  {
    "cat": "heater",
    "maker": "パナソニック",
    "model": "DS-FZX1200",
    "name": "ナノイーX搭載セラミックファンヒーター",
    "price": 19900,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2.6,
      "care": 3,
      "eco": 1.6,
      "compact": 1.8,
      "multi": 2
    },
    "img": "https://tshop.r10s.jp/kaden-sakura/cabinet/gazou53/ds-fzx1200-h.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4549980793091%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4549980793091%2F",
    "point": "ナノイーXとひと・室温センサー搭載。奥行14cmの薄型",
    "features": [
      "温風 強1170W/弱640W(50Hz)",
      "ひとセンサー・室温センサーで自動節電",
      "ナノイーX搭載",
      "37.9×23.5×14.0cm（高さ×幅×奥行）",
      "電気代 強 約36.3円/時（31円/kWh換算・室温15℃）"
    ],
    "officialUrl": "https://panasonic.jp/danbo/products/DS-FZX1200/spec.html",
    "amazon": "https://www.amazon.co.jp/dp/B0DGP3YGK6?tag=tanosiikitaic-22"
  },
  {
    "cat": "heater",
    "maker": "アイリスオーヤマ",
    "model": "ACH-LW12A",
    "name": "大風量セラミックファンヒーター Wセンサー付",
    "price": 8481,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 0.8,
      "power": 2,
      "care": 1,
      "eco": 2.6,
      "compact": 2.7,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/171online-shop/cabinet/home/04/4967576705394.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2F171online-shop%2F4967576705394%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2F171online-shop%2F4967576705394%2F",
    "point": "1万円以下でWセンサー。脱衣所や足元にちょうどいい1台",
    "features": [
      "ターボ1200W/標準1000W/節電550Wの3段階",
      "人感＋室温のWセンサーで自動運転",
      "木造3畳・コンクリ4.5畳まで（断熱材なし）",
      "270×130×378mm / 2.4kg と軽量",
      "温度設定16/20/24/28℃・転倒時停止"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0DDSH5DM3?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/support/4967576705394"
  },
  {
    "cat": "heater",
    "maker": "パナソニック",
    "model": "DB-U12T",
    "name": "電気しき毛布 シングルSサイズ",
    "price": 7184,
    "spot": true,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 0.6,
      "care": 2,
      "eco": 3,
      "compact": 3,
      "multi": 1
    },
    "rank": 2,
    "img": "https://tshop.r10s.jp/konan/cabinet/sa020/4549077646163_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkonan%2F4549077646163%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fkonan%2F4549077646163%2F",
    "point": "1時間 約1.0円。部屋ごと暖めない省エネ暖房",
    "features": [
      "消費電力 定格54W",
      "1時間の電気代 強 約1.0円（室温10℃）",
      "約140×80cmのシングルSサイズ",
      "標準表面温度 強51℃／「3」37℃",
      "コントローラーを外して丸洗い可"
    ],
    "officialUrl": "https://panasonic.jp/danbo/products/DB-U12T/spec.html",
    "amazon": "https://www.amazon.co.jp/dp/B07G3KG1Q7?tag=tanosiikitaic-22"
  },
  {
    "cat": "heater",
    "maker": "コロナ",
    "model": "CHK-C12B",
    "name": "ウォールヒート 壁掛型遠赤外線暖房機",
    "price": 37700,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 2,
      "care": 2,
      "eco": 2.6,
      "compact": 2.6,
      "multi": 2
    },
    "img": "https://tshop.r10s.jp/auc-ventistyle/cabinet/corona/imgrc0131235750.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fra-kudenmart%2Fchk-c12b-w%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fra-kudenmart%2Fchk-c12b-w%2F",
    "point": "壁掛けで床を占領しない。脱衣所のヒートショック対策に",
    "features": [
      "壁掛け設置で床スペースを使わない",
      "強1200W／弱600Wの2段階切換",
      "人感センサーで自動ON・OFF",
      "運転音 弱26dB（強42dB）",
      "ecoオート運転・切タイマー0.5/1/2h",
      "夏は涼風運転も使える（日本製）"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B0DGS4D2RH?tag=tanosiikitaic-22",
    "officialUrl": "https://www.corona.co.jp/heating/wallheat/lineup.html"
  },
  {
    "cat": "heater",
    "maker": "パナソニック",
    "model": "DC-2NK",
    "name": "着せかえカーペット用ヒーター 2畳",
    "price": 11324,
    "spot": true,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 1,
      "care": 2,
      "eco": 2,
      "compact": 1,
      "multi": 2
    },
    "img": "https://tshop.r10s.jp/ec-current/cabinet/377/4549077646019.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4549077646019%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4549077646019%2F",
    "point": "足元から暖める2畳用。暖房面積を半分に切り換えて節電",
    "features": [
      "2畳相当・定格490W",
      "1時間の電気代 高 約10.4円／中 約7.1円",
      "暖房面積を2面で切換できる",
      "室温センサー・2H/4H切タイマー・切り忘れ防止（8時間）",
      "176×176cm・約3.2kg / 12折で収納",
      "ダニ対策機能つき"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B01JS70F50?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/danbo/products/DC-2NK/spec.html"
  },
  {
    "cat": "heater",
    "maker": "デロンギ",
    "model": "RHJ21F0812-GY",
    "name": "オイルヒーター ヴェルティカルド",
    "price": 26800,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 2,
      "care": 3,
      "eco": 0.8,
      "compact": 0.6,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/delonghi/cabinet/06618479/item/0108156301/imgrc0107005791.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdelonghi%2F0108156301%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdelonghi%2F0108156301%2F",
    "point": "風が出ないから乾燥しにくい。表面温度 約80℃のやけどしにくい設計",
    "features": [
      "消費電力1200W・適用畳数8〜10畳",
      "平均表面温度 約80℃で子ども部屋や寝室にも",
      "サーモスタットで設定温度を自動キープ",
      "24時間タイマー（30分単位でON/OFF設定）",
      "幅260×奥行430×高さ650mm / 約12.4kg・キャスター付き",
      "電気代 最大 約37.2円/時（31円/kWh換算）"
    ],
    "amazon": "https://www.amazon.co.jp/dp/B09BTV9SSQ?tag=tanosiikitaic-22",
    "officialUrl": "https://www.delonghi.com/ja-jp/p/oiruhi%E3%83%BCta%E3%83%BC-rhj21f0812-gy-vueruteikarudo-oiruhi%E3%83%BCta%E3%83%BC-shida%E3%83%BCgure%E3%83%BC/RHJ21F0812-GY.html?pid=0108156301"
  },
  {
    "cat": "heater",
    "maker": "コロナ",
    "model": "DH-1225R",
    "name": "遠赤外線暖房機 コアヒート",
    "price": 28000,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2.6,
      "care": 2,
      "eco": 1.6,
      "compact": 1.8,
      "multi": 1
    },
    "rank": 3,
    "img": "https://tshop.r10s.jp/edion/cabinet/goods/ll/img_500/4906128560937_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fselect-rainbow%2F4906128560937%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fselect-rainbow%2F4906128560937%2F",
    "point": "シーズヒーターの遠赤外線でからだのしんまで温かい。省エネ機能も充実",
    "features": [
      "暖房出力1150W・温度調節11段階",
      "消費電力 通常1150〜330W／ゆらぎ運転820〜200W",
      "BCコーティングのシーズヒーターで遠赤外線を放射",
      "省エネセンサー＋ゆらぎ運転で電気代を節約",
      "タテヨコ自在・自動首振り3段階（30°/50°/70°）",
      "高さ718×幅343×奥行293mm / 6.3kg・日本製",
      "電気代 強 約35.7円/時（31円/kWh換算）"
    ],
    "officialUrl": "https://www.corona.co.jp/heating/coreheat/past/coreheat/lineup.html",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B3%E3%83%AD%E3%83%8A%20%E9%9B%BB%E6%B0%97%E3%82%B9%E3%83%88%E3%83%BC%E3%83%96&tag=tanosiikitaic-22"
  },
  {
    "cat": "heater",
    "maker": "コロナ",
    "model": "DH-C926",
    "name": "遠赤外線電気ストーブ スリムカーボン",
    "price": 17700,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 1.6,
      "care": 2,
      "eco": 1.7,
      "compact": 2.7,
      "multi": 1
    },
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9326/4906128584735.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ffansfactory%2F4906128584735%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ffansfactory%2F4906128584735%2F",
    "point": "3.4kgと軽くてスリム。スイッチひとつですぐ暖まるカーボンヒーター",
    "features": [
      "暖房出力900W・消費電力900〜350W（10段階）",
      "遠赤外線カーボンヒーターで立ち上がりが速い",
      "自動首振り（70°）で広めに暖める",
      "高さ897×幅306×奥行306mm / 3.4kg のスリム設計",
      "転倒オフスイッチ・過熱防止装置つき（日本製）",
      "電気代 強 約27.9円/時（31円/kWh換算）"
    ],
    "officialUrl": "https://www.corona.co.jp/heating/coreheat/slimcarbon/lineup.html",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B3%E3%83%AD%E3%83%8A%20%E9%9B%BB%E6%B0%97%E3%82%B9%E3%83%88%E3%83%BC%E3%83%96&tag=tanosiikitaic-22"
  },
  {
    "cat": "heater",
    "maker": "アイリスオーヤマ",
    "model": "APH-16B-H",
    "name": "デスクパネルヒーター",
    "price": 7680,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2.8,
      "power": 0.8,
      "care": 2,
      "eco": 2.9,
      "compact": 2.8,
      "multi": 1
    },
    "spot": true,
    "point": "机の下を囲って足元だけ暖める。160Wで1時間 約5.0円",
    "features": [
      "消費電力160W（1時間 約5.0円・31円/kWh換算）",
      "温度調節つき（強 約55℃）・6時間で自動OFF",
      "幅45×奥行30×高さ48cm・約1.7kg、折りたたんで収納できる",
      "風が出ないので音が静かで、空気も乾かさない"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/592/4967576672061.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4967576672061%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4967576672061%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CGTKQS9M?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/for-feet-heating-appliances/desk-heater/desk-panel-heater"
  },
  {
    "cat": "heater",
    "maker": "ダイニチ",
    "model": "FW-32S7",
    "name": "石油ファンヒーター S TYPE",
    "price": 19014,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2.9,
      "care": 1,
      "eco": 1.8,
      "compact": 0.8,
      "multi": 2
    },
    "point": "部屋全体を暖めたいなら灯油。木造9畳・コンクリート12畳まで",
    "features": [
      "暖房出力 3.20〜0.74kW（灯油）・木造9畳／コンクリート12畳まで",
      "電気は大火力98W／小火力52W（点火時370W）・着火約35秒",
      "タンク5.0Lで連続16.1〜69.4時間",
      "消し忘れ消火・対震自動消火・不完全燃焼防止つき、本体3年保証",
      "灯油の補給と1時間に1〜2回の換気が必要。賃貸は使用可能か要確認"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001881/4951272036753_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4951272036753%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4951272036753%2F",
    "amazon": "",
    "officialUrl": "https://www.dainichi-net.co.jp/products/fanheater/lineup/s2026/"
  },
  {
    "cat": "futon",
    "maker": "アイリスオーヤマ",
    "model": "FK-W3",
    "name": "ふとん乾燥機 カラリエ ツインノズル",
    "price": 16250,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 2,
      "eco": 1.8,
      "compact": 1.9,
      "multi": 2
    },
    "rank": 3,
    "point": "2組同時＋「寝ながらモード」付きの2026年モデル",
    "features": [
      "ノズル2本でふとん2組を同時に乾燥",
      "寝ながらモードで就寝中も足元をあたためる（メーカーによる）",
      "ダニモード・くつ乾燥ノズル2個付き",
      "最大880W・タイマー15〜180分"
    ],
    "img": "https://tshop.r10s.jp/etre/cabinet/itemimage43/1304694.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4967576863414%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4967576863414%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HPSMTP4Y?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/kararie/futon/fk-w3-product/"
  },
  {
    "cat": "futon",
    "maker": "アイリスオーヤマ",
    "model": "FK-W2",
    "name": "ふとん乾燥機 カラリエ ツインノズル",
    "price": 11798,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 1.8,
      "care": 2,
      "eco": 1.8,
      "compact": 1.9,
      "multi": 2
    },
    "rank": 2,
    "point": "2組同時に使えるツインノズルが1万円台前半",
    "features": [
      "ノズル2本でふとん2組を同時に乾燥",
      "ダニ・冬・夏・あたためのモード",
      "くつ乾燥アタッチメント2個付き",
      "760W・約2.4kgの小型ボディ"
    ],
    "img": "https://tshop.r10s.jp/beisia/cabinet/image109/4967576541688s_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4967576541688%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4967576541688%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20FK-W2-W&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/home-appliances/dryer/futon-dryer/drier-bed-twin-w1"
  },
  {
    "cat": "futon",
    "maker": "アイリスオーヤマ",
    "model": "FK-WH2",
    "name": "ふとん乾燥機 カラリエ ハイパワーツインノズル",
    "price": 16727,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 3,
      "care": 2,
      "eco": 0.8,
      "compact": 2,
      "multi": 2
    },
    "point": "最大1150Wのハイパワー。速く温めたい人向け",
    "features": [
      "最大1150Wのハイパワー",
      "ノズル2本でふとん2組を同時に",
      "くつ乾燥アタッチメント2個付き",
      "タイマー5〜180分・約2.2kg"
    ],
    "img": "https://tshop.r10s.jp/beisia/cabinet/image111/4967576674713s_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4967576674713%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fec-current%2F4967576674713%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20FK-WH2-W&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/home-appliances/dryer/futon-dryer/drier-bed-high-power-twin"
  },
  {
    "cat": "futon",
    "maker": "アイリスオーヤマ",
    "model": "FK-D2",
    "name": "ふとん乾燥機 カラリエ シングルノズル",
    "price": 14200,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 2,
      "care": 2,
      "eco": 1.8,
      "compact": 0.8,
      "multi": 2
    },
    "point": "布張りの本体で寝室に置きっぱなしにしやすい",
    "features": [
      "インテリアになじむファブリック調の本体",
      "約80cmのロングホースでベッドにも床のふとんにも",
      "ノズルハンガーで衣類乾燥にも使える",
      "ダニ・冬・夏・あたための4モード"
    ],
    "img": "https://tshop.r10s.jp/jism/cabinet/0103/4967576618250.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjism%2F4967576618250-21-76325-n%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fjism%2F4967576618250-21-76325-n%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20FK-D2-B&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/kararie/futon/fk-d2-product/"
  },
  {
    "cat": "futon",
    "maker": "象印",
    "model": "RF-FB20",
    "name": "ふとん乾燥機 スマートドライ（パワフルモデル）",
    "price": 14900,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.6,
      "care": 3,
      "eco": 2.6,
      "compact": 1,
      "multi": 3
    },
    "rank": 1,
    "point": "マットもホースも不要。象印で最大風量のパワフルモデル",
    "features": [
      "開いて差し込むだけ・マットもホースも不要",
      "ツインファンでシングル約35分（冬コース）",
      "ダニ対策コース（シングル80分）",
      "衣類・くつ乾燥はアタッチメントなしで"
    ],
    "img": "https://tshop.r10s.jp/telaffy/cabinet/2023/08/rf-fb20-wa.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjyousui%2Frf-fb20-wa001%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fjyousui%2Frf-fb20-wa001%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CD3KPHLQ?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/life/coverlet-dryer/rf-fb/"
  },
  {
    "cat": "futon",
    "maker": "象印",
    "model": "RF-UA10",
    "name": "ふとん乾燥機 スマートドライ（コンパクトモデル）",
    "price": 12569,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 3,
      "power": 1,
      "care": 3,
      "eco": 1.6,
      "compact": 1.6,
      "multi": 3
    },
    "point": "マット・ホース不要のシンプル＆コンパクト版",
    "features": [
      "マットもホースも不要の3ステップ",
      "運転音 約49dB（ふとん乾燥時）",
      "ダニ対策コース（120分）・冬コース50分",
      "衣類・くつ乾燥にも対応"
    ],
    "img": "https://tshop.r10s.jp/winkstore/cabinet/258000/257652.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fwinkstore%2F257652%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fwinkstore%2F257652%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CD3L35YL?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/life/coverlet-dryer/rf-ua/"
  },
  {
    "cat": "futon",
    "maker": "日立",
    "model": "HFK-VS6000",
    "name": "ふとん乾燥機 アッとドライ",
    "price": 15460,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 1.6,
      "care": 2,
      "eco": 3,
      "compact": 0.6,
      "multi": 3
    },
    "point": "ダニ対策約65分・衣類1kgまで乾かせる多機能機",
    "features": [
      "アタッチメントを挟んでふとんの両面を一度に",
      "ダニ対策コース 約65分（約60℃・シングル）",
      "衣類乾燥（約1kg）・くつ乾燥・低温コース",
      "ホースとアタッチメントを本体に収納"
    ],
    "img": "https://tshop.r10s.jp/premoa/cabinet/pics/658/4526044017485.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fpremoa%2F4526044017485%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fpremoa%2F4526044017485%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CLXVXXPB?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/futon/hfk-vs6000/"
  },
  {
    "cat": "futon",
    "maker": "日立",
    "model": "HFK-CV1B",
    "name": "ふとん乾燥機 アッとドライ（コンパクト）",
    "price": 10880,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 0.6,
      "care": 2,
      "eco": 0.8,
      "compact": 2.6,
      "multi": 2
    },
    "point": "約2.3kg・ボタン3つのコンパクト機",
    "features": [
      "幅20cm・約2.3kgの小型軽量",
      "ボタン3つのシンプル操作",
      "アタッチメントとホースを本体に収納",
      "衣類/ダニコース（衣類は別売カバーで）"
    ],
    "img": "https://tshop.r10s.jp/beisiadenki/cabinet/cm222/imgrc0147033802.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbeisiadenki%2F4526044017379%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fbeisiadenki%2F4526044017379%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0BRR85YQ2?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/futon/hfk-cv1b/"
  },
  {
    "cat": "futon",
    "maker": "パナソニック",
    "model": "FD-F06S2",
    "name": "ふとん暖め乾燥機",
    "price": 13908,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 0.6,
      "care": 2,
      "eco": 0.8,
      "compact": 1.7,
      "multi": 2
    },
    "point": "差し込むだけのノズルで寝る前の足もとをすぐ暖める",
    "features": [
      "マットなし・すぐぽかノズルを差し込むだけ",
      "足もとモード（5分）で寝る前にすぐ暖める",
      "ルーバー調整でくつ・小物衣類も",
      "収納時の幅14cm・約3.2kg"
    ],
    "img": "https://tshop.r10s.jp/e-wellness/cabinet/a07000079/478886014.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-wellness%2F478886014%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-wellness%2F478886014%2F",
    "amazon": "https://www.amazon.co.jp/dp/B01JIVVMTE?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/futon/products/FD-F06S2.html"
  },
  {
    "cat": "futon",
    "maker": "カドー",
    "model": "FEN-L01",
    "name": "ふとん乾燥機 FOEHN LITE",
    "price": 14570,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 0.7,
      "care": 3,
      "eco": 2,
      "compact": 3,
      "multi": 1
    },
    "point": "約400gのスティック型。海外電圧にも対応",
    "features": [
      "直径約4.5cm・約400gのスティック型",
      "乾燥・ダニ対策コース（約80分・約60℃の温風）",
      "あたため約10分・送風コース",
      "AC100〜240V対応で旅行にも"
    ],
    "img": "https://tshop.r10s.jp/akindo/cabinet/l48/fen-l01-wg.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fakindo%2Ffen-l01-wg%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fakindo%2Ffen-l01-wg%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0F3CFZWPP?tag=tanosiikitaic-22",
    "officialUrl": "https://cdn.cado.com/manual/manual_safety_fen-l01.pdf"
  },
  {
    "cat": "heater",
    "maker": "ダイニチ",
    "model": "FW-5626L",
    "name": "石油ファンヒーター Lタイプ",
    "price": 27660,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 3,
      "care": 2,
      "eco": 1.8,
      "compact": 0.8,
      "multi": 2
    },
    "point": "木造15畳・コンクリート20畳。広いリビングを部屋ごと暖める",
    "features": [
      "暖房出力5.60kW（木造15畳／コンクリート20畳まで）",
      "9Lの大容量タンクで給油の回数が少ない",
      "運転音41〜25dB・ecoおまかせモード",
      "本体3年保証（メーカー公表）"
    ],
    "img": "https://tshop.r10s.jp/daiyu8/cabinet/images258/4951272036913_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4951272036913%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4951272036913%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0H943YGLF?tag=tanosiikitaic-22",
    "officialUrl": "https://www.dainichi-net.co.jp/products/fanheater/lineup/l2026/"
  },
  {
    "cat": "ricecooker",
    "maker": "象印",
    "model": "NW-MC07",
    "name": "圧力IH炊飯ジャー 豪熱大火力 4合",
    "price": 45500,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.9,
      "care": 2,
      "eco": 2,
      "compact": 2.8,
      "multi": 3
    },
    "point": "1〜2人向けの4合で、圧力IHの上位機能をそろえた小容量モデル",
    "features": [
      "4合炊きの圧力IH（豪熱大火力）",
      "鉄器コート黒まる厚釜（厚さ2.2mm）",
      "わが家炊き49通り・炊き分け圧力7通り",
      "特急メニュー・最長30時間の保温"
    ],
    "img": "https://tshop.r10s.jp/first23/cabinet/etc/etc/fi-4974305231345.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdigitallab%2Fnw-mc07-bz%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdigitallab%2Fnw-mc07-bz%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0G69ZLCFR?tag=tanosiikitaic-22",
    "officialUrl": "https://www.zojirushi.co.jp/syohin/rice/ricecooker/nw-mc/"
  },
  {
    "cat": "humidifier",
    "maker": "ダイニチ",
    "model": "HD-C900H",
    "name": "ハイブリッド式加湿器 Cタイプ",
    "price": 23178,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 2.9,
      "care": 2,
      "eco": 2.8,
      "compact": 1,
      "multi": 1
    },
    "point": "プレハブ洋室24畳まで。広い部屋向けをおさえた価格で",
    "features": [
      "プレハブ洋室24畳・木造和室14.5畳まで",
      "加湿量860mL/h・タンク4.7L",
      "静音モード 27〜15dB",
      "ecoモードは消費電力14W（50Hz）"
    ],
    "img": "https://tshop.r10s.jp/d-price/cabinet/d65/hd-c900h-h_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-price%2Fhd-c900h-h%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-price%2Fhd-c900h-h%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FH9X6J4F?tag=tanosiikitaic-22",
    "officialUrl": "https://www.dainichi-net.co.jp/products/humidifier/lineup/c2025/"
  },
  {
    "cat": "dehumidifier",
    "maker": "アイリスオーヤマ",
    "model": "IJC-M120",
    "name": "衣類乾燥除湿機 コンプレッサー式 12L",
    "price": 28941,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 2.6,
      "care": 2,
      "eco": 2,
      "compact": 0.8,
      "multi": 2
    },
    "point": "鉄筋30畳まで。広い部屋の除湿と部屋干しを手ごろな価格で",
    "features": [
      "除湿能力12L/日（鉄筋30畳・木造15畳まで）",
      "衣類乾燥は速乾・標準・ひかえめの3モード",
      "約4Lタンク（満水で自動停止）",
      "消費電力265W（50Hz）"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/434/4967576534239.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdaishinshop%2F155-534239%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdaishinshop%2F155-534239%2F",
    "amazon": "https://www.amazon.co.jp/dp/B096TX3P28?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/manual/pdf/518135.pdf"
  },
  {
    "cat": "purifier",
    "maker": "アイリスオーヤマ",
    "model": "KAP-S303",
    "name": "空気清浄機 16畳",
    "price": 18800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2.9,
      "power": 1.6,
      "care": 2,
      "eco": 2.8,
      "compact": 3,
      "multi": 1
    },
    "point": "16畳まで対応。リビングにも置ける手ごろな単機能タイプ",
    "features": [
      "適用床面積16畳",
      "運転音19〜46dB",
      "消費電力2〜19W",
      "直径23.8cm・約2.5kgのコンパクト設計"
    ],
    "img": "https://tshop.r10s.jp/jism/cabinet/0143/4967576790864.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fjism%2F4967576790864-22-9800-n%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fjism%2F4967576790864-22-9800-n%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20%E7%A9%BA%E6%B0%97%E6%B8%85%E6%B5%84%E6%A9%9F%20KAP-S303&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/aircleaner/single-function/standard-air-cleaner"
  },
  {
    "cat": "circulator",
    "maker": "シャープ",
    "model": "PK-18S03",
    "name": "プラズマクラスターサーキュレーター",
    "price": 21700,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2.8,
      "care": 2,
      "eco": 1.8,
      "compact": 1.8,
      "multi": 3
    },
    "point": "30畳まで対応。プラズマクラスターNEXT搭載の多機能モデル",
    "features": [
      "〜30畳対応（メーカー基準の風量）",
      "プラズマクラスターNEXT搭載",
      "上下左右に首を振る3Dターン",
      "約2.6kg"
    ],
    "img": "https://tshop.r10s.jp/pc-bomber-shop/cabinet/mastertool91/253950008799300.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmellow%2Fpk-18s03-h%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fmellow%2Fpk-18s03-h%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B7%E3%83%A3%E3%83%BC%E3%83%97%20%E3%82%B5%E3%83%BC%E3%82%AD%E3%83%A5%E3%83%AC%E3%83%BC%E3%82%BF%E3%83%BC%20PK-18S03&tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/pci_fan/products/pk-18s03/"
  },
  {
    "cat": "fan",
    "maker": "アイリスオーヤマ",
    "model": "TWF-CD83",
    "name": "タワーファン DCモーター",
    "price": 10978,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 1,
      "care": 2,
      "eco": 3,
      "compact": 2.8,
      "multi": 1
    },
    "point": "幅24.5cmのスリムなタワー型。置き場所をとらない",
    "features": [
      "設置面 幅24.5×奥行24.5cmのタワー型",
      "DCモーター・消費電力16W",
      "風量10段階＋リズム風3種類",
      "切タイマー1〜12時間"
    ],
    "img": "https://tshop.r10s.jp/ksdenki/cabinet/images/n0000000055/4967576694322_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4967576694322%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4967576694322%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CW2Z5X1J?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/tower-fan-fan/tower-fan/tower-fan-basic/"
  },
  {
    "cat": "kettle",
    "maker": "タイガー",
    "model": "PTV-A120",
    "name": "蒸気レス電気ケトル QUICK＆SAFE＋ 1.2L",
    "price": 10737,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 2,
      "eco": 2,
      "compact": 0.8,
      "multi": 3
    },
    "point": "1.2Lの大容量で温度調節もできる、蒸気レスの安全設計",
    "features": [
      "1.2Lの大容量",
      "ダイヤルで6段階の温度調節",
      "蒸気キャッチャー構造で蒸気が出ない",
      "転倒お湯もれ防止・本体二重構造"
    ],
    "img": "https://tshop.r10s.jp/kenkocom/cabinet/834/4904710440834.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-price%2Fptv-a120-hc%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fd-price%2Fptv-a120-hc%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DFVW5WVY?tag=tanosiikitaic-22",
    "officialUrl": "https://tiger-corporation.com/en/jpn/product/kettle-pot/ptv-a"
  },
  {
    "cat": "vacuum",
    "maker": "日立",
    "model": "PV-BS1L",
    "name": "すごかるスティック",
    "price": 23480,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 2,
      "care": 2,
      "eco": 2.8,
      "compact": 2.9,
      "multi": 1
    },
    "point": "0.97kgの軽さと自走式ヘッドを3万円以下で",
    "features": [
      "質量0.97kg（本体・パイプ・ヘッド・電池の合計）",
      "自走コンパクトヘッドで軽い力で動かせる",
      "コードレスのスティック型"
    ],
    "img": "https://tshop.r10s.jp/akindo/cabinet/l37/pv-bs1l-w.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4549873176796%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Femedama%2F4549873176796%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CF4HZZ9M?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/clean/lineup/pv-bs1l/"
  },
  {
    "cat": "robot",
    "maker": "SwitchBot",
    "model": "お掃除ロボット S30",
    "name": "お掃除ロボット S30",
    "price": 89800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 3,
      "care": 2.9,
      "eco": 1,
      "compact": 2.6,
      "multi": 3
    },
    "point": "直径28cmの小型ながら、ゴミ捨てもモップ洗いも全自動",
    "features": [
      "直径28cm・高さ9.9cmの小型ボディ",
      "最大15,000Paの吸引力",
      "ステーションがゴミを自動回収",
      "ローラーモップを自動で洗浄・温風乾燥"
    ],
    "img": "https://tshop.r10s.jp/ec-current/cabinet/9356/0810150549430.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fgadgetmarche%2F0810150549430%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fgadgetmarche%2F0810150549430%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0GYX1PY29?tag=tanosiikitaic-22",
    "officialUrl": "https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-s30"
  },
  {
    "cat": "toothbrush",
    "maker": "ブラウン",
    "model": "オーラルB PRO1",
    "name": "オーラルB PRO1",
    "price": 5310,
    "size": [
      "s",
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 2,
      "care": 2,
      "eco": 3,
      "compact": 1,
      "multi": 0.8
    },
    "point": "替えブラシを付け替えて家族で使いやすい回転式の入門機",
    "features": [
      "丸型ブラシの回転式",
      "オーラルBの替えブラシを人数分そろえて付け替えられる",
      "充電式（AC100-110V）"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000000511/4210201402473_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4210201402473%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4210201402473%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%20%E3%82%AA%E3%83%BC%E3%83%A9%E3%83%ABB%20PRO1&tag=tanosiikitaic-22",
    "officialUrl": "https://www.rakuten.co.jp/oralb-braun/"
  },
  {
    "cat": "dryer",
    "maker": "テスコム",
    "model": "TD760A",
    "name": "マイナスイオン ヘアドライヤー",
    "price": 9980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 1,
      "eco": 3,
      "compact": 3,
      "multi": 1
    },
    "point": "本体約320gの軽さ。動作音が控えめなI字型（メーカーによる）",
    "features": [
      "本体約320g（コード除く）の軽量I字型",
      "従来機比 約7%の低騒音化（メーカーによる）",
      "HIGH・LOW・COOL・AUTOの4モード",
      "1200W・TURBO時4.1m³/分（自社基準）"
    ],
    "img": "https://tshop.r10s.jp/denkichiweb/cabinet/10776559/4975302176035_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdejikura%2F4975302176035%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdejikura%2F4975302176035%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0D4724QJ3?tag=tanosiikitaic-22",
    "officialUrl": "https://www.elecom.co.jp/products/TD760A-W.html"
  },
  {
    "cat": "futon",
    "maker": "山善",
    "model": "ZFE-W800",
    "name": "ふとん乾燥機 ダブルノズル",
    "price": 9980,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 1.8,
      "care": 2,
      "eco": 1.8,
      "compact": 1.9,
      "multi": 1
    },
    "point": "ノズル2本で2組同時に使えて1万円以下",
    "features": [
      "ノズル2本でふとん2組を同時に乾燥",
      "夏・冬・あたため・ダニの自動モード",
      "760W・タイマー15分〜3時間",
      "約2.5kg"
    ],
    "img": "https://tshop.r10s.jp/yamazenkaden/cabinet/main-img/013/main-91717.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamazenkaden%2F91717%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamazenkaden%2F91717%2F",
    "amazon": "https://www.amazon.co.jp/dp/B08WPFYL94?tag=tanosiikitaic-22",
    "officialUrl": "https://yamazenbizcom.jp/client_info/YAMAZEN/itemimage/manual/91717.pdf"
  },
  {
    "cat": "futon",
    "maker": "ドウシシャ",
    "model": "HKA-041",
    "name": "ふとんジェット ヘキサゴン",
    "price": 9980,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 0.7,
      "care": 3,
      "eco": 2,
      "compact": 2.9,
      "multi": 1
    },
    "point": "ホース不要のスティック型。ダブルの布団まで1万円以下で",
    "features": [
      "差し込むだけのスティック型・約625g",
      "対応ふとんはダブルまで（短い辺140cm以内）",
      "あたため約10分／乾燥約60分／ダニ対策約80分（約60℃）",
      "定格消費電力460W"
    ],
    "img": "https://tshop.r10s.jp/eclity/cabinet/item/dss/etc3/dss-hka-041bg_b.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Feclity%2Fdss-hka-041bg%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Feclity%2Fdss-hka-041bg%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DVKNBNLV?tag=tanosiikitaic-22",
    "officialUrl": "https://e-doshisha.com/manual/pdf/HKA-041.pdf"
  },
  {
    "cat": "microwave",
    "maker": "アイリスオーヤマ",
    "model": "IMB-T178",
    "name": "単機能レンジ 17L ターンテーブル",
    "price": 9779,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 0.8,
      "care": 1,
      "eco": 3,
      "compact": 3,
      "multi": 0
    },
    "point": "1万円以下で買える、あたため専用のシンプルな17L",
    "features": [
      "約17Lのターンテーブル式",
      "ヘルツフリーで東日本・西日本どちらでも使える",
      "出力 50Hz:500W／60Hz:650W相当",
      "幅44cmのコンパクト設計"
    ],
    "img": "https://tshop.r10s.jp/etre/cabinet/itemimage19/1243742.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fetre%2F1243742%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fetre%2F1243742%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0BD54BJ11?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/cooking-appliances/microwave-microwave-oven/single-function-range/microwave-17l-turntable"
  },
  {
    "cat": "microwave",
    "maker": "アイリスオーヤマ",
    "model": "IMB-F2001",
    "name": "単機能レンジ 20L フラットテーブル",
    "price": 17800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 0.8,
      "care": 2,
      "eco": 3,
      "compact": 2,
      "multi": 0
    },
    "point": "お皿が回らないフラット庫内の20L。大きなお弁当も入れやすい",
    "features": [
      "約20Lのワイドなフラット庫内（ターンテーブルなし）",
      "ヘルツフリーで東日本・西日本どちらでも使える",
      "出力 50Hz:500W／60Hz:650W相当",
      "庫内を拭き掃除しやすい"
    ],
    "img": "https://tshop.r10s.jp/k-kitchen/cabinet/tasya96/103245.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fk-kitchen%2F103245%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fk-kitchen%2F103245%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20IMB-F2001&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/cooking-appliances/microwave-microwave-oven/single-function-range/microwave-20l-flat-table"
  },
  {
    "cat": "microwave",
    "maker": "アイリスオーヤマ",
    "model": "MO-F1810",
    "name": "オーブンレンジ 18L フラットテーブル",
    "price": 18180,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 1.8,
      "care": 2,
      "eco": 2.7,
      "compact": 2,
      "multi": 2
    },
    "point": "2万円以下でオーブン・グリルも使える18Lのフラット型",
    "features": [
      "約18Lのフラット庫内",
      "オーブン100〜250℃・発酵35/40℃",
      "トーストやグリル料理にも使える",
      "出力 50Hz:500W／60Hz:650W相当"
    ],
    "img": "https://tshop.r10s.jp/nttxstore/cabinet/13983986/qzx8490.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Frcmdse%2Fej-4967576635851%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Frcmdse%2Fej-4967576635851%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0BJCXSB6P?tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/cooking-appliances/microwave-microwave-oven/microwave-oven/microwave-oven-18l-flat-table"
  },
  {
    "cat": "microwave",
    "maker": "東芝",
    "model": "ER-S6C",
    "name": "単機能電子レンジ 19L",
    "price": 23600,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 0.8,
      "care": 2,
      "eco": 2,
      "compact": 3,
      "multi": 1
    },
    "point": "あたためは最高900W。速さ重視の単機能フラット（2026年11月発売）",
    "features": [
      "約19Lのフラット庫内",
      "あたためは最高900W（最大2分）",
      "ワンタッチあたため・見やすいバックライト液晶",
      "幅46.9cm・約11kg"
    ],
    "img": "https://tshop.r10s.jp/winkstore/cabinet/278000/277612.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fl-nana%2F4904530146558%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fl-nana%2F4904530146558%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%9D%B1%E8%8A%9D%20%E9%9B%BB%E5%AD%90%E3%83%AC%E3%83%B3%E3%82%B8%20ER-S6C&tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/microwaves/er-s6c"
  },
  {
    "cat": "microwave",
    "maker": "日立",
    "model": "MRO-F6E",
    "name": "オーブンレンジ 27L",
    "price": 39689,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 3,
      "eco": 1.7,
      "compact": 1,
      "multi": 2
    },
    "rank": 1,
    "point": "庫内の手入れをラクにする「らくメンテ」付きの27L",
    "features": [
      "27Lのワイド＆フラット庫内（幅39cm）",
      "オーブン最高250℃",
      "らくメンテで調理後の手入れがラク",
      "少量ボタン・10分以内のスピードメニュー"
    ],
    "img": "https://tshop.r10s.jp/e-cutestyle/cabinet/img058/p000000991640_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fecjoy%2F22249210%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fecjoy%2F22249210%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HJT6KFVX?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/range/lineup/mro-f6e/feature.html"
  },
  {
    "cat": "microwave",
    "maker": "東芝",
    "model": "ER-D100C",
    "name": "石窯ドーム 角皿式スチームオーブンレンジ 30L",
    "price": 51100,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 2.6,
      "compact": 1,
      "multi": 2
    },
    "rank": 3,
    "point": "30Lの大容量を5万円台で。家族の料理にも余裕",
    "features": [
      "30Lのワイド＆フラット庫内",
      "石窯ドームオーブン（上下ヒーター）最高250℃",
      "角皿式スチーム・自動メニュー97",
      "2026年8月発売"
    ],
    "img": "https://tshop.r10s.jp/hows01/cabinet/img07/4904530145278.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fl-nana%2F4904530145278%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fl-nana%2F4904530145278%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FPR3N32S?tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/microwaves/er-d100c/function"
  },
  {
    "cat": "microwave",
    "maker": "日立",
    "model": "MRO-S7E",
    "name": "ヘルシーシェフ 過熱水蒸気オーブンレンジ 27L",
    "price": 44990,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 3,
      "eco": 1.7,
      "compact": 1,
      "multi": 2
    },
    "point": "重量センサーで分量に合わせて加熱。外して洗えるテーブルプレート",
    "features": [
      "27Lのワイド＆フラット庫内",
      "過熱水蒸気でノンフライ調理も",
      "重量センサーで量に合わせて自動加熱",
      "外して丸洗いできるテーブルプレート"
    ],
    "img": "https://tshop.r10s.jp/e-cutestyle/cabinet/img058/p000000991642_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fecjoy%2F22249208%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fecjoy%2F22249208%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HJT8WYW5?tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/range/lineup/mro-s7e/feature.html"
  },
  {
    "cat": "microwave",
    "maker": "パナソニック",
    "model": "NE-BS5D",
    "name": "ビストロ スチームオーブンレンジ 26L",
    "price": 54980,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 3,
      "power": 2.6,
      "care": 2,
      "eco": 1.7,
      "compact": 1,
      "multi": 2
    },
    "rank": 2,
    "point": "ボタンひとつで両面こんがり。人気のビストロの26Lモデル",
    "features": [
      "26L・自動メニュー80",
      "大火力平面ヒーターで両面グリル",
      "赤外線センサーでスピードあたため",
      "2025年9月発売"
    ],
    "img": "https://tshop.r10s.jp/akindo/cabinet/l46/ne-bs5d-w.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fakindo%2Fne-bs5d-w%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fakindo%2Fne-bs5d-w%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FJLJ39XF?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/range/products/NE-BS5D.html"
  },
  {
    "cat": "microwave",
    "maker": "東芝",
    "model": "ER-D3000C",
    "name": "石窯ドーム 過熱水蒸気オーブンレンジ 30L",
    "price": 64585,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 3,
      "care": 2,
      "eco": 1.6,
      "compact": 1,
      "multi": 3
    },
    "point": "最高300℃・2段調理の石窯ドーム。焼き物にこだわる家族向け",
    "features": [
      "30Lのワイド＆フラット庫内",
      "石窯ドームオーブン最高300℃・2段調理",
      "8眼のワイド赤外線センサー",
      "自動メニュー122（2026年7月発売）"
    ],
    "img": "https://tshop.r10s.jp/denkichiweb/cabinet/13465671/4904530145254_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-cutestyle%2Fp000000982416%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-cutestyle%2Fp000000982416%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HJZ47QH1?tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/microwaves/er-d3000c/function"
  },
  {
    "cat": "microwave",
    "maker": "シャープ",
    "model": "AX-U1D",
    "name": "ウォーターオーブン ヘルシオ 26L",
    "price": 70932,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1,
      "power": 2.6,
      "care": 2,
      "eco": 0.8,
      "compact": 1,
      "multi": 3
    },
    "point": "過熱水蒸気で調理するヘルシオ。自動メニュー92",
    "features": [
      "26L・過熱水蒸気（ウォーターオーブン）",
      "オーブン最高250℃",
      "自動メニュー92",
      "幅48cm・約17kg"
    ],
    "img": "https://tshop.r10s.jp/winkstore/cabinet/275000/274529.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fwinkstore%2F274529%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fwinkstore%2F274529%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%B7%E3%83%A3%E3%83%BC%E3%83%97%20%E3%83%98%E3%83%AB%E3%82%B7%E3%82%AA%20AX-U1D&tag=tanosiikitaic-22",
    "officialUrl": "https://jp.sharp/range/products/axu1d/spec/"
  },
  {
    "cat": "purifier",
    "maker": "アイリスオーヤマ",
    "model": "AAP-AH50A",
    "name": "加湿空気清浄機 23畳",
    "price": 19800,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1.7,
      "power": 2.6,
      "care": 2,
      "eco": 1.8,
      "compact": 1,
      "multi": 3
    },
    "point": "空気清浄は23畳まで。加湿もできて2万円以下",
    "features": [
      "空気清浄の適用床面積23畳",
      "加湿量 約500mL/h（プレハブ洋室14畳まで）・タンク約3.5L",
      "運転音24〜54dB（空気清浄）",
      "上からも給水できる2WAY給水"
    ],
    "img": "https://tshop.r10s.jp/u-denki/cabinet/sinkitouroku/imgrc0127384897.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fu-denki%2F289205%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fu-denki%2F289205%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20AAP-AH50A&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/seasonal-appliances/aircleaner/humidifying-function/humidified-air-cleaner-23"
  },
  {
    "cat": "heater",
    "maker": "コロナ",
    "model": "FH-VX5726BY",
    "name": "石油ファンヒーター VXシリーズ",
    "price": 41720,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 3,
      "power": 3,
      "care": 2,
      "eco": 2.8,
      "compact": 0.8,
      "multi": 2
    },
    "point": "木造15畳・コンクリート20畳。運転音21dBからの静かな上位シリーズ",
    "features": [
      "暖房出力5.65〜0.80kW（木造15畳／コンクリート20畳まで）",
      "運転音21〜40dB（弱燃焼〜強燃焼）",
      "燃焼時の消費電力4〜10.5W",
      "タンク7.2L・秒速点火機能つき"
    ],
    "img": "https://tshop.r10s.jp/ra-kudenmart/cabinet/10127/fh-vx5726by-w.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fra-kudenmart%2Ffh-vx5726by-w%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fra-kudenmart%2Ffh-vx5726by-w%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HHD8DMTP?tag=tanosiikitaic-22",
    "officialUrl": "https://www.corona.co.jp/heating/fanheater/vx/lineup.html"
  },
  {
    "cat": "humidifier",
    "maker": "アイリスオーヤマ",
    "model": "AHM-HUT55A",
    "name": "上給水超音波ハイブリッド加湿器 6L",
    "price": 7880,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 2,
      "eco": 1.7,
      "compact": 2,
      "multi": 2
    },
    "point": "プレハブ洋室15畳まで。上から給水できるハイブリッド式が7千円台",
    "features": [
      "加湿量 最大550mL/h（プレハブ洋室15畳・木造和室9畳まで）",
      "タンク約6L・ふたを開けて上から給水もできる",
      "湿度を40〜70%の範囲で5%きざみに設定",
      "フィルターなしでふた・タンクを丸洗いできる"
    ],
    "img": "https://tshop.r10s.jp/etre/cabinet/itemimage43/1294509.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fpc-express%2F4967576796286%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fpc-express%2F4967576796286%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20%E5%8A%A0%E6%B9%BF%E5%99%A8%20AHM-HUT55A&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/support/4967576796286"
  },
  {
    "cat": "humidifier",
    "maker": "アピックス",
    "model": "ASZ-H4026",
    "name": "SHIZUKU hybrid ハイブリッド式アロマ加湿器",
    "price": 9680,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2.6,
      "care": 2,
      "eco": 1.9,
      "compact": 2,
      "multi": 2
    },
    "point": "プレハブ洋室17畳まで。広い部屋に届く加熱＋超音波のハイブリッド式が1万円以下",
    "features": [
      "加湿量 約600mL/h（木造10畳・プレハブ洋室17畳まで）",
      "タンク約4.0L・上から水を注げる上部給水",
      "加熱と超音波を組み合わせたハイブリッド式（消費電力140W）",
      "アロマトレイ・LEDライト付き（2026年10月発売）"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001945/4963027422414_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4963027422414%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4963027422414%2F",
    "amazon": "",
    "officialUrl": "https://www.apix-intl.co.jp/products/aszh4026/"
  },
  {
    "cat": "microwave",
    "maker": "ハイアール",
    "model": "JM-FH18J",
    "name": "単機能レンジ 18L フラット",
    "price": 14576,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 1,
      "power": 0.8,
      "care": 2,
      "eco": 3,
      "compact": 2,
      "multi": 1
    },
    "point": "1.5万円以下で自動メニュー13種類。2〜3人でも使える18Lフラット",
    "features": [
      "18Lのフラット庫内（ターンテーブルなし）",
      "ヘルツフリー（出力は50Hz:500W／60Hz:650W）",
      "自動メニュー13種類（お弁当・冷凍あたため・野菜ゆでなど）",
      "年間消費電力量59.5kWh/年"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000000772/4571526730888_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4571526730888%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4571526730888%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0BW9GT7YD?tag=tanosiikitaic-22",
    "officialUrl": "https://www.haier.com/jp/kitchen/jm-fh18j.shtml"
  },
  {
    "cat": "ricecooker",
    "maker": "東芝",
    "model": "RC-10HA",
    "name": "IHジャー炊飯器 5.5合",
    "price": 13920,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 0.8,
      "multi": 2
    },
    "point": "1.5万円以下で買える5.5合のIH。備長炭ダイヤモンド釜と本かまどコース",
    "features": [
      "5.5合のIH炊飯器（消費電力1100W）",
      "備長炭ダイヤモンド釜（外面に遠赤コート）",
      "東芝おすすめの「本かまど」コース",
      "凹凸の少ないフラット天面で拭きやすい（2026年11月発売）"
    ],
    "img": "https://tshop.r10s.jp/tokka-com/cabinet/10172/4904530148033.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftokka-com%2F4904530148033%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ftokka-com%2F4904530148033%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%9D%B1%E8%8A%9D%20RC-10HA&tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/rice-cookers/rc-10ha/spec/"
  },
  {
    "cat": "heater",
    "maker": "アラジン",
    "model": "AEH-G1000B",
    "name": "遠赤グラファイトヒーター",
    "price": 10834,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 1.7,
      "care": 2,
      "eco": 1.7,
      "compact": 2.7,
      "multi": 1
    },
    "point": "約0.2秒で立ち上がる速暖ヒーター。1000Wで約1.1万円",
    "features": [
      "消費電力 1000／750／500／250Wの4段階",
      "スイッチを入れて約0.2秒で発熱（メーカー公表）",
      "自動首振り（約70°）で広めに暖める",
      "高さ63×幅30×奥行30cm / 約3.0kg",
      "転倒オフスイッチつき・タイマーは無し（消し忘れに注意）",
      "電気代 1000Wで約31円/時（31円/kWh換算）"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001942/4962365031975_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4962365031975%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4962365031975%2F",
    "amazon": "",
    "officialUrl": "https://aladdin-aic.com/product/heater1000"
  },
  {
    "cat": "futon",
    "maker": "カドー",
    "model": "FEN-003",
    "name": "ふとん乾燥機 FOEHN 003",
    "price": 21510,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 0.6,
      "care": 3,
      "eco": 2,
      "compact": 3,
      "multi": 1
    },
    "point": "約420gのスティック型でダブルまで。静音運転も選べる",
    "features": [
      "直径約4.9×長さ約31.5cm・約420gのスティック型",
      "ダブルサイズのふとんにも対応（メーカー公表）",
      "あたため約10分／乾燥・ダニ対策約80分／送風約120分",
      "全コースで静音運転に切り替えできる・オゾン消臭つき",
      "消費電力420W（最大）・AC100〜240V対応"
    ],
    "img": "https://tshop.r10s.jp/akindo/cabinet/l49/fen-003-dg.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F4475225012%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamada-denki%2F4475225012%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0FXLJQ121?tag=tanosiikitaic-22",
    "officialUrl": "https://cado.com/pages/lp_foehn_003"
  },
  {
    "cat": "purifier",
    "maker": "ブルーエア",
    "model": "Blue Max 3350i",
    "name": "Blue Max 3350i 空気清浄機",
    "price": 31900,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1.9,
      "power": 3,
      "care": 2,
      "eco": 1.9,
      "compact": 2,
      "multi": 2
    },
    "point": "42畳まで対応。広いLDKを3万円台でカバー",
    "features": [
      "空気清浄 〜42畳（69m²）・8畳を約7分",
      "運転音23〜50dB・消費電力4〜30W",
      "ホコリセンサーで自動運転・Wi-Fi対応（ニオイセンサーは無し）",
      "幅31.8×奥行31.8×高さ48.4cm / 約3.5kg",
      "フィルター交換は最長約9か月に1回（別売 税込7,150円）"
    ],
    "img": "https://tshop.r10s.jp/blueair/cabinet/airpurifiers/new_thum/b-110158.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fblueair%2Fb-110158%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fblueair%2Fb-110158%2F",
    "amazon": "https://www.amazon.co.jp/dp/B08KPHFLYV?tag=tanosiikitaic-22",
    "officialUrl": "https://store.blueair.jp/category/BLUE_MAX/110158.html"
  },
  {
    "cat": "steamer",
    "maker": "パナソニック",
    "model": "NI-FS70C",
    "name": "衣類スチーマー",
    "price": 13800,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 3,
      "power": 1.8,
      "care": 2.7,
      "eco": 2,
      "compact": 3,
      "multi": 2
    },
    "rank": 1,
    "point": "約15秒で立ち上がる、約630gの軽い衣類スチーマー",
    "features": [
      "立ち上がり 約15秒",
      "スチーム量 平均約15g/分・360°どの向きでも出る",
      "本体約630g・タンク約130mL（連続約8分）",
      "温度3段階。アイロン面でプレスもできる2WAY",
      "コード付き（約2.5m）・消費電力950W"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/761/4550719157329.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Furiurishop%2F4550719157329%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Furiurishop%2F4550719157329%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E8%A1%A3%E9%A1%9E%E3%82%B9%E3%83%81%E3%83%BC%E3%83%9E%E3%83%BC%20NI-FS70C&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/iron/products/NI-FS70C.html"
  },
  {
    "cat": "steamer",
    "maker": "東芝",
    "model": "TAS-X80",
    "name": "コードレス衣類スチーマー La・Coo S",
    "price": 11980,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 2.7,
      "eco": 2,
      "compact": 2.9,
      "multi": 3
    },
    "rank": 2,
    "point": "コードを外しても使える。1台4役の衣類スチーマー",
    "features": [
      "コード付きでもコードレスでも使える",
      "スチーム量 平均約20g/分（コードレス時は約11g/分）",
      "立ち上がり 約26秒（コード付き時）",
      "本体約650g（コードレス時）・タンク約130mL",
      "温度3段階・アイロンとしても使える・消費電力1200W"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/999/4904530136269.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4904530136269%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4904530136269%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%9D%B1%E8%8A%9D%20%E8%A1%A3%E9%A1%9E%E3%82%B9%E3%83%81%E3%83%BC%E3%83%9E%E3%83%BC%20TAS-X80&tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/irons/tas-x80"
  },
  {
    "cat": "steamer",
    "maker": "日立",
    "model": "CSI-RX71",
    "name": "衣類スチーマー",
    "price": 12444,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1.9,
      "power": 1.9,
      "care": 2.7,
      "eco": 2,
      "compact": 2,
      "multi": 3
    },
    "rank": 3,
    "point": "ズボンの折り目もつけられる、はさむ部品つき",
    "features": [
      "はさんで折り目をつける「プレスアタッチメント」つき",
      "スチーム量 平均約16g/分（高温設定時）",
      "連続スチーム 高温で約8分／中温で約15分",
      "温度3段階（約110・140・170℃）・立ち上がり約30秒",
      "本体約690g・タンク約130mL・消費電力950W"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001029/4526044017508_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftokka-com%2F4526044017508%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ftokka-com%2F4526044017508%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%97%A5%E7%AB%8B%20%E8%A1%A3%E9%A1%9E%E3%82%B9%E3%83%81%E3%83%BC%E3%83%9E%E3%83%BC%20CSI-RX71&tag=tanosiikitaic-22",
    "officialUrl": "https://kadenfan.hitachi.co.jp/steamer/csi-rx71/"
  },
  {
    "cat": "steamer",
    "maker": "ティファール",
    "model": "DT7131J0",
    "name": "衣類スチーマー アクセススチーム イージー",
    "price": 7992,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 3,
      "power": 2.9,
      "care": 2,
      "eco": 3,
      "compact": 1,
      "multi": 1
    },
    "point": "約15秒で立ち上がり、毎分21gのスチームが7千円台",
    "features": [
      "立ち上がり 約15秒",
      "スチーム量 平均21g/分",
      "連続運転 約7分・タンク150mL",
      "本体約0.91kg・コード約3m",
      "ハンガーにかけて使う専用タイプ（プレスはできない）・消費電力1400W"
    ],
    "img": "https://tshop.r10s.jp/denkichiweb/cabinet/09822940/3121040088777_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fpatie%2Ft-fal-238%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fpatie%2Ft-fal-238%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0BWHL691P?tag=tanosiikitaic-22",
    "officialUrl": "https://www.t-fal.co.jp/irons-steamer/garment-steamer-1way/products/accesssteam-easy-1830008877/"
  },
  {
    "cat": "steamer",
    "maker": "ツインバード",
    "model": "SA-4098W",
    "name": "はさめる衣類スチーマー",
    "price": 9980,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 2,
      "care": 3,
      "eco": 2,
      "compact": 1.8,
      "multi": 3
    },
    "point": "スチーム・アイロン・はさんでプレスの3WAY",
    "features": [
      "生地をはさんで、アイロン台なしで折り目がつく",
      "スチーム量 約20g/分",
      "タンク約200mLで約10分続けて使える",
      "本体約865g・かけ面温度約140℃",
      "衣類ブラシつき・消費電力1000W"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001659/4975058409814_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4975058409814%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4975058409814%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0GGYVB58K?tag=tanosiikitaic-22",
    "officialUrl": "https://store.twinbird.jp/products/sa4098"
  },
  {
    "cat": "steamer",
    "maker": "ティファール",
    "model": "DT8732J0",
    "name": "衣類スチーマー ピュアフォース",
    "price": 13780,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.9,
      "power": 3,
      "care": 2.9,
      "eco": 1,
      "compact": 0.6,
      "multi": 2
    },
    "point": "この中でいちばん多い、毎分25gのスチーム",
    "features": [
      "スチーム量 平均25g/分（レベル4使用時）",
      "スチームは4段階＋ブーストモード",
      "連続運転 約12分（レベル1使用時）・タンク180mL",
      "本体約1.15kg・立ち上がり約35秒",
      "ハンガーにかけて使う専用タイプ・消費電力1400W"
    ],
    "img": "https://tshop.r10s.jp/dejikura/cabinet/ir039/3121040097823.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fdejikura%2F3121040097823%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fdejikura%2F3121040097823%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0H4XZNL1S?tag=tanosiikitaic-22",
    "officialUrl": "https://www.t-fal.co.jp/irons-steamer/garment-steamer-1way/products/pureforce-1830009782/"
  },
  {
    "cat": "steamer",
    "maker": "パナソニック",
    "model": "NI-GS420",
    "name": "衣類スチーマー",
    "price": 8140,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.9,
      "power": 1.9,
      "care": 2,
      "eco": 2,
      "compact": 0.9,
      "multi": 1
    },
    "point": "毎分約18gのスチームで、タンクも約160mL",
    "features": [
      "スチーム量 平均約18g/分",
      "タンク約160mLで連続約8分",
      "立ち上がり 約30秒",
      "本体約950g・コード約2.5m",
      "ハンガーにかけて使うタイプ・消費電力1400W"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001520/4550719025918_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719025918%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719025918%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E8%A1%A3%E9%A1%9E%E3%82%B9%E3%83%81%E3%83%BC%E3%83%9E%E3%83%BC%20NI-GS420&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/iron/products/NI-GS420.html"
  },
  {
    "cat": "steamer",
    "maker": "パナソニック",
    "model": "NI-FS40C",
    "name": "衣類スチーマー",
    "price": 6840,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1.9,
      "power": 1,
      "care": 0.6,
      "eco": 3,
      "compact": 2.9,
      "multi": 1
    },
    "point": "6千円台で、スチームとプレスの両方ができる",
    "features": [
      "ハンガーのままスチーム、アイロン面でプレスもできる2WAY",
      "スチーム量 平均約11g/分",
      "立ち上がり 約30秒",
      "本体約670g・タンク約50mL（連続約4分）",
      "温度は約160℃のみ・消費電力950W"
    ],
    "img": "https://tshop.r10s.jp/ksdenki/cabinet/images/n0000000017/4550719157350_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4550719157350%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4550719157350%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0GHMH1BC5?tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/iron/products/NI-FS40C.html"
  },
  {
    "cat": "steamer",
    "maker": "東芝",
    "model": "TAS-MV8",
    "name": "衣類スチーマー La・Coo S",
    "price": 6930,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1.9,
      "power": 1,
      "care": 1.6,
      "eco": 3,
      "compact": 3,
      "multi": 2
    },
    "point": "約640gで7千円以下。強めのショットも出せる",
    "features": [
      "スチーマーとアイロンの2WAY",
      "スチーム量 最大約11g/分・一気に出す「倍増ショット」つき",
      "立ち上がり 約30秒",
      "本体約640g・タンク約70mL（最長約6分20秒）",
      "温度は「中」のみ・自動で切れる機能はなし・消費電力950W"
    ],
    "img": "https://tshop.r10s.jp/premoa/cabinet/pics/1025/4904530136283.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fpremoa%2F4904530136283%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fpremoa%2F4904530136283%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%9D%B1%E8%8A%9D%20%E8%A1%A3%E9%A1%9E%E3%82%B9%E3%83%81%E3%83%BC%E3%83%9E%E3%83%BC%20TAS-MV8&tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/irons/tas-mv8"
  },
  {
    "cat": "steamer",
    "maker": "ティファール",
    "model": "DT1034J0",
    "name": "衣類スチーマー アクセススチーム コンパクト",
    "price": 5480,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 1.9,
      "care": 0.9,
      "eco": 3,
      "compact": 2.9,
      "multi": 2
    },
    "point": "折りたためて、旅行や出張にも持っていける",
    "features": [
      "本体を折りたためる・携帯ポーチつき",
      "スチーム量 平均16g/分",
      "本体約670g・タンク70mL（連続約4分）",
      "立ち上がり 約40秒",
      "ハンガーにかけて使う専用タイプ・消費電力1100W"
    ],
    "img": "https://tshop.r10s.jp/ddshop/cabinet/16/3121040092231.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fddshop%2F3121040092231%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fddshop%2F3121040092231%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0DH8DG265?tag=tanosiikitaic-22",
    "officialUrl": "https://www.t-fal.co.jp/irons-steamer/garment-steamer-1way/products/accesssteam-compact-1830009223/"
  },
  {
    "cat": "steamer",
    "maker": "東芝",
    "model": "TA-FDX670",
    "name": "コードレススチームアイロン La・Coo",
    "price": 9791,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 1.7,
      "power": 2.6,
      "care": 2.8,
      "eco": 2,
      "compact": 1.7,
      "multi": 3
    },
    "point": "スチームが多く、約50秒で使い始められる",
    "features": [
      "コードレス・途中で戻さず最長約3分スチームが続く",
      "スチーム量 平均約13g/分（59個の穴から出る）",
      "立ち上がり 最短約50秒（低）／約80秒（高）",
      "本体約0.95kg・外せるタンク約160mL",
      "温度3段階・吊るした服への「ショット」つき・1400W"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001239/4904530129087_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4904530129087%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4904530129087%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E6%9D%B1%E8%8A%9D%20%E3%82%B3%E3%83%BC%E3%83%89%E3%83%AC%E3%82%B9%E3%82%A2%E3%82%A4%E3%83%AD%E3%83%B3%20TA-FDX670&tag=tanosiikitaic-22",
    "officialUrl": "https://www.toshiba-lifestyle.com/jp/irons/ta-fdx670"
  },
  {
    "cat": "steamer",
    "maker": "パナソニック",
    "model": "NI-WL410",
    "name": "コードレススチームアイロン",
    "price": 7875,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 1.6,
      "power": 1.6,
      "care": 2.6,
      "eco": 2,
      "compact": 1.6,
      "multi": 2
    },
    "point": "前後どちらにもかけやすい形で7千円台",
    "features": [
      "前も後ろもとがった「Wヘッド」で、前後左右に動かしやすい",
      "スチーム量 平均約9.5g/分・最長約180秒",
      "立ち上がり 約60秒",
      "本体約1.0kg・外せるタンク120mL",
      "コードレス・消費電力1400W"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001680/4550719160770_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719160770%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719160770%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B3%E3%83%BC%E3%83%89%E3%83%AC%E3%82%B9%E3%82%A2%E3%82%A4%E3%83%AD%E3%83%B3%20NI-WL410&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/iron/products/NI-WL410.html"
  },
  {
    "cat": "steamer",
    "maker": "パナソニック",
    "model": "NI-WL710",
    "name": "コードレススチームアイロン",
    "price": 15985,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 0.6,
      "power": 2.6,
      "care": 2.8,
      "eco": 1,
      "compact": 0.7,
      "multi": 3
    },
    "point": "低い温度でもスチームが使える上位機",
    "features": [
      "スチーム量 平均約13g/分（最大約15g/分）・全温度でスチーム",
      "霧吹き（マイクロスプレー）つき",
      "「Wヘッド」で前後左右に動かしやすい",
      "本体約1.1kg・外せるタンク160mL・立ち上がり約100秒",
      "コードレス・切り忘れ防止・消費電力1400W"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001710/4550719160701_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719160701%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719160701%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B3%E3%83%BC%E3%83%89%E3%83%AC%E3%82%B9%E3%82%A2%E3%82%A4%E3%83%AD%E3%83%B3%20NI-WL710&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/iron/products/NI-WL710.html"
  },
  {
    "cat": "steamer",
    "maker": "パナソニック",
    "model": "NI-QL301",
    "name": "コードレススチームアイロン",
    "price": 7700,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 0.6,
      "care": 1,
      "eco": 2,
      "compact": 2.6,
      "multi": 2
    },
    "point": "約750gと軽く、片手で扱いやすいコードレス",
    "features": [
      "本体約750g",
      "立ち上がり 約50秒（高温）",
      "スチーム量 平均約5g/分・最長約1分30秒・タンク約80mL",
      "吊るした服への「ハンガーショット」つき",
      "コードレス・消費電力1400W"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001871/4550719183458_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719183458%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719183458%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B3%E3%83%BC%E3%83%89%E3%83%AC%E3%82%B9%E3%82%A2%E3%82%A4%E3%83%AD%E3%83%B3%20NI-QL301&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/iron/products/NI-QL301.html"
  },
  {
    "cat": "steamer",
    "maker": "アイリスオーヤマ",
    "model": "IRN-CL20C",
    "name": "コードレススチームアイロン",
    "price": 4583,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 1.8,
      "power": 0.8,
      "care": 1.9,
      "eco": 3,
      "compact": 2.8,
      "multi": 1
    },
    "point": "5千円以下・約0.7kgのコードレスアイロン",
    "features": [
      "本体約0.7kg",
      "タンク約140mL",
      "温度は約110〜190℃で調節できる",
      "かけ面はセラミックコーティング",
      "スチーム量の公表値はなし・消費電力1200W"
    ],
    "img": "https://tshop.r10s.jp/nafco/cabinet/item332/n20761103_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhc7%2F4967576830263%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fhc7%2F4967576830263%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20%E3%82%B3%E3%83%BC%E3%83%89%E3%83%AC%E3%82%B9%E3%82%A2%E3%82%A4%E3%83%AD%E3%83%B3%20IRN-CL20C&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/home-appliances/iron-steamer/cordless-iron/iron-cordless-cl30c"
  },
  {
    "cat": "vacuum",
    "maker": "アイリスオーヤマ",
    "model": "SBD-202P",
    "name": "充電式紙パックスティッククリーナー",
    "price": 19800,
    "size": [
      "s",
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 2,
      "care": 3,
      "eco": 2.7,
      "compact": 2.8,
      "multi": 2
    },
    "point": "約1.1kgと軽い紙パック式。紙パック50枚と充電スタンドつき",
    "features": [
      "約1.1kg（ヘッドとパイプ込み）",
      "紙パック式で、捨てるときにホコリが舞いにくい",
      "標準 約17分・ターボ 約8分（充電 約4時間）",
      "置くだけの充電スタンドと静電モップつき"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/1231/4967576789943.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4967576789943%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4967576789943%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20%E6%8E%83%E9%99%A4%E6%A9%9F%20SBD-202P&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/electrical-appliances/home-appliances/vacuum-cleaner/rechargeable-stick-cleaner/cleaner-stick-cordless-sbc202"
  },
  {
    "cat": "dehumidifier",
    "maker": "アイリスオーヤマ",
    "model": "AJ-C48A",
    "name": "衣類乾燥除湿機 4.8L（コンプレッサー式）",
    "price": 14800,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 0.8,
      "care": 2,
      "eco": 3,
      "compact": 3,
      "multi": 1
    },
    "point": "幅約24cm・約7.3kg。1人分の部屋干しに向く小型の除湿機",
    "features": [
      "除湿能力 3.7L/日（50Hz）・4.8L/日（60Hz）",
      "広さの目安 木造4.5〜6畳・鉄筋9〜12畳",
      "風が上下に動く自動ルーバーつき",
      "タンク約1.8L・市販のホースで続けて排水もできる",
      "コンプレッサー式なので、梅雨から夏が得意"
    ],
    "img": "https://tshop.r10s.jp/beisia/cabinet/irisohyama/1/4967576834407_00.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fbeisia%2F4967576834407%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fbeisia%2F4967576834407%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%82%A2%E3%82%A4%E3%83%AA%E3%82%B9%E3%82%AA%E3%83%BC%E3%83%A4%E3%83%9E%20%E9%99%A4%E6%B9%BF%E6%A9%9F%20AJ-C48A&tag=tanosiikitaic-22",
    "officialUrl": "https://www.irisohyama.co.jp/products/support/4967576834407"
  },
  {
    "cat": "purifier",
    "maker": "Levoit",
    "model": "Core Mini",
    "name": "コンパクト空気清浄機",
    "price": 7980,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 2,
      "power": 0.8,
      "care": 2,
      "eco": 3,
      "compact": 3,
      "multi": 1
    },
    "point": "約1kg・高さ約26cm。個室や寝室に置きやすい小型機",
    "features": [
      "適用床面積の目安は12畳（19m²）まで",
      "運転音 27〜44dB・消費電力 約1.2〜6.5W",
      "ホコリと花粉を集めるフィルターに、脱臭用の活性炭つき",
      "ボタン1つで3段階（ホコリのセンサーと自動運転は無し）",
      "フィルター交換は6〜8か月ごと"
    ],
    "img": "https://tshop.r10s.jp/ecjoy/cabinet/image1216/20533183.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fryohinseikatsukan%2Ftsuhan-123-kqjhq01-01%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fryohinseikatsukan%2Ftsuhan-123-kqjhq01-01%2F",
    "amazon": "https://www.amazon.co.jp/s?k=Levoit%20%E7%A9%BA%E6%B0%97%E6%B8%85%E6%B5%84%E6%A9%9F%20Core%20Mini&tag=tanosiikitaic-22",
    "officialUrl": "https://cdn.shopify.com/s/files/1/0628/6435/9667/files/Levoit_Core_Mini.pdf"
  },
  {
    "cat": "microwave",
    "maker": "山善",
    "model": "YRM-HF171",
    "name": "単機能レンジ 17L ヘルツフリー",
    "price": 9980,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1,
      "power": 0.8,
      "care": 1,
      "eco": 3,
      "compact": 3,
      "multi": 1
    },
    "point": "ごはんと飲み物の自動あたためつき。全国どこでも使える17L",
    "features": [
      "約17Lのターンテーブル式（丸皿 約25.5cm）",
      "ヘルツフリーで東日本・西日本どちらでも使える",
      "出力 50Hz:500W／60Hz:650W",
      "ごはん・飲み物の自動あたためと、重さで選ぶ解凍",
      "幅44×奥行32.5×高さ25.5cm・約10.7kg"
    ],
    "img": "https://tshop.r10s.jp/yamazenkaden/cabinet/pc_sub/085/96979-15.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamazenkaden%2Fxt113%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fyamazenkaden%2Fxt113%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E5%B1%B1%E5%96%84%20%E9%9B%BB%E5%AD%90%E3%83%AC%E3%83%B3%E3%82%B8%20YRM-HF171&tag=tanosiikitaic-22",
    "officialUrl": "https://yamazenbizcom.jp/client_info/YAMAZEN/itemimage/manual/XT113.pdf"
  },
  {
    "cat": "shaver",
    "maker": "パナソニック",
    "model": "ES-L512W",
    "name": "電気シェーバー ラムダッシュPRO 5枚刃 START",
    "price": 27974,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 1.7,
      "power": 2.8,
      "care": 2,
      "eco": 2,
      "compact": 1,
      "multi": 2
    },
    "rank": 1,
    "point": "5枚刃と全方位に動くヘッドで2万円台。2026年9月発売の新モデル",
    "features": [
      "5枚刃（往復式）・約14,000ストローク/分",
      "ヒゲの濃さに合わせてパワーを変えるラムダッシュAI＋",
      "満充電で約14日（1日3分）・約1時間充電",
      "お風呂で剃れる・丸ごと水洗いできる",
      "本体約200g・キワゾリ刃・ポーチつき"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001972/4550719482278_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719482278%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719482278%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20ES-L512W&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/shaver/products/ES-L512W.html"
  },
  {
    "cat": "shaver",
    "maker": "ブラウン",
    "model": "8663cc",
    "name": "電気シェーバー シリーズ8（洗浄器つき）",
    "price": 24533,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 1.8,
      "care": 3,
      "eco": 2,
      "compact": 0.9,
      "multi": 2
    },
    "rank": 2,
    "point": "アルコールで自動洗浄する機械がついて2万円台",
    "features": [
      "置くだけで洗浄・乾燥・充電する5in1アルコール洗浄器つき",
      "4+1カットシステム（往復式）・ヘッドが前後40°動く",
      "満充電で最大60分・60分で充電・5分で1回分",
      "お風呂で剃れる",
      "本体約207g・ケースと洗浄液つき"
    ],
    "img": "https://tshop.r10s.jp/try3/cabinet/11147956/13468151/4987176269911.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Ftry3%2F4987176269911%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Ftry3%2F4987176269911%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%208663cc&tag=tanosiikitaic-22",
    "officialUrl": "https://www.braun.jp/ja-jp/male-grooming/shavers-for-men/series-8/series-8-8663cc"
  },
  {
    "cat": "shaver",
    "maker": "IZUMI",
    "model": "IZF-E863R",
    "name": "電気シェーバー everedge 6枚刃",
    "price": 19800,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 3,
      "power": 3,
      "care": 3,
      "eco": 3,
      "compact": 0.6,
      "multi": 3
    },
    "rank": 3,
    "point": "6枚刃で1万円台。刃と本体が5年保証で、替刃の出費が少ない",
    "features": [
      "6枚刃（往復式）・日本製",
      "メーカーの試験で切れ味が5年持続。刃と本体を5年保証",
      "満充電で約1か月（1日3分）・約2時間充電",
      "お風呂で剃れる・丸ごと水洗いできる",
      "本体約250g・ハードケースと充電用アダプターつき"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/606/4906274014926.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4906274014926%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4906274014926%2F",
    "amazon": "https://www.amazon.co.jp/s?k=IZUMI%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20IZF-E863R&tag=tanosiikitaic-22",
    "officialUrl": "https://www.izumi.maxell.co.jp/kaden/products/izf_e863/"
  },
  {
    "cat": "shaver",
    "maker": "パナソニック",
    "model": "ES-L342W",
    "name": "電気シェーバー ラムダッシュ 3枚刃",
    "price": 12760,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 1.7,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 2,
      "multi": 2
    },
    "point": "約155gと軽い3枚刃。充電スタンドつきで1万円台前半",
    "features": [
      "3枚刃（往復式）・約13,000ストローク/分",
      "ヒゲの濃さに合わせてパワーを変えるラムダッシュAI",
      "満充電で約14日（1日3分）・約1時間充電",
      "お風呂で剃れる・丸ごと水洗いできる",
      "本体約155g・キワゾリ刃・充電スタンドつき"
    ],
    "img": "https://tshop.r10s.jp/kaden-sakura/cabinet/gazou90/es-l342w-k.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4550719178287%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4550719178287%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20ES-L342W&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/shaver/products/ES-L342W.html"
  },
  {
    "cat": "shaver",
    "maker": "ブラウン",
    "model": "53-N52000s",
    "name": "電気シェーバー シリーズ5+",
    "price": 12345,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 1.6,
      "multi": 2
    },
    "point": "前後に動くヘッドの3枚刃が1万円台前半",
    "features": [
      "3連の密着ブレード（往復式）・前後に動くヘッド",
      "パワーを2段階で切り替えられる",
      "満充電で最大約50分・5分の充電で1回分",
      "お風呂で剃れる・丸ごと水洗いできる",
      "本体約182g・もみあげ用のトリマーつき"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001706/4987176328748_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4987176328748%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4987176328748%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%2053-N52000s&tag=tanosiikitaic-22",
    "officialUrl": "https://www.braun.jp/ja-jp/male-grooming/shavers-for-men/series-5plus-levant/series-5-53-n52000s"
  },
  {
    "cat": "shaver",
    "maker": "パナソニック",
    "model": "ES-L650U",
    "name": "電気シェーバー ラムダッシュPRO 6枚刃",
    "price": 41300,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 1.7,
      "power": 3,
      "care": 2,
      "eco": 1,
      "compact": 0.9,
      "multi": 3
    },
    "point": "「とても濃いヒゲ」向けにメーカーが案内する6枚刃",
    "features": [
      "6枚刃（往復式）・約14,000ストローク/分",
      "メーカーの区分は「とても濃いヒゲ」向け",
      "5段階の充電残量表示・スイッチロック",
      "お風呂で剃れる・USB Type-Cで充電（アダプターは別売）",
      "本体約215g・満充電で約14日（1日3分）"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/pics/777/4549980852385.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4549980852385%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fa-price%2F4549980852385%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20ES-L650U&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/shaver/products/ES-L650U.html"
  },
  {
    "cat": "shaver",
    "maker": "ブラウン",
    "model": "9657cc",
    "name": "電気シェーバー シリーズ9 Pro+（洗浄器つき）",
    "price": 43800,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 2.6,
      "care": 3,
      "eco": 1,
      "compact": 0.9,
      "multi": 3
    },
    "point": "ブラウンの最上位。アルコール洗浄器で手入れを任せられる",
    "features": [
      "5+1カットシステム（往復式）・長いヒゲ用のトリマー内蔵",
      "置くだけで洗浄・乾燥・充電する5in1アルコール洗浄器つき",
      "満充電で最大60分・60分で充電・5分で1回分",
      "お風呂で剃れる",
      "本体約207g・ケースと洗浄液つき"
    ],
    "img": "https://tshop.r10s.jp/jism/cabinet/0018/4987176269775.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F4987176269775%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F4987176269775%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%209657cc&tag=tanosiikitaic-22",
    "officialUrl": "https://www.braun.jp/ja-jp/male-grooming/shavers-for-men/series-9/series-9-pro-plus-9657cc"
  },
  {
    "cat": "shaver",
    "maker": "フィリップス",
    "model": "X5012/05",
    "name": "電気シェーバー 5000Xシリーズ",
    "price": 13586,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 2,
      "power": 1.8,
      "care": 2,
      "eco": 3,
      "compact": 1.9,
      "multi": 1
    },
    "point": "円を描くように剃る回転式。替刃は約2年に1回",
    "features": [
      "27枚刃の回転式・360°動くヘッド",
      "満充電で約50分・約1時間で充電",
      "お風呂で剃れる・丸洗いできる",
      "替刃の交換は約2年に1回・オイル差し不要",
      "本体約161g・USBで充電（アダプターは別売）"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000000792/8720689012317_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F8720689012317%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F8720689012317%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%95%E3%82%A3%E3%83%AA%E3%83%83%E3%83%97%E3%82%B9%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20X5012/05&tag=tanosiikitaic-22",
    "officialUrl": "https://www.philips.co.jp/c-p/X5012_05/shaver-5000x-series-wet-dry-electric-shaver"
  },
  {
    "cat": "shaver",
    "maker": "フィリップス",
    "model": "XP9204/30",
    "name": "電気シェーバー i9000 プレステージ（洗浄器つき）",
    "price": 43060,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 2.6,
      "power": 2.8,
      "care": 3,
      "eco": 1,
      "compact": 0.8,
      "multi": 3
    },
    "point": "回転式の上位機。洗浄ポッドと充電スタンドがそろう",
    "features": [
      "72枚刃の回転式・360°動くヘッド",
      "置いて洗う「クイッククリーンポッド」つき",
      "満充電で約60分・約1時間で充電",
      "押しつけすぎを光で知らせる・お風呂で剃れる",
      "本体約226g・充電スタンドとケースつき（アダプターは別売）"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001454/8720689030823_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-cutestyle%2Fp000000911842%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fe-cutestyle%2Fp000000911842%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0HTJC985C?tag=tanosiikitaic-22",
    "officialUrl": "https://www.philips.co.jp/c-p/XP9204_30/i9000-prestige-wet-dry-electric-shaver-with-skiniq"
  },
  {
    "cat": "shaver",
    "maker": "フィリップス",
    "model": "X3052/00",
    "name": "電気シェーバー 3000Xシリーズ",
    "price": 6570,
    "size": [
      "m"
    ],
    "focus": {
      "quiet": 2,
      "power": 0.8,
      "care": 2,
      "eco": 3,
      "compact": 1.6,
      "multi": 1
    },
    "point": "6千円台の回転式。替刃は約2年に1回",
    "features": [
      "27枚刃の回転式",
      "満充電で約50分・約1時間で充電・5分で約1回分",
      "お風呂で剃れる・丸洗いできる",
      "長いヒゲ用のトリマー内蔵",
      "本体約186g・USBで充電（アダプターは別売）"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000000954/8720689024570_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F8720689024570%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F8720689024570%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%95%E3%82%A3%E3%83%AA%E3%83%83%E3%83%97%E3%82%B9%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20X3052/00&tag=tanosiikitaic-22",
    "officialUrl": "https://www.philips.co.jp/c-p/X3052_00/shaver-3000x-series-wet-dry-electric-shaver"
  },
  {
    "cat": "shaver",
    "maker": "パナソニック",
    "model": "ES-RT1AU",
    "name": "電気シェーバー エントリー 3枚刃",
    "price": 4642,
    "size": [
      "m",
      "l"
    ],
    "focus": {
      "quiet": 0.8,
      "power": 1,
      "care": 2,
      "eco": 3,
      "compact": 1.9,
      "multi": 1
    },
    "point": "4千円台でお風呂でも使える3枚刃",
    "features": [
      "3枚刃（往復式）",
      "お風呂で剃れる・丸ごと水洗いできる",
      "満充電で約7日（1日3分）・充電は8時間",
      "USBで充電（アダプターは別売）",
      "本体約160g"
    ],
    "img": "https://tshop.r10s.jp/ksdenki/cabinet/images/n0000000014/4549980676325_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4549980676325%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4549980676325%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20ES-RT1AU&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/shaver/products/ES-RT1AU.html"
  },
  {
    "cat": "shaver",
    "maker": "パナソニック",
    "model": "ES-P330U",
    "name": "電気シェーバー ラムダッシュ パームイン LITE",
    "price": 19981,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1.7,
      "power": 1.8,
      "care": 2,
      "eco": 2,
      "compact": 2.7,
      "multi": 2
    },
    "point": "手のひらに収まる約130g。1万円台のパームイン",
    "features": [
      "高さ約6cm・約130gで、手のひらに収まる",
      "3枚刃（往復式）・約13,000ストローク/分",
      "満充電で約14日（1日3分）・約2時間充電",
      "お風呂で剃れる・丸ごと水洗いできる",
      "ケースつき・USB Type-Cで充電（アダプターは別売）"
    ],
    "img": "https://tshop.r10s.jp/a-price/cabinet/orj/53/0-4549980885529.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4549980885529%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fkaden-sakura%2F4549980885529%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20ES-P330U&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/shaver/products/ES-P330U.html"
  },
  {
    "cat": "shaver",
    "maker": "パナソニック",
    "model": "ES-P530U",
    "name": "電気シェーバー ラムダッシュ パームイン 5枚刃",
    "price": 33968,
    "size": [
      "s",
      "l"
    ],
    "focus": {
      "quiet": 1.7,
      "power": 2.8,
      "care": 2,
      "eco": 1,
      "compact": 2.7,
      "multi": 2
    },
    "point": "約135gに5枚刃を載せたパームイン。2026年9月発売",
    "features": [
      "高さ約5.7cm・約135gで、手のひらに収まる",
      "5枚刃（往復式）・約14,000ストローク/分",
      "満充電で約14日（1日3分）・約2時間充電",
      "お風呂で剃れる・丸ごと水洗いできる",
      "ケースつき・USB Type-Cで充電（アダプターは別売）"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001848/4550719178447_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719178447%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4550719178447%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20ES-P530U&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/shaver/products/ES-P530U.html"
  },
  {
    "cat": "shaver",
    "maker": "ブラウン",
    "model": "M-1012",
    "name": "モバイルシェーバー Braun mini",
    "price": 6129,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 1.6,
      "power": 0.9,
      "care": 2,
      "eco": 2,
      "compact": 2.6,
      "multi": 1
    },
    "point": "2台目向けの小型機。5分の充電で1回使える",
    "features": [
      "2枚刃（往復式）・約11cm×6cm×2.7cm",
      "満充電で約40分・5分の充電で1回分",
      "お風呂で剃れる・丸ごと水洗いできる",
      "本体約150g・刃を守るキャップつき"
    ],
    "img": "https://tshop.r10s.jp/r-kojima/cabinet/n0000001674/4987176357151_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4987176357151%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fr-kojima%2F4987176357151%2F",
    "amazon": "https://www.amazon.co.jp/dp/B0CJ4T53XP?tag=tanosiikitaic-22",
    "officialUrl": "https://www.braun.jp/ja-jp/male-grooming/shavers-for-men-old/mini-shaver/mini-shaver-m-1012"
  },
  {
    "cat": "shaver",
    "maker": "パナソニック",
    "model": "ES-RS10",
    "name": "カードサイズ 乾電池式シェーバー",
    "price": 1680,
    "size": [
      "s"
    ],
    "focus": {
      "quiet": 3,
      "power": 0.6,
      "care": 1,
      "eco": 3,
      "compact": 3,
      "multi": 1
    },
    "point": "乾電池で動く約75g。旅行や防災の備えに",
    "features": [
      "乾電池式で約30日（1日3分・アルカリ乾電池）",
      "厚さ約2.3cm・約75g（電池を除く）",
      "1枚刃・ポーチつき",
      "水洗いはできない・お風呂では使えない"
    ],
    "img": "https://tshop.r10s.jp/ksdenki/cabinet/images/n0000000004/4547441959857_1.jpg",
    "rakuten": "https://hb.afl.rakuten.co.jp/hgc/5600500c.eee1bd55.5600500d.dffe8316/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4547441959857%2F&m=https%3A%2F%2Fitem.rakuten.co.jp%2Fksdenki%2F4547441959857%2F",
    "amazon": "https://www.amazon.co.jp/s?k=%E3%83%91%E3%83%8A%E3%82%BD%E3%83%8B%E3%83%83%E3%82%AF%20%E3%82%B7%E3%82%A7%E3%83%BC%E3%83%90%E3%83%BC%20ES-RS10&tag=tanosiikitaic-22",
    "officialUrl": "https://panasonic.jp/shaver/products/ES-RS10.html"
  }
];
