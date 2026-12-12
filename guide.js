const museum = "https://www.tcam.museum/zh/exhibition/thescorpionandthefrog";
const themes = ["色彩與形式", "神聖與世俗", "肖像與凝視", "身體與物件"];
const prompts = [
  "先看邊界，再看色面或筆觸在畫面上如何分配重量。哪一處最先抓住你的視線？",
  "留意手勢、服裝或道具。哪些細節讓你聯想到宗教故事、儀式或身分？",
  "從人物的視線和姿勢開始看。當你退後一步，第一眼注意到的細節會改變嗎？",
  "比較輪廓和它周圍的空間。如果換個觀看角度，最先消失的細節會是哪一個？"
];
const comparisons = [
  [40,41,"教宗與樞機主教","培根與丁托列托的兩幅作品由館方並置。兩人都坐在高背座椅上。比較坐姿、手部和臉部，留意座椅何時成了權力的支撐，何時像把人框住。"],
  [5,10,"色塊的邊界","把羅斯科的色面與蒙德里安的矩形並讀。一邊是顏色沿著邊界互相滲入，另一邊是黑線讓每塊顏色各有位置。沿著畫面邊緣走一圈，重心會落在哪個色塊？"],
  [42,43,"兩個人的距離","霍克尼以池邊和室內兩種空間安排人物。泳池以水面與池沿分隔；室內則以家具拉開間距。找出兩幅作品中，哪條線帶你從一人看向另一人。"],
  [7,25,"兩種宗教敘事","十字架把人物往上引，晚餐長桌讓視線橫向移動。先指出兩幅畫各自的中心，再比較旁觀者如何用手勢回應事件。"],
  [23,26,"自畫像的色彩差異","比較白與綠的自畫像，留意髮尖、眼睛和背景交界。當臉孔從白色變成綠色，表情的感受是否改變？"],
  [27,47,"雕塑與觀眾","蜘蛛的長腳在地板投下一片影子，氣球狗的鏡面讓展場出現在雕塑身上。想像繞行兩件作品，你的身影會先出現在哪個位置？"]
];
const eras = [
  ["文藝復興與巴洛克","從衣服、光線與手勢讀宗教故事和社會身分。",[7,31,41]],
  ["二十世紀前半","席勒的輪廓、畢卡索的多重視角，以及蒙德里安的幾何，各自改變了畫面的觀看順序。",[8,10,35]],
  ["戰後與當代","色域、絲網印刷與雕塑提供三種觀看入口，分別從色彩、複製與尺度切入。",[5,23,47]]
];
const $ = selector => document.querySelector(selector);
const work = id => works[id - 1];
const image = id => "images/" + id + ".jpg";
const label = id => String(id).padStart(2, "0");
const link = id => '<a href="#photo-' + id + '">' + work(id).title + '</a>';
const picture = id => '<img loading="lazy" decoding="async" src="' + image(id) + '" alt="' + work(id).title + '">';
function loadIds(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
  catch { return new Set(); }
}
const saved = loadIds("scorpion-saved");
const reviewed = loadIds("scorpion-reviewed");
function toggle(set, key, id) {
  if (set.has(id)) set.delete(id);
  else set.add(id);
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch {}
}
$("#theme").innerHTML = '<option value="">所有主題</option>' + themes.map(theme => '<option>' + theme + '</option>').join("");
const featuredArtists = [...new Set(works.map(item => item.artist).filter(Boolean))];
$("#artists").innerHTML = '<details><summary>藝術家索引</summary>' + featuredArtists.map(artist => '<button type="button" data-artist="' + artist + '">' + artist + '</button>').join("") + '</details>';
$("#artists").addEventListener("click", event => {
  const artist = event.target.dataset.artist;
  if (!artist) return;
  $("#query").value = artist;
  $("#theme").value = "";
  $("#savedOnly").checked = false;
  render();
});
function render() {
  const words = $("#query").value.toLowerCase().trim().split(/\s+/);
  const theme = $("#theme").value;
  const only = $("#savedOnly").checked;
  const list = works.filter(item => {
    const searchable = [item.title,item.artist,item.en,item.year,item.theme,item.id,label(item.id)].join(" ").toLowerCase();
    return (!theme || item.theme === theme) && (!only || saved.has(item.id)) && words.every(word => searchable.includes(word));
  });
  if ($("#sort").value === "artist") list.sort((a,b) => (a.artist || "龘").localeCompare(b.artist || "龘", "zh-Hant"));
  if ($("#sort").value === "year") list.sort((a,b) => (Number(a.year) || Infinity) - (Number(b.year) || Infinity));
  $("#results").textContent = list.length ? list.length + " 張照片 · 共 " + works.length + " 張" : "沒有符合條件的照片。";
  $("#progress").textContent = "已複習 " + reviewed.size + "／" + works.length + " 張";
  $("#grid").innerHTML = list.map(item => '<a class="card" href="#photo-' + item.id + '">' + picture(item.id) + '<span>照片 ' + label(item.id) + ' · ' + (item.artist || item.theme) + (saved.has(item.id) ? ' · 已收藏' : '') + '</span><strong>' + item.title + '</strong></a>').join("");
}
$("#filters").addEventListener("submit", event => event.preventDefault());
$("#filters").addEventListener("input", render);
$("#comparisons").innerHTML = comparisons.map(([a,b,title,note]) => '<article class="comparison"><div class="pair"><a href="#photo-' + a + '">' + picture(a) + '</a><a href="#photo-' + b + '">' + picture(b) + '</a></div><h3>' + title + '</h3><p>' + note + '</p></article>').join("");
$("#timeline").innerHTML = eras.map(([title,note,ids]) => '<article><h3>' + title + '</h3><p>' + note + '</p><ul>' + ids.map(id => '<li>' + link(id) + '</li>').join("") + '</ul></article>').join("");
$("#color").addEventListener("input", event => {
  $("#level").value = event.target.value + "%";
  $("#experiment").style.filter = "saturate(" + event.target.value + "%)";
});
const viewer = $("#viewer");
let current;
let returnHash = "#gallery";
let opener;
function updateActions() {
  for (const [button,set,on,off] of [["#save",saved,"已收藏","收藏"],["#review",reviewed,"已複習","標記已複習"]]) {
    $(button).textContent = set.has(current) ? on : off;
    $(button).setAttribute("aria-pressed", set.has(current));
  }
}
function route() {
  const id = Number(location.hash.match(/^#photo-(\d+)$/)?.[1]);
  if (!work(id)) {
    if (viewer.open) {
      viewer.close();
      if (opener?.isConnected) opener.focus({preventScroll:true});
    }
    return;
  }
  const item = work(id);
  current = id;
  $("#full").src = image(id);
  $("#full").alt = item.title;
  $("#viewTitle").textContent = item.title;
  $("#viewMeta").textContent = "照片 " + label(id) + " · " + item.theme;
  $("#viewArtist").textContent = [item.artist,item.en,item.year].filter(Boolean).join(" · ") || "藝術家待查";
  $("#viewNote").textContent = item.note || "從照片的色彩、線條與空間關係開始細看。";
  $("#viewPrompt").textContent = prompts[themes.indexOf(item.theme)];
  const related = [item.related].flat();
  $("#related").innerHTML = related.length ? '其他視角　' + related.map(link).join(" · ") : '<a href="' + museum + '">館方展覽資料</a>';
  $("#prev").disabled = id === 1;
  $("#next").disabled = id === works.length;
  updateActions();
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}
document.addEventListener("click", event => {
  if (!viewer.open && event.target.closest('a[href^="#photo-"]')) {
    returnHash = location.hash.startsWith("#photo-") ? "#gallery" : location.hash || "#gallery";
    opener = event.target.closest("a");
  }
});
function move(delta) {
  if (work(current + delta)) location.replace("#photo-" + (current + delta));
}
$("#prev").onclick = () => move(-1);
$("#next").onclick = () => move(1);
viewer.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
});
function dismiss() { location.replace(returnHash); }
$("#close").onclick = dismiss;
viewer.addEventListener("cancel", event => { event.preventDefault(); dismiss(); });
$("#save").onclick = () => { toggle(saved,"scorpion-saved",current); updateActions(); render(); };
$("#review").onclick = () => { toggle(reviewed,"scorpion-reviewed",current); updateActions(); render(); };
addEventListener("hashchange", route);
render();
route();
