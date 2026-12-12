const museum = "https://www.tcam.museum/zh/exhibition/thescorpionandthefrog";
const themes = ["色彩與形式", "神聖與世俗", "肖像與凝視", "身體與物件"];
const prompts = [
  "先看邊界，再看色面或筆觸在畫面上如何分配重量。哪一處最先抓住你的視線？",
  "留意手勢、服裝或道具。哪些細節讓你聯想到宗教故事、儀式或身分？",
  "從人物的視線和姿勢開始看。當你退後一步，第一眼注意到的細節會改變嗎？",
  "比較輪廓和它周圍的空間。如果換個觀看角度，最先消失的細節會是哪一個？"
];
const comparisons = [
  [40,41,"教宗與樞機主教","培根與丁托列托的兩幅作品由館方並置。丁托列托以從容雙手、衣袍和姿態建立權威；培根讓雙手退出畫面，頭部扭曲成為焦點。座椅由身分的支撐變為形體的限制。"],
  [5,10,"色塊的邊界","把羅斯科的色面與蒙德里安的矩形並讀。一邊是顏色沿著邊界互相滲入，另一邊是黑線讓每塊顏色各有位置。沿著畫面邊緣走一圈，重心會落在哪個色塊？"],
  [42,43,"兩個人的距離","霍克尼以池邊和室內兩種空間安排人物。泳池以水面與池沿分隔；室內則以家具拉開間距。找出兩幅作品中，哪條線帶你從一人看向另一人。"],
  [7,25,"兩種宗教敘事","十字架把人物往上引，晚餐長桌讓視線橫向移動。先指出兩幅畫各自的中心，再比較旁觀者如何用手勢回應事件。"],
  [23,26,"自畫像的色彩差異","比較白與綠的自畫像，留意髮尖、眼睛和背景交界。當臉孔從白色變成綠色，表情的感受是否改變？"],
  [27,47,"雕塑與觀眾","蜘蛛的長腳在地板投下一片影子，氣球狗的鏡面讓展場出現在雕塑身上。想像繞行兩件作品，你的身影會先出現在哪個位置？"]
];
comparisons.push(
 [7,3,"崇高：從宗教敘事到抽象色面","受難畫的垂直十字架將人物與敘事集中於基督；紐曼則抽去敘事，只保留色面與直立色帶。兩者都以垂直構造形成觀看尺度，前者以可辨識的宗教事件引發情感，後者讓觀眾直接面對色彩與比例。"],
 [4,5,"羅斯科：1951至1955的色域轉變","第7號以三個上下排列的色塊建立明確的層次；1955年的無題讓色面過渡更柔和。比較邊界的虛實與明度，就能理解抽象作品如何從面積的分配轉向色彩之間的相互滲透。"],
 [10,9,"蒙德里安與席勒：直角與人體的折線","蒙德里安以正交格線和不對稱面積達成平衡；席勒以輪廓的轉折、局部的線條及大面積留白呈現人體結構。兩人都簡化畫面，但前者將再現化為幾何關係，後者保留姿態與身體的不安。"],
 [27,28,"家庭記憶：蜘蛛與瑪麗安姨媽","蜘蛛以延伸的肢體、結構與空間象徵母親的修補及保護；里希特的家庭照片繪畫則以模糊削弱影像的確定性。知道姨媽後來遭受納粹迫害後，家庭照片的平靜表面便與歷史形成張力。這兩件作品都讓私人記憶透過非直接敘述的形式進入公共觀看。"],
 [29,30,"神聖形象的移置","卡特蘭將人物與運輸箱並置，使展示和控制成為問題；傅丹重新鑄造殘缺的宗教雕像，使原先的禮拜物成為當代藝術物件。兩件作品都借用宗教圖像，但焦點轉向物件如何被安置、觀看及賦予權威。"]
);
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
// Confirmed or strongly matched against the numbered official tour;
// descriptive titles remain for photographs without a confident match.
const corrections={
  33:{title:"扮作女先知的貴婦肖像",artist:"布魯日畫派藝術家",en:"Artist of the Bruges School",year:"約1520–1530"},
  34:{title:"老繪畫陳列館，自畫像，慕尼黑",year:"2000"},
  36:{title:"西班牙女子"},
  38:{title:"扶手椅上的女士",year:"1897–1898"},
  39:{title:"哭泣的女人之一"},
  44:{title:"編織的孩子",artist:"路易絲・布爾喬亞",en:"Louise Bourgeois",year:"2002"},
  45:{title:"盛開",artist:"托瑪斯・德曼",en:"Thomas Demand"},
  46:{title:"始",artist:"毛里齊奧・卡特蘭",en:"Maurizio Cattelan"},
  47:{year:"1994–2000"},
  49:{title:"裝著野草莓的瓷碗靜物畫"},
  51:{title:"沉睡的女子肖像之三"},
  57:{title:"伊戈兒",year:"1971"},
  58:{title:"名歌手"},
  59:{title:"荷塘白鶴",artist:"常玉",en:"Sanyu"},
  61:{title:"男人與女人（擁抱）"},
  63:{title:"美洲獅襲擊犬",artist:"查爾斯・雷",en:"Charles Ray"},
  1:{title:"側臥女人",artist:"查爾斯・雷",en:"Charles Ray",year:"2018"},
  2:{title:"兩支蠟燭"},
  3:{title:"白焰之一"},
  4:{title:"無題",year:"1955"},
  5:{title:"第7號",year:"1951"},
  6:{title:"裸女背像"},
  7:{title:"耶穌受難",artist:"雅各布・科內利斯・范・奧斯特薩寧",en:"Jacob Cornelisz van Oostsanen"},
  8:{title:"穿著藍袍的裸女背面站像（反面：裸女坐像）",year:"1913"},
  9:{title:"戴藍色頭帶的裸女坐像",year:"1912"},
  10:{title:"構圖之二"},
  13:{title:"吃橘子的人之二"},
  14:{title:"謊言",artist:"毛里齊奧・卡特蘭",en:"Maurizio Cattelan"},
  15:{title:"男子頭像",year:"1971"},
  16:{title:"雙馬龍"},
  17:{year:"2000–2001（系列）"},
  18:{year:"2000–2001（系列）"},
  // Photo 19 remains unidentified until visually matched to the label.
  20:{year:"2000–2001（系列）"},
  21:{year:"2000–2001（系列）"},
  22:{title:"年輕男孩們"},
  27:{title:"蜘蛛第2/6號版本",year:"1994"},
  29:{title:"無題",artist:"毛里齊奧・卡特蘭",en:"Maurizio Cattelan"},
  30:{title:"無題",artist:"傅丹",en:"Danh Vo",year:"2020"},
  31:{title:"沉思中的抹大拉馬利亞"},
  41:{year:"約1562–1563"},
  43:{year:"1968"}
};
Object.assign(artistInfo,{
 "Artist of the Bruges School":[1520,"北方文藝復興（活躍年代作排序）","匿名畫家的個人生平不詳，以活動年代及作品傳統介紹。"],
 "Thomas Demand":[1964,"當代觀念攝影","以紙製模型和攝影重新構造現實；照片不是原始場景的直接證據。"],
 "Auguste Rodin":[1840,"現代雕塑先驅","以片段、姿勢與表面處理重塑雕塑的身體表現。"],
 "Lucian Freud":[1922,"戰後英國具象","透過寫生、形體及筆觸研究人體的物質存在。"],
 "Master of the Magdalene Legend":[1480,"尼德蘭繪畫（活躍年代作排序）","匿名畫家，依藝術史歸名及活動年代整理。"],
 "Charles Ray":[1953,"當代雕塑","透過尺度調整、精密製作與材料反射，讓平常的人體姿態成為對觀看與再現的研究。"],
 "Jacob Cornelisz van Oostsanen":[1472,"北方文藝復興","約1472年生。宗教敘事將多人物、遠景與象徵細節納入同一畫面；可對照文藝復興後期對人物姿態與空間的不同處理。"],
 "Thomas Schütte":[1954,"當代雕塑","在人物模型、建築構想和大型鑄造雕塑之間工作，以扭曲、尺度與材質重新檢驗人體的再現。"],
 "Maurizio Cattelan":[1960,"當代觀念藝術","透過寫實造型、荒謬情境和展示制度，揭露權威與藝術世界本身的矛盾。"],
 "Danh Vo":[1975,"當代觀念藝術與裝置","以歷史物件、移置與重新組合處理殖民歷史、宗教及身分；物件原先的文化脈絡與新的展示方式同樣重要。"]
});
for(const item of works) if(corrections[item.id]) Object.assign(item,corrections[item.id]);
works[39].note="座椅的幾何框架與扭曲頭部形成張力；依館方導覽，畫中未呈現雙手。";
for(const item of works) if(typeof item.related==="number"){const p=works[item.related-1];if(p){item.artist=p.artist;item.en=p.en;item.year=p.year;item.title=p.title+"（其他視角）";}}

