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
// Birth years and artist names checked against TCAM's official artist list.
// Years are sorting keys; no invented dates for unidentified photographs.
const artistInfo = {
"Jacopo Tintoretto":[1518,"威尼斯文藝復興","以強烈明暗、斜向構圖及人物姿態組織畫面。宮廷與宗教肖像中的衣袍、座椅和手勢，使權力透過肉身呈現。"],
"Artemisia Gentileschi":[1593,"義大利巴洛克","承接卡拉瓦喬式明暗對照，以具重量的身體、姿勢及光線表現聖經人物的心理處境。"],
"Adriaen Coorte":[1665,"荷蘭靜物畫","常以深色背景、石質台面及少量物件構成靜物，讓光線、表皮和物體的孤立感成為焦點。"],
"Gustav Klimt":[1862,"維也納分離派","在人物描繪與裝飾性平面之間建立張力；輪廓、服飾和圖案既能烘托也能遮蔽人物。"],
"Piet Mondrian":[1872,"風格派／新造形主義","由風景與樹木的形式簡化走向正交線條、原色與非色彩；不等大的矩形和不對稱比例構成動態平衡。"],
"Francis Picabia":[1879,"達達與多變的具象實驗","從印象派式風景走向抽象、機械圖像與達達，後來重新探索具象與既有影像。不能把他的整個生涯簡化成單一流派。"],
"Pablo Picasso":[1881,"立體主義及現代具象","從藍色與玫瑰時期，經由與布拉克共同發展立體主義，到後來的多種具象實驗。面部的分解與重組讓單一視點不再是肖像的必要條件。"],
"Egon Schiele":[1890,"奧地利表現主義","將人體輪廓、尖銳線條與留白變成表現工具；人物姿態及不穩定的構圖比理想化的解剖更重要。"],
"Sanyu":[1895,"巴黎畫派與東方線描","將書寫性的線條、簡化人體與西方油畫媒材結合。留白和輪廓使人物不必依賴連續的明暗塑造。"],
"Mark Rothko":[1903,"抽象表現主義／色域繪畫","早期人物與神話意象逐漸讓位於大型色面；柔化的邊界、透明層次和比例使色彩成為觀看經驗本身。"],
"Barnett Newman":[1905,"抽象表現主義","以寬廣色面與垂直色帶建立畫面。色帶既是分隔也是連結，不只是背景上的一道線。"],
"Francis Bacon":[1909,"戰後英國具象","借用藝術史、攝影及記憶中的人物，將五官、姿勢和空間扭曲；三聯畫則讓形象在不同框格中反覆變動。"],
"Louise Bourgeois":[1911,"戰後雕塑與裝置","藉身體、家庭記憶、織物與空間處理依附、恐懼及保護等矛盾。蜘蛛意象同時容納庇護與威脅。"],
"Cy Twombly":[1928,"戰後抽象與書寫性繪畫","以塗寫、環線、擦痕及文字建立畫面時間感，介於書寫、繪畫與身體手勢之間。"],
"Andy Warhol":[1928,"普普藝術","利用網版印刷、重複和色彩替換，把明星、商品與自己的形象轉為可再製的圖像；複製並不消除每張影像的差異。"],
"Gerhard Richter":[1932,"戰後德國繪畫","在照片繪畫、模糊處理與抽象之間工作，質疑照片和繪畫能否作為可靠的現實證據。"],
"David Hockney":[1937,"英國普普與現代具象","用鮮明色彩、攝影資料及空間構成處理日常生活與人物關係。雙人肖像常藉視線和空隙，而非戲劇性表情，呈現心理距離。"],
"Georg Baselitz":[1938,"戰後德國新表現主義","自1969年起以倒置形象削弱題材的直接辨識，將觀看轉向顏料、筆觸與畫布的構成。"],
"Anselm Kiefer":[1945,"戰後德國藝術","以厚重材質、文字與歷史意象探討記憶；表面物質不是單純裝飾，而是作品意義的一部分。"],
"Hiroshi Sugimoto":[1948,"觀念攝影","以精密攝影技術處理時間、再現和真實性；拍攝既有造景或圖像時，照片與其原型之間的距離成為主題。"],
"Marlene Dumas":[1953,"當代具象繪畫","以照片與媒體影像為素材，利用流動的顏料、淡薄或不確定的輪廓處理身份、觀看權力與脆弱性。"],
"Thomas Struth":[1954,"杜塞道夫攝影學派","以大型照片探索建築、博物館及觀眾；當觀看行為本身成為畫面題材，藝術作品與觀者的關係也被重新組織。"],
"Jeff Koons":[1955,"當代雕塑與商品文化","將熟悉的大眾物件放大並以精密工業製程再造；鏡面材料把觀眾與展間納入作品的表面。"],
"Thomas Ruff":[1958,"杜塞道夫攝影學派","從正面肖像延伸至媒體影像與數位圖像操作，研究影像如何被製造、流通及辨認。"]
};
const verifiedYears = {41:"約1562–1563",43:"1968"};
for (const item of works) if (verifiedYears[item.id]) item.year = verifiedYears[item.id];
const parentId = item => typeof item.related === "number" && works[item.related-1] ? item.related : item.id;
const root = item => works[parentId(item)-1];
const birth = item => artistInfo[item.en]?.[0] ?? Infinity;
const workYear = item => Number(String(root(item).year).match(/\d{4}/)?.[0]) || Infinity;
const yearCompare = (a,b) => (workYear(a)-workYear(b) || a.id-b.id);
let orderedPhotos = [];
function cardHTML(item, group) {
  const main = root(item);
  const others = group.filter(x=>x.id!==item.id);
  return '<article class="work-card"><a class="card" href="#photo-'+item.id+'">'+picture(item.id)+'<span>'+[main.year||"創作年代待核",main.theme].join(" · ")+(saved.has(item.id)?" · 已收藏":"")+'</span><strong>'+main.title+'</strong></a>'+ (others.length?'<div class="view-links">其他視角 '+others.map(x=>'<a href="#photo-'+x.id+'">照片 '+label(x.id)+'</a>').join(" · ")+'</div>':'')+'</article>';
}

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
const featuredArtists = [...new Map(works.filter(x=>x.artist).sort((a,b)=>birth(a)-birth(b)||a.en.localeCompare(b.en)).map(x=>[x.artist,x])).values()];
$("#artists").innerHTML = '<div class="artist-index"><button type="button" data-artist="">全部藝術家</button>'+featuredArtists.map(item=>'<button type="button" data-artist="'+item.artist+'">'+item.artist+' <small>'+(artistInfo[item.en]?.[0]||"")+'</small></button>').join("")+'<button type="button" data-artist="__unknown">作者待辨識</button></div>';
$("#artists").addEventListener("click",event=>{
 const button=event.target.closest("button[data-artist]");if(!button)return;
 $("#query").value=button.dataset.artist==="__unknown"?"作者待辨識":button.dataset.artist;
 $("#theme").value="";$("#savedOnly").checked=false;$("#sort").value="artist";render();
});
function render(){
 const words=$("#query").value.toLowerCase().trim().split(/\s+/);
 const theme=$("#theme").value,only=$("#savedOnly").checked,mode=$("#sort").value;
 const list=works.filter(item=>{
  const searchable=[item.title,item.artist||"作者待辨識",item.en,item.year,item.theme,item.id,label(item.id)].join(" ").toLowerCase();
  return (!theme||item.theme===theme)&&(!only||saved.has(item.id))&&words.every(word=>searchable.includes(word));
 });
 const groups=new Map();for(const item of list){const key=parentId(item);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(item);}
 const reps=[...groups.values()].map(group=>group.find(x=>x.id===parentId(x))||group[0]);
 const sortArtist=(a,b)=>birth(a)-birth(b)||a.en.localeCompare(b.en)||yearCompare(a,b);
 reps.sort(mode==="year"?yearCompare:mode==="photo"?(a,b)=>a.id-b.id:sortArtist);
 $("#results").textContent=list.length?reps.length+" 組作品照片 · "+list.length+" 張／共 "+works.length+" 張":"沒有符合條件的照片。";
 $("#progress").textContent="已複習 "+reviewed.size+"／"+works.length+" 張照片";
 orderedPhotos=[];
 const cards=items=>items.map(item=>{const group=groups.get(parentId(item)).sort((a,b)=>a.id-b.id);orderedPhotos.push(item.id,...group.filter(x=>x.id!==item.id).map(x=>x.id));return cardHTML(item,group);}).join("");
 if(mode==="artist"){
  const sections=new Map();for(const item of reps){const key=item.artist||"作者待辨識";if(!sections.has(key))sections.set(key,[]);sections.get(key).push(item);}
  $("#grid").innerHTML=[...sections].map(([name,items])=>{const en=items[0].en,info=artistInfo[en];return '<section class="artist-chapter"><header class="artist-head"><div><h3>'+name+'</h3><p lang="en">'+en+'</p></div><div class="artist-era">'+(info?info[0]+' 年生 · '+info[1]:"作者與年代待館方標籤確認")+'</div></header>'+(info?'<p class="artist-intro">'+info[2]+'</p>':'')+'<div class="grid">'+cards(items)+'</div></section>';}).join("");
 }else{$("#grid").innerHTML='<div class="grid">'+cards(reps)+'</div>';}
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
  $("#viewNote").textContent = item.note || "作品細讀待補；請以展場標籤確認題名、年代及媒材。";
  const info = artistInfo[item.en];
  $("#artistContext").innerHTML = info ? '<h3>藝術家脈絡</h3><p>'+info[1]+' · '+info[2]+'</p>' : "";
  $("#viewPrompt").textContent = prompts[themes.indexOf(item.theme)];
  const related = [item.related].flat();
  $("#related").innerHTML = related.length ? '其他視角　' + related.map(link).join(" · ") : '<a href="' + museum + '">館方展覽資料</a>';
  const seq = orderedPhotos.includes(id) ? orderedPhotos : works.map(w=>w.id);
  $("#prev").disabled = seq.indexOf(id) <= 0;
  $("#next").disabled = seq.indexOf(id) >= seq.length-1;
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
  const seq = orderedPhotos.includes(current) ? orderedPhotos : works.map(w=>w.id);
  const next = seq[seq.indexOf(current)+delta];
  if (next) location.replace("#photo-" + next);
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
