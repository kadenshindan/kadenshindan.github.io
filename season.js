// 季節に合わせて、カテゴリの並び順を自動で変える（2026-12-29）。
// 使っている所: トップの診断の1問目・カテゴリ別おすすめ・人気の比較記事、記事一覧（kiji.html）。
// 直すのは下の表だけ。top=上に出す順、end=いちばん下へ回す順。どちらにも無いカテゴリは、いつもの順で真ん中に並ぶ。
var SEASON = (function () {
  var WINTER = { top: ["heater", "humidifier", "futon", "purifier"], end: ["circulator", "dehumidifier", "fan"], pick: "winter" };          // 寒さ・乾燥
  var POLLEN = { top: ["purifier", "humidifier", "heater", "futon"], end: ["circulator", "dehumidifier", "fan"], pick: "winter" };          // まだ寒い・花粉の始まり
  var SPRING = { top: ["purifier", "vacuum", "microwave", "ricecooker"], end: ["fan", "humidifier", "heater"], pick: "summer" };            // 花粉・新生活
  var RAINY = { top: ["dehumidifier", "circulator", "fan", "purifier"], end: ["futon", "humidifier", "heater"], pick: "summer" };           // 梅雨・部屋干し
  var SUMMER = { top: ["fan", "circulator", "dehumidifier", "vacuum"], end: ["futon", "humidifier", "heater"], pick: "summer" };            // 暑さ
  var AUTUMN = { top: ["circulator", "purifier", "humidifier", "heater"], end: ["dehumidifier", "fan"], pick: "winter" };                   // 冬物の検索が増え始める
  var MONTHS = [WINTER, POLLEN, SPRING, SPRING, RAINY, RAINY, SUMMER, SUMMER, AUTUMN, WINTER, WINTER, WINTER]; // 1月〜12月
  return MONTHS[new Date(Date.now() + 9 * 3600 * 1000).getUTCMonth()]; // 日本時間の月
})();
// list を季節の順に並べ替えて返す。catOf(要素) はカテゴリの名前（分からなければ空）を返す。
function seasonSort(list, catOf) {
  var n = SEASON.top.length;
  return list.map(function (x, i) {
    var c = catOf(x), t = SEASON.top.indexOf(c), e = SEASON.end.indexOf(c);
    return { x: x, i: i, k: t >= 0 ? t : e >= 0 ? n + 1 + e : n };
  }).sort(function (a, b) { return a.k - b.k || a.i - b.i; }).map(function (o) { return o.x; });
}
// 画面にあるリンクの並びを入れ替える。リンク先（osusume- など）か、見出しの名前でカテゴリを見分ける。
function seasonArrange(box) {
  var NAME = { "サーキュレーター": "circulator", "扇風機": "fan", "除湿機": "dehumidifier", "空気清浄機": "purifier", "加湿器": "humidifier", "暖房器具": "heater", "ヒーター": "heater",
    "布団乾燥機": "futon", "コードレス掃除機": "vacuum", "電子レンジ": "microwave", "炊飯器": "ricecooker" };
  seasonSort(Array.prototype.slice.call(box.children), function (e) {
    var t = e.querySelector(".grp-t"), a = e.matches("a") ? e : null;
    if (t) return NAME[t.textContent.trim()] || "";
    var m = a && (a.getAttribute("href") || "").match(/\/osusume-([a-z]+)\.html/);
    return m ? m[1] : "";
  }).forEach(function (e) { box.appendChild(e); });
}