// Expand content without requiring a modal for the artist's career.
function careerHTML(en){
 const data=careerStudies[en];if(!data)return "";
 const stageRefs=typeof careerReferences==="undefined"?[]:careerReferences.filter(x=>x.artist===en);
 return '<section class="career-block"><h4>創作分期與代表作</h4><div class="stage-index">'+data.periods.map(([years,title,body,ids],j)=>'<a href="#career-stage-'+j+'" data-scroll-id="career-stage-'+j+'"><span>'+years+'</span>'+title+(ids.length?' <small>本展</small>':'')+'</a>').join("")+'</div><div class="career-periods">'+data.periods.map(([years,title,body,ids],j)=>{
 const refs=stageRefs.filter(x=>x.stage===j);
 return '<article id="career-stage-'+j+'" class="career-stage'+(ids.length?' has-exhibit':'')+'"><span class="period-years">'+years+'</span><div><h5>'+title+'</h5><p>'+body+'</p>'+(ids.length?'<div class="stage-works"><strong>本展作品</strong> '+ids.map(id=>'<a href="#art-'+root(work(id)).id+'">'+work(id).title+'</a>').join(" · ")+'</div>':'')+(refs.length?'<div class="stage-references">'+refs.map(x=>'<article class="stage-reference">'+(x.img?'<a class="stage-reference-image" href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="'+x.title+'" onerror="this.parentElement.remove()"></a>':'')+'<div><p class="source-note">展外代表作 · '+x.year+'</p><h6>'+x.title+'</h6><p>'+x.note+'</p><a href="'+x.url+'" target="_blank" rel="noopener">'+x.museum+'｜原始資料 ↗</a>'+(x.imageSource?' · <a href="'+x.imageSource+'" target="_blank" rel="noopener">圖像授權 ↗</a>':'')+'</div></article>').join("")+'</div>':'')+'</div></article>';
 }).join("")+'</div><p class="source-note">分期為本站整理，非藝術家或館方的固定分類。 <a href="'+data.source+'" target="_blank" rel="noopener">研究參考 ↗</a></p></section>';
}
function studyHTML(id){
 const data=workStudies[id];if(!data)return "";
 return '<section class="work-study"><h3>'+data[0]+'</h3><h4>畫面與技法</h4><p>'+data[1]+'</p><h4>藝術史與比較</h4><p>'+data[2]+'</p><p class="source-note">本站解讀；作品名稱與年代請以館方標籤為準。</p></section>';
}
const parentId = item => typeof item.related === "number" && works[item.related-1] ? item.related : item.id;
const root = item => works[parentId(item)-1];
const birth = item => artistInfo[item.en]?.[0] ?? Infinity;
const workYear = item => Number(String(root(item).year).match(/\d{4}/)?.[0]) || Infinity;
const yearCompare = (a,b) => (workYear(a)-workYear(b) || a.id-b.id);
let orderedPhotos = [];
function cardHTML(item, group) {
  const main = root(item);
  const others = group.filter(x=>x.id!==item.id);
  return '<article class="work-card"><a class="card" href="#photo-'+item.id+'">'+picture(item.id)+'<span>'+[main.artist||"作者待辨識",main.year||"創作年代待核",main.theme].join(" · ")+(saved.has(item.id)?" · 已收藏":"")+'</span><strong>'+main.title+'</strong></a>'+ (others.length?'<div class="view-links">其他視角 '+others.map(x=>'<a href="#photo-'+x.id+'">照片 '+label(x.id)+'</a>').join(" · ")+'</div>':'')+'</article>';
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
const unmatchedArtists={"Master of the Magdalene Legend":["抹大拉的馬利亞傳匿名畫家","奧地利的瑪格麗特畫像（約1495）",1],"Auguste Rodin":["奧古斯特・羅丹","伊麗絲，眾神的信使（無頭習作，大型版）",17],"Lucian Freud":["盧西安・佛洛伊德","法蘭西斯・培根（兩件素描）",16],"Thomas Schütte":["湯瑪斯・舒特","青銅女子第7號（2001）",6]};
const noPhotoItems=Object.entries(unmatchedArtists).map(([en,[artist,title,point]])=>({artist,en,title,point}));
const featuredArtists=[...new Map([...works.filter(x=>x.artist),...noPhotoItems].map(x=>[x.artist,x])).values()].sort((a,b)=>birth(a)-birth(b)||a.en.localeCompare(b.en));
function portraitURL(p){return "https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(p.file.replace(/ /g,"_"))+"?width=120";}
function artistPortraitHeader(en){const p=artistPortraits[en];if(!p)return "";return '<a class="reader-portrait" href="'+p.source+'" target="_blank" rel="noopener" title="'+p.type+' · '+(p.credit||en)+' · '+p.license+'"><img src="'+portraitURL(p)+'" width="64" height="64" decoding="async" referrerpolicy="no-referrer" alt="'+en+' '+p.type+'" onerror="this.parentElement.remove()"></a>';}
function artistRelationsHTML(en){
 const edges=artistRelations.filter(e=>e[0]===en||e[1]===en);if(!edges.length)return "";
 const person=name=>{const item=featuredArtists.find(a=>a.en===name),label=item?item.artist:(relationChinese[name]||name);return item?'<a href="'+artistHash(item)+'">'+label+'</a>':'<span>'+label+' <small lang="en">'+name+'</small></span>';};
 return '<section class="relationship-section"><h5>師承、影響與交流</h5><p class="source-note">只列有資料支持的關係；共同研究及策展對照不等同於師承。</p>'+edges.map(([a,b,type,body,url])=>'<article class="relation-record"><div class="relation-line">'+person(a)+'<span class="relation-type">'+type+'</span>'+person(b)+'</div><p>'+body+'</p><a class="source-note" href="'+url+'" target="_blank" rel="noopener">關係研究來源 ↗</a></article>').join("")+'</section>';
}
function artistBiographyHTML(en,info){
 const b=artistBios[en];if(!b)return '<p>'+(info?info[2]:"作者資料待核。")+'</p>';
 const research=artistVideoResearch[en]||[];
 const sections=[["生平與藝術訓練",b.bio],["創作方法與藝術史位置",b.method],["如何理解本次展品",b.exhibit]];
 const sources=careerStudies[en]?.source;
 return ' <h5 class="bio-lead">'+b.title+'</h5>'+sections.map(([title,body],i)=>'<section class="bio-part"><h5>'+title+'</h5><p>'+body+'</p></section>').join("")+(sources?'<p class="source-note"><a href="'+sources+'" target="_blank" rel="noopener">生涯研究參考 ↗</a></p>':'')+artistRelationsHTML(en)+research.map(r=>'<section class="bio-part research-part"><h5>'+r.title+'</h5><p>'+r.body+'</p><p class="source-note">'+r.status+'</p><p class="research-sources">'+r.sources.map(([n,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+n+' ↗</a>').join(" · ")+'</p></section>').join("");
}
function artistHash(entry){return "#artist-"+encodeURIComponent(entry.en||"unknown");}
function artistEntry(name){return featuredArtists.find(x=>x.artist===name)||{artist:"作者待辨識",en:""};}
let selectedArtistName="";
function selectArtist(name){
 selectedArtistName=name;
 $("#query").value=name;
 $("#theme").value="";$("#savedOnly").checked=false;$("#sort").value="artist";
}
function chooseArtist(name){
 const hash=name?artistHash(artistEntry(name)):"#gallery";
 if(location.hash===hash){selectArtist(name);render();$("#gallery").scrollIntoView({block:"start"});}
 else location.hash=hash;
}
function inlineWorkHTML(item,group){
 const main=root(item),data=workStudies[main.id],extra=extendedWorkStudies[main.id],others=group.filter(x=>x.id!==item.id);
 const info=careerStudies[main.en],stage=info?.periods.find(p=>p[3].includes(main.id)),points=officialGuide.filter(p=>p.ids.includes(main.id));
 return '<article class="artist-reader" id="art-'+main.id+'"><header><div class="work-heading-meta"><span class="work-status">'+(!main.en?"照片待辨識":[11,12,17,18,20,21,37,48,50,55].includes(main.id)?"作者已辨識 · 題名待核":"本展作品")+'</span><span class="period-years">'+main.theme+'</span></div><h4>《'+main.title+'》</h4><p class="work-meta">'+(main.year||"創作年代待核")+'</p>'+(stage?'<p class="period-callout">創作分期｜'+stage[0]+' · '+stage[1]+'</p>':'')+'</header><div class="reader-visual"><figure><a href="#photo-'+item.id+'">'+picture(item.id)+'</a><figcaption>展場照片 '+label(item.id)+' · 點擊查看大圖</figcaption></figure>'+(others.length?'<div class="view-links">其他視角 '+others.map(x=>'<a href="#photo-'+x.id+'">照片 '+label(x.id)+'</a>').join(" · ")+'</div>':'')+'</div><div class="reader-text">'+(extra?'<section><h5>'+extra[0]+'</h5><p>'+extra[1]+'</p></section><section><h5>創作脈絡與比較</h5><p>'+extra[2]+'</p></section>':data?'<section><h5>畫面與技法</h5><p>'+data[1]+'</p></section><section><h5>藝術史與比較</h5><p>'+data[2]+'</p></section>':'<section><h5>畫面觀察</h5><p>'+(main.note||"作品解析尚待核對；請以館方標籤確認作品資料。")+'</p></section>')+(points.length?'<p class="work-source">'+points.map(p=>'<a href="'+p.url+'" target="_blank" rel="noopener">館方導覽 '+String(p.n).padStart(2,"0")+' ↗</a>').join(" · ")+'</p>':'')+'<div class="reader-actions"><a href="#photo-'+item.id+'">查看大圖</a><button type="button" data-inline-save="'+item.id+'" aria-pressed="'+saved.has(item.id)+'">'+(saved.has(item.id)?"已收藏":"收藏")+'</button><button type="button" data-inline-review="'+item.id+'" aria-pressed="'+reviewed.has(item.id)+'">'+(reviewed.has(item.id)?"已複習":"標記複習")+'</button><button type="button" data-share-art="'+main.id+'">複製作品連結</button></div></div>'+(main.id===40&&typeof popeComparisonHTML==="function"?popeComparisonHTML():additionalPrototypeHTML(main.id))+workLabHTML(main.id)+'</article>';
}
function render(){
 const words=$("#query").value.toLowerCase().trim().split(/\s+/).filter(Boolean),theme=$("#theme").value,only=$("#savedOnly").checked,mode=$("#sort").value;
 const list=works.filter(item=>{if(selectedArtistName&&(item.artist||"作者待辨識")!==selectedArtistName)return false;const searchable=[item.title,item.artist||"作者待辨識",item.en,item.year,item.theme,item.id,label(item.id),artistInfo[item.en]?.[1],workStudies[parentId(item)]?.join(" ")].join(" ").toLowerCase();return (!theme||item.theme===theme)&&(!only||saved.has(item.id))&&words.every(word=>searchable.includes(word));});
 const groups=new Map();for(const item of list){const key=parentId(item);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(item);}
 const reps=[...groups.values()].map(group=>group.find(x=>x.id===parentId(x))||group[0]);
 const sortArtist=(a,b)=>birth(a)-birth(b)||a.en.localeCompare(b.en)||yearCompare(a,b);
 reps.sort(mode==="year"?yearCompare:mode==="photo"?(a,b)=>a.id-b.id:sortArtist);
 $("#results").textContent=list.length?reps.length+" 組作品照片 · "+list.length+" 張／共 "+works.length+" 張":"沒有符合條件的已配對照片；未配對藝術家仍可閱讀其章節。";
 $("#progress").textContent="已複習 "+reviewed.size+"／"+works.length+" 張照片";
 orderedPhotos=[];
 const cards=(items,reading=false)=>items.map(item=>{const group=groups.get(parentId(item)).sort((a,b)=>a.id-b.id);orderedPhotos.push(item.id,...group.filter(x=>x.id!==item.id).map(x=>x.id));return reading?inlineWorkHTML(item,group):cardHTML(item,group);}).join("");
 const sections=new Map();for(const item of reps){const key=item.artist||"作者待辨識";if(!sections.has(key))sections.set(key,[]);sections.get(key).push(item);}
 for(const entry of noPhotoItems){if((!selectedArtistName||entry.artist===selectedArtistName)&&!theme&&!only&&words.every(word=>[entry.artist,entry.en,entry.title].join(" ").toLowerCase().includes(word))&&!sections.has(entry.artist))sections.set(entry.artist,[]);}
 const chapters=[...sections].sort(([an,a],[bn,b])=>{const x=a[0]||noPhotoItems.find(i=>i.artist===an),y=b[0]||noPhotoItems.find(i=>i.artist===bn);return birth(x)-birth(y)||x.en.localeCompare(y.en);});
 const reading=mode==="artist"&&chapters.length===1&&!!selectedArtistName;
 $("#gallery").classList.toggle("is-reading",reading);$("#grid").classList.toggle("artist-reading",reading);
 $("#grid").classList.toggle("artist-overview",mode==="artist"&&!reading);
 if(mode!=="artist"){$("#grid").innerHTML='<div class="grid">'+cards(reps)+'</div>';return;}
 if(!reading){
 if(!chapters.length){$("#grid").innerHTML='<p class="empty-state">找不到符合條件的作品或藝術家，請調整搜尋或篩選。</p>';return;}
 const ranges=[
  ["15–18世紀｜文藝復興與巴洛克",x=>x<1800],
  ["19世紀｜現代藝術的形成",x=>x>=1800&&x<1900],
  ["1900–1929年出生｜現代藝術與戰後藝術",x=>x>=1900&&x<1930],
  ["1930–1949年出生｜戰後世代",x=>x>=1930&&x<1950],
  ["1950年以後出生｜當代藝術",x=>x>=1950&&Number.isFinite(x)],
  ["作者待辨識",x=>!Number.isFinite(x)]
 ];
 const portrait=entry=>{const p=artistPortraits[entry.en];if(!p)return "";const url=portraitURL(p);return '<img class="artist-portrait" width="32" height="32" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+url+'" alt="" title="'+entry.en+' · '+p.type+(p.credit?' · '+p.credit:'')+'" onerror="this.remove()">';};
 const card=([name,items])=>{const entry=items[0]||noPhotoItems.find(i=>i.artist===name),info=artistInfo[entry.en];return '<a class="artist-index-card" href="'+artistHash(entry)+'" title="'+[name,entry.en,info?info[0]:"",info?info[1]:""].filter(Boolean).join(" · ")+'">'+portrait(entry)+'<span class="artist-index-name"><strong>'+name+'</strong>'+(entry.en?'<span lang="en">'+entry.en+'</span>':'')+'</span></a>';};
 const bucket=range=>chapters.filter(([name,items])=>range[1](birth(items[0]||noPhotoItems.find(i=>i.artist===name))));
 $("#grid").innerHTML=ranges.map(range=>{const matches=bucket(range);return matches.length?'<section class="artist-index-group"><h3>'+range[0]+' · '+matches.length+' 位</h3><div class="artist-catalog">'+matches.map(card).join("")+'</div></section>':"";}).join("");
 $("#results").textContent=chapters.filter(([n])=>n!=="作者待辨識").length+" 位藝術家 · "+reps.length+" 組作品照片 · "+list.length+"／"+works.length+" 張";
 return;
 }
 const [name,items]=chapters[0],entry=items[0]||noPhotoItems.find(i=>i.artist===name),en=entry.en,info=artistInfo[en];
 const epoch=info?(en==="Jacob Cornelisz van Oostsanen"?"約":"")+info[0]+(["Artist of the Bruges School","Master of the Magdalene Legend"].includes(en)?" 年左右活躍 · ":" 年生 · ")+info[1]:"作者與年代待館方標籤確認";
 const index=featuredArtists.findIndex(x=>x.artist===name),neighbor=(i,label)=>featuredArtists[i]?'<a href="'+artistHash(featuredArtists[i])+'">'+label+'<strong>'+featuredArtists[i].artist+'</strong></a>':'<span>'+label+'</span>';
 const tocLink=(id,label)=>'<a href="#'+id+'" data-scroll-id="'+id+'">'+label+'</a>';
 const exhibit=items.length?'<div class="work-reading-list">'+cards(items,true)+'</div>':'<div class="unmatched-work"><span class="work-status pending-status">館方確認展品 · 照片待配對</span><h5>'+entry.title+'</h5>'+(unmatchedWorkStudies[en]?'<h6>'+unmatchedWorkStudies[en][0]+'</h6><p>'+unmatchedWorkStudies[en][1]+'</p><p>'+unmatchedWorkStudies[en][2]+'</p>':'')+'<p class="source-note"><a href="'+officialGuide.find(p=>p.n===entry.point).url+'" target="_blank" rel="noopener">館方導覽點 '+entry.point+' ↗</a></p></div>';
 const refs=typeof externalHTML==="function"?externalHTML(en):"";
 const contextTopics=movementRelations.map((x,i)=>({x,i})).filter(({x})=>x[2].some(id=>work(id).en===en));
 const contextLinks=contextTopics.length?'<section class="reader-section context-links" id="artistMovements"><h4>相關藝術史與觀看方法</h4>'+contextTopics.map(({x,i})=>'<a class="context-link" href="#context-'+(i+1)+'"><strong>'+x[0]+'</strong><span>'+x[3]+' →</span></a>').join("")+'</section>':"";
 const topics=typeof deepComparisons!=="undefined"?deepComparisons.map((x,i)=>({x,i})).filter(({x})=>x.ids.some(id=>work(id).en===en)):[];
 const footer='<div class="reader-nav">'+neighbor(index-1,"← 上一位藝術家")+'<a href="#gallery">返回藝術家索引</a>'+neighbor(index+1,"下一位藝術家 →")+'</div>';
 $("#grid").innerHTML='<section class="artist-chapter"><a class="back-index" href="#gallery">← 返回藝術家索引</a><header class="artist-head">'+artistPortraitHeader(en)+'<div><h3>'+name+'</h3><p lang="en">'+en+'</p><p class="artist-era">'+(artistBios[en]?artistBios[en].life+" · "+(info?info[1]:""):epoch)+'</p></div></header><div class="artist-reading-layout"><aside class="reading-aside"><p>本文目錄</p>'+tocLink("artistExhibits","本展作品細讀")+(items.length>1?items.map(item=>tocLink("art-"+root(item).id,root(item).title)).join(""):"")+tocLink("artistBio","生平與藝術脈絡")+(careerStudies[en]?tocLink("artistCareer","創作分期與代表作"):"")+(refs?tocLink("artistExternal","展外作品對照"):"")+(contextTopics.length?tocLink("artistMovements","相關藝術史"):"")+(topics.length?tocLink("artistComparisons","延伸比較"):"")+'<div class="aside-nav">'+neighbor(index-1,"← 上一位")+neighbor(index+1,"下一位 →")+'<a href="#gallery">返回索引</a></div></aside><div class="artist-reading-content"><section id="artistExhibits" class="reader-section"><h4 class="section-label">本展作品細讀</h4>'+exhibit+'</section><section id="artistBio" class="reader-section"><h4>生平與藝術脈絡</h4>'+artistBiographyHTML(en,info)+'</section>'+(careerStudies[en]?'<div id="artistCareer" class="reader-section">'+careerHTML(en)+'</div>':"")+(refs?'<div id="artistExternal" class="reader-section">'+refs+'</div>':"")+contextLinks+(topics.length?'<section id="artistComparisons" class="reader-section"><h4>延伸閱讀｜作品比較</h4>'+topics.map(({x,i})=>'<a class="topic-link" href="#essay-'+(i+1)+'">'+x.title+' →</a>').join("")+'</section>':"")+footer+'</div></div></section>';
}
$("#grid").addEventListener("click",event=>{
 const share=event.target.closest("[data-share-art]");if(share){const url=new URL(location.href);url.hash="art-"+share.dataset.shareArt;url.search="";if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url.href).then(()=>{share.textContent="已複製";}).catch(()=>{share.textContent="請由網址列複製";location.hash=url.hash;});else{location.hash=url.hash;share.textContent="請由網址列複製";}return;}
 const btn=event.target.closest("[data-inline-save],[data-inline-review]");if(!btn)return;
 const id=Number(btn.dataset.inlineSave||btn.dataset.inlineReview),isSave=btn.hasAttribute("data-inline-save"),set=isSave?saved:reviewed;
 toggle(set,isSave?"scorpion-saved":"scorpion-reviewed",id);btn.setAttribute("aria-pressed",String(set.has(id)));btn.textContent=set.has(id)?(isSave?"已收藏":"已複習"):(isSave?"收藏":"標記複習");$("#progress").textContent="已複習 "+reviewed.size+"／"+works.length+" 張照片";
});
$("#filters").addEventListener("submit", event => event.preventDefault());
$("#filters").addEventListener("input", e=>{if(e.target.id==="query")selectedArtistName="";render();});
$("#comparisons").innerHTML = comparisons.filter(([a,b])=>!deepComparisons.some(d=>d.ids.includes(a)&&d.ids.includes(b))).map(([a,b,title,note]) => '<article class="comparison" id="compare-'+a+'-'+b+'"><h3>' + title + '</h3><div class="pair"><a href="#photo-' + a + '">' + picture(a) + '<span>'+work(a).artist+'｜'+work(a).title+'</span></a><a href="#photo-' + b + '">' + picture(b) + '<span>'+work(b).artist+'｜'+work(b).title+'</span></a></div><p>' + note + '</p></article>').join("");
$("#officialPoints").innerHTML=officialGuide.map(p=>'<article class="official-point"><span class="period-years">導覽點 '+String(p.n).padStart(2,"0")+' · 展覽室 '+(p.room||'D')+'</span><h3>'+p.t+'</h3><p>'+p.names+'</p>'+(p.summary?'<p class="point-summary">'+p.summary+'</p>':'')+(p.ids.length?'':'<p class="source-note">館方確認展品，照片尚待配對。</p>')+'<div class="official-photos">'+p.ids.map(id=>'<a href="#photo-'+id+'">'+picture(id)+'<span>'+work(id).title+'</span></a>').join("")+'</div><a href="'+p.url+'" target="_blank" rel="noopener">館方原始導覽 ↗</a></article>').join("");
const movementRelations=[["文藝復興與巴洛克","以光線、人體和宗教圖像建構敘事與身分。北方文藝復興與威尼斯畫派並非同一地區傳承；巴洛克則將光影、姿勢與情節張力加強。",[7,41,31],"歷史脈絡"],["分離派、表現主義與立體主義","克林姆的平面裝飾影響席勒，但席勒更重人體折角與留白；畢卡索則從不同視點重組形體。席勒與畢卡索的關係是技法對照，並非師徒。",[38,9,35],"影響與平行比較"],["立體主義與新造形主義","蒙德里安吸收立體主義對形式拆解的實驗，進而移除物件辨識，以正交結構與非對稱比例建立抽象秩序。",[35,10],"歷史影響"],["新造形主義與色域繪畫","蒙德里安的清晰格線、紐曼的色帶和羅斯科的柔化矩形各有不同的抽象理論，不能將後兩者簡化為蒙德里安的直接延伸。",[10,3,5],"跨流派比較"],["肖像傳統與戰後具象","培根引用委拉斯奎茲的教宗構圖；館方並置丁托列托，提供另一個權威肖像的歷史參照。里希特則以照片繪畫追問人物圖像的可信度。",[41,40,28],"引用與策展比較"],["普普藝術與當代影像","沃荷使用可重複的媒體圖像，魯夫處理低解析度來源，德曼以人造模型再製場景。三者共同挑戰影像原創性，但方法不同。",[23,17,45],"平行比較"],["雕塑、物件與觀念藝術","布爾喬亞讓空間及材料承載身體記憶；昆斯重作商品形象；卡特蘭和傅丹以展示、移置及材料轉換質疑制度。",[27,47,29,30],"跨媒材比較"],["風景與歷史記憶","常玉以屏風平面組織自然，巴塞利茲以倒置擾亂辨識，基弗讓歷史與物質進入風景。這是並列的觀看策略，並非線性演進。",[59,57,58],"策展比較"]];
const contextStudies=[[["地域與委託","北方尼德蘭、威尼斯與羅馬巴洛克並非同一條畫派演化線。北方祭壇畫的多人物敘事、威尼斯宮廷與宗教委託的衣飾和色彩、羅馬巴洛克對光線與身體的組織，應放回各自生產環境。"],["從形式辨認不同目的","奧斯特薩寧以十字架、地景及群像分配事件；丁托列托以人物、衣飾與座椅建立社會地位；簡提列斯基以單人姿態和集中光線組織宗教沉思。相同宗教背景不能取代個別作品分析。"],["回到展場","先問作品是如何被觀看、由何種委託環境產生，再比較人物重心、明暗與畫面尺度。不把所有前現代宗教藝術統稱為古典寫實。"]],[["裝飾與人物結構","分離派首先是維也納的藝術制度改革，並不等同於某一種金箔技法。克林姆把學院造型與平面裝飾結合；席勒進一步讓人體輪廓、空白及局部色彩形成自主節奏。"],["另一種現代形體語法","畢卡索與布拉克的立體主義探索物件分面及視點重組；後來畢卡索仍以多種方式變形。席勒的人體折角不是同一種空間拆解，二者並無必要的師承關係。"],["回到展場","比較扶手椅上的女士、藍頭帶裸女及女子半身像，分別辨認裝飾色面、人體外緣與五官重組如何工作。"]],[["由再現到形式結構","蒙德里安早期畫風景和樹木，在巴黎接觸立體主義後逐步削減自然形象。具象物體及其分面仍可在分析立體主義作品中留下辨認線索，成熟新造形主義則不再要求觀眾辨認原物。"],["抽象內部仍有分歧","1917年風格派形成時，正交結構、色彩與普遍秩序成為研究問題；蒙德里安與范・杜斯堡後來對斜線等構圖選擇存在分歧。即使同一團體，也不是使用固定公式。"],["回到展場","從畢卡索1938年肖像仍可辨認的人體，轉向蒙德里安1930年構圖的色面比例，比較兩種形式語言。不要將後期肖像直接當成早期分析立體主義的標準例子。"]],[["三種抽象的空間","蒙德里安以正交結構和原色建立相互制約的平面；紐曼以zip色帶重新思考圖地關係；羅斯科則讓顏料層、柔化邊界與相鄰色面形成深度和觀看尺度。"],["歷史關係與理論差異","戰後紐約的抽象實踐具有多樣來源。紐曼與羅斯科同處戰後藝術環境，但不能把色域畫說成風格派的直接延伸。各自對崇高、情感、色彩和觀看經驗有不同強調。"],["回到展場","比較三件抽象作品時，依序觀察畫幅、線條的作用、色面界面以及觀看距離。這比僅比較是否使用幾何形更有意義。"]],[["肖像作為制度與形體","宗教肖像通常借服飾、姿勢、物件及委託背景傳達地位。培根利用古典肖像的攝影複製圖重組頭部及身體，使熟悉的格式承擔新的表現功能。"],["照片不直接等於歷史","里希特從家庭相簿或公共檔案選取影像，再以繪畫改變其清晰度。這與培根借用照片重組人物有形式上的比較空間，但二者不共享相同創作目的。"],["回到展場","丁托列托與培根比較座椅、手部及頭部；里希特則比較圖像的來源和繪畫的處理。委拉斯奎茲原畫另列為培根的直接原型。"]],[["圖像的製作鏈","沃荷從商業藝術與網版印刷研究圖像的重複傳播；魯夫從數位來源及像素處理切入；德曼則從紙模型的製作到重新拍攝。三者都不把藝術等同於眼前場景的直接記錄。"],["比較技術而非風格標籤","將來源、加工與最後展示分開：網版印刷允許同一素材重複；數位加工改變既有圖像；紙模型攝影則改變拍攝對象本身。三種製程不應籠統稱為攝影或挪用。"],["回到展場","對照沃荷自畫像的固定構圖與色彩變體、魯夫系列的辨識度和德曼《盛開》的人工自然，辨認不同媒材如何重建真實感。"]],[["從完整形體到空間條件","羅丹的片段雕塑提供近代雕塑自主形體的歷史參照。布爾喬亞的骨架與柔性材料使空間及包覆成為內容；昆斯的鏡面雕塑則透過封閉體量和倒影納入觀者。"],["物件的歷史與展示","卡特蘭與傅丹分別以展示結構、材料及移置改變觀看。兩人不能只以觀念藝術一詞概括；應區分既有物件的歷史、藝術家的製作介入和展覽配置。"],["回到展場","觀察蜘蛛與氣球狗的空間差別，再比較宗教雕像如何因支架、殘缺及新的展示環境取得不同意義。"]],[["自然不是唯一的出發點","常玉的屏風用線條及橫向節奏建立自然形象；巴塞利茲倒置作品，使熟悉景物的辨識延後；基弗則以材料及文化題名把歷史問題帶入風景。"],["媒材與方向的差異","屏風的連續表面、倒置畫的方向及稻草等材料的實體起伏，分別是不同的形式條件。畫家不是沿單一歷史路徑把風景逐步抽象化。"],["回到展場","比較自然形態在三種作品中的保留程度，以及色彩、方向、材料如何影響觀看；基弗同題館藏的媒材資料不可直接套用到本展版本。"]]];
const contextSources=[[["The Met｜威尼斯繪畫","https://www.metmuseum.org/fr/essays/sixteenth-century-painting-in-venice-and-the-veneto"],["The Met｜簡提列斯基研究","https://www.metmuseum.org/perspectives/artemisia-gentileschis-esther-before-ahasuerus"]],[["Belvedere｜席勒","https://www.belvedere.at/en/stories/who-was-egon-schiele"],["The Met｜立體主義","https://www.metmuseum.org/pt/essays/cubism"]],[["The Met｜幾何抽象","https://www.metmuseum.org/essays/geometric-abstraction"],["MoMA｜蒙德里安","https://www.moma.org/artists/4057-piet-mondrian"]],[["MoMA｜合一之一","https://www.moma.org/collection/works/79601/"],["MoMA｜羅斯科第10號","https://www.moma.org/collection/works/78594"]],[["培根基金會｜教宗習畫之六","https://www.francis-bacon.com/artworks/paintings/study-pope-vi"],["里希特官方網站","https://www.gerhard-richter.com/"]],[["沃荷美術館｜網版印刷","https://www.warhol.org/lessons/silkscreen-printing/underpainting-and-photographic-silkscreen-printing/"],["Guggenheim｜魯夫","https://www.guggenheim.org/artwork/artist/thomas-ruff"],["Fundación PROA｜德曼","https://proa.org/eng/exhibicion-proa-thomas-demand-el-tartamudeo-de-la-historia-textos.php"]],[["羅丹美術館","https://www.musee-rodin.fr/"],["Hirshhorn｜布爾喬亞","https://hirshhorn.si.edu/exhibitions/louise-bourgeois/"],["Guggenheim｜傅丹訪談","https://www.guggenheim.org/audio/track/untitled-by-danh-vo"]],[["常玉作品全集","https://www.sanyu.org/biography.php?lang=tw"],["The Met｜巴塞利茲","https://www.metmuseum.org/exhibitions/listings/2021/georg-baselitz-pivotal-turn"],["SFMOMA｜基弗同題作品","https://www.sfmoma.org/artwork/FC.596/"]]];
$("#movementRelations").innerHTML='<div class="context-index">'+movementRelations.map(([title,body,ids,type],i)=>'<a href="#context-'+(i+1)+'"><strong>'+title+'</strong><span>'+type+'</span></a>').join("")+'</div>'+movementRelations.map(([title,body,ids,type],i)=>{
const official=officialGuide.filter(p=>p.ids.some(id=>ids.includes(id))).map(p=>["館方第"+p.n+"點｜"+p.t,p.url]);
const refs=[...new Map([...contextSources[i],...official].map(x=>[x[1],x])).values()];
const related=deepComparisons.map((a,j)=>({a,j})).filter(({a})=>a.ids.filter(id=>ids.includes(id)).length>=2);
return '<article class="official-point context-topic" id="context-'+(i+1)+'"><span class="period-years">'+type+'</span><h3>'+title+'</h3><p class="context-lead">'+body+'</p><div class="context-study-layout"><div class="context-artworks">'+ids.map(id=>'<a href="#art-'+root(work(id)).id+'">'+picture(id)+'<span>'+work(id).artist+'｜'+work(id).title+'</span></a>').join("")+'</div><div class="context-analysis">'+contextStudies[i].map(([heading,body])=>'<section><h4>'+heading+'</h4><p>'+body+'</p></section>').join("")+'</div></div>'+(related.length?'<div class="context-related"><h4>延伸作品比較</h4>'+related.map(({a,j})=>'<a href="#essay-'+(j+1)+'">'+a.title+' →</a>').join("")+'</div>':'')+'<div class="article-sources"><h4>研究參考</h4>'+refs.map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+' ↗</a>').join("")+'</div></article>';}).join("");
$("#timeline").innerHTML = eras.map(([title,note,ids]) => '<article><h3>' + title + '</h3><p>' + note + '</p><ul>' + ids.map(id => '<li>' + link(id) + '</li>').join("") + '</ul></article>').join("");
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
function showPage(page){
 for(const section of document.querySelectorAll("main>section")) section.hidden=section.id!==page;
 for(const a of document.querySelectorAll("nav a")){if(a.getAttribute("href")==="#"+page)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");}
 document.body.classList.toggle("inner-page",page!=="about");
}
function route(){
 const hash=location.hash;
 const id=Number(hash.match(/^#photo-(\d+)$/)?.[1]);
 if(!work(id)){
  if(viewer.open){viewer.close();if(opener?.isConnected)opener.focus({preventScroll:true});}
  const essay=hash.match(/^#essay-(\d+)$/),art=hash.match(/^#art-(\d+)$/),artist=hash.match(/^#artist-(.+)$/),context=hash.match(/^#context-(\d+)$/);
  if(context){showPage("context");document.getElementById("context-"+context[1])?.scrollIntoView({block:"start"});return;}
  if(essay){showPage("compare");showComparisonEssay(Number(essay[1]));$("#compare").scrollIntoView({block:"start"});return;}
  if(art&&work(Number(art[1]))){const item=root(work(Number(art[1])));selectArtist(item.artist||"作者待辨識");showPage("gallery");render();document.getElementById("art-"+item.id)?.scrollIntoView({block:"start"});return;}
  if(artist){let en="";try{en=decodeURIComponent(artist[1]);}catch{} const x=featuredArtists.find(x=>x.en===en);selectArtist(x?x.artist:en==="unknown"?"作者待辨識":"");showPage("gallery");render();$("#gallery").scrollIntoView({block:"start"});return;}
  const page=["about","gallery","compare","official","context","visit"].includes(hash.slice(1))?hash.slice(1):hash==="#top"?"about":"gallery";
  showPage(page);
  if(page==="gallery"){selectArtist("");render();}
  if(page==="compare"){showComparisonEssay(0);}
  if(hash&&hash!=="#top")document.getElementById(page)?.scrollIntoView({block:"start"});
  return;
 }
  if(!document.querySelector("main>section[hidden]")||!document.querySelector("main>section:not([hidden])")){const target=root(work(id));selectArtist(target.artist||"作者待辨識");showPage("gallery");render();returnHash="#art-"+target.id;}
  const item = work(id);
  current = id;
  $("#full").src = image(id);
  $("#full").alt = item.title;
  $("#viewTitle").textContent = item.title;
  $("#viewMeta").textContent = "照片 " + label(id) + " · " + item.theme;
  $("#viewArtist").textContent = [item.artist,item.en,item.year].filter(Boolean).join(" · ") || "藝術家待查";
  $("#viewNote").textContent = item.note || "作品細讀待補；請以展場標籤確認題名、年代及媒材。";
  $("#workStudy").innerHTML=studyHTML(parentId(item));
  $("#modalPrototype").innerHTML=parentId(item)===40&&typeof popeComparisonHTML==="function"?popeComparisonHTML():additionalPrototypeHTML(parentId(item));
  const info = artistInfo[item.en];
  $("#artistContext").innerHTML = info ? '<h3>藝術家脈絡</h3><p>'+info[1]+' · '+info[2]+'</p>' : "";
  $("#viewPrompt").textContent = prompts[themes.indexOf(item.theme)];
  const related = works.filter(x=>x.id!==id&&parentId(x)===parentId(item)).map(x=>x.id);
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
if(typeof initReferenceStudies==="function")initReferenceStudies();
route();



document.addEventListener("click",event=>{const a=event.target.closest("[data-scroll-id]");if(!a)return;const id=a.dataset.scrollId;event.preventDefault();document.getElementById(id)?.scrollIntoView({block:"start"});});

const portraitSources=document.querySelector("#portraitSources");if(portraitSources){portraitSources.innerHTML=Object.entries(artistPortraits).map(([name,p])=>'<p><a href="'+p.source+'" target="_blank" rel="noopener">'+name+'｜'+p.type+'</a>'+ (p.credit?' · '+p.credit:'')+(p.license?' · '+p.license:' · 授權見原始圖檔頁')+' · 縮圖裁切顯示</p>').join("");}
