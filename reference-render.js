/* v6 renderer; loaded before guide.js, called after its initialization. */
function externalHTML(en){
 const items=externalWorks.filter(x=>x.artist===en && x!==baconPrototype && !x.role && !careerReferences.some(y=>y.artist===x.artist&&y.title===x.title));
 if(!items.length)return "";
 return '<section class="external-block"><h4>展外代表作品與本展對照</h4><p class="source-note">以下為非本展作品；相關分期代表作另列於創作分期。</p>'+items.map(x=>'<article class="external-study"><div class="reference-pair"><figure><a href="#photo-'+x.id+'">'+picture(x.id)+'</a><figcaption>本展｜'+work(x.id).title+'</figcaption></figure><figure>'+(x.img?'<a href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="'+x.en+'"></a>':'<a class="museum-reference" href="'+x.url+'" target="_blank" rel="noopener">查看館藏原圖 ↗</a>')+'<figcaption>展外｜'+x.title+' · '+x.year+'</figcaption></figure></div><div class="reference-analysis"><h5>'+x.title+'</h5><p class="source-note">'+x.en+' · '+x.year+' · '+x.museum+'</p><p>'+x.note+'</p><a href="'+x.url+'" target="_blank" rel="noopener">館藏原始資料 ↗</a>'+(x.imageSource?'<p class="source-note"><a href="'+x.imageSource+'" target="_blank" rel="noopener">圖像來源 ↗</a></p>':'')+'</div></article>').join("")+'</section>';
}

function prototypeFigure(){
 const x=baconPrototype;
 return '<figure class="prototype-figure"><a href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="委拉斯奎茲《教宗英諾森十世肖像》"></a><figcaption><strong>藝術史原型 · 非本展展品</strong><span>'+x.creator+'</span><span>《'+x.title+'》 · '+x.year+'</span><a href="'+x.imageSource+'" target="_blank" rel="noopener">圖像來源・公共領域 ↗</a></figcaption></figure>';
}
function popeComparisonHTML(){
 return '<section class="prototype-study"><h5>藝術史原型與本展並置</h5><div class="pope-triptych">'+[41,40].map((id,i)=>'<figure><a href="#photo-'+id+'">'+picture(id)+'</a><figcaption><strong>'+(i===0?'本展策展並置':'本展作品・培根改寫')+'</strong><span>'+work(id).artist+'</span><span>《'+work(id).title+'》 · '+work(id).year+'</span></figcaption></figure>').join("")+prototypeFigure()+'</div><p>委拉斯奎茲的原畫是教宗系列的創作原型；丁托列托是館方另選的比較對象。兩種關係不可混為一談。</p><a href="#essay-1">閱讀三幅作品的完整比較 →</a></section>';
}

const comparisonCategories=["宗教、身分與觀看","色彩、線條與形體","影像與媒材","身體、材料與空間"];
let compareCategory="";
function comparisonFigure(key,showNote=true){
 if(typeof key==="number"){
 const x=work(key),d=workStudies[key];
 return '<figure class="compare-work"><a href="#photo-'+key+'">'+picture(key)+'</a><figcaption><span class="work-status">本展作品</span><strong>'+x.title+'</strong><span>'+x.artist+(x.year?' · '+x.year:'')+'</span>'+(showNote&&d?'<p>'+d[1]+'</p>':'')+'<a href="#art-'+root(x).id+'">作品細讀 →</a></figcaption></figure>';
 }
 const x=key==="velazquez"?baconPrototype:additionalReferences.find(y=>y.role&&y.creator&&(key==="leonardo"?y.id===25:y.id===34));
 if(!x)return "";
 return '<figure class="compare-work compare-reference"><a href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="'+x.title+'"></a><figcaption><span class="work-status reference-status">'+(x.role||"展外原作")+'</span><strong>'+x.title+'</strong><span>'+x.creator+' · '+x.year+'</span><a href="'+x.url+'" target="_blank" rel="noopener">原作館藏 ↗</a>'+(x.imageSource?' · <a href="'+x.imageSource+'" target="_blank" rel="noopener">圖像來源 ↗</a>':'')+'</figcaption></figure>';
}
function comparisonSources(a){
 const sources=[...(a.sources||[]),...officialGuide.filter(p=>p.ids.some(id=>a.ids.includes(id))).map(p=>["本展官方導覽第 "+String(p.n).padStart(2,"0")+" 點｜"+p.t,p.url])];
 for(const key of new Set((a.visuals||[]).flat().filter(x=>typeof x==="string"))){
 const ref=key==="velazquez"?baconPrototype:additionalReferences.find(y=>y.role&&(key==="leonardo"?y.id===25:y.id===34));
 if(ref)sources.push([ref.creator+"｜"+ref.title,ref.url]);
 }
 return [...new Map(sources.map(x=>[x[1],x])).values()];
}
function showComparisonEssay(number){
 const i=number-1,a=deepComparisons[i],panel=document.querySelector("#deepComparisons"),index=document.querySelector("#essayIndex");
 if(!panel||!index)return;
 index.hidden=!!a;document.querySelector("#compareLanding").hidden=!!a;document.querySelector("#compareSupplement").hidden=true;panel.hidden=!a;
 if(!a){panel.innerHTML="";renderComparisonIndex();return;}
 const toc=a.sections.map(([title],j)=>'<a href="#essay-'+number+'" data-scroll-id="essay-part-'+j+'">'+title.replace(/^[一二三四五六七八九十]+、/,"")+'</a>').join("");
 const src=comparisonSources(a);
 const sources=src.length?'<div class="article-sources"><h4>研究來源</h4>'+src.map(([n,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+n+' ↗</a>').join("")+'</div>':"";
 const seen=new Set();
 const sections=a.sections.map(([title,body],j)=>{
 const keys=(a.visuals?.[j]||(!a.visuals&&j===0?a.ids:[])).filter(key=>{if(seen.has(key))return false;seen.add(key);return true;});
 const isConclusion=j===a.sections.length-1, visual=keys.length?'<div class="compare-section-visual" data-count="'+keys.length+'">'+keys.map(key=>comparisonFigure(key,false)).join("")+'</div>':"";
 return '<section class="comparison-section'+(isConclusion?' comparison-conclusion':'')+'" id="essay-part-'+j+'"><h4>'+title.replace(/^[一二三四五六七八九十]+、/,"")+'</h4><div class="comparison-section-layout'+(visual?' has-visual':'')+'">'+visual+'<div class="comparison-section-text"><p>'+body+'</p></div></div>'+(i===1&&j===0?colorLabHTML():"")+'</section>';
 }).join("");
 const names=[...new Set(a.ids.map(id=>work(id).artist))];
 const crosslinks=names.map(name=>{const item=featuredArtists.find(x=>x.artist===name);return item?'<a href="'+artistHash(item)+'">'+name+'</a>':name;}).join(" · ");
 panel.innerHTML='<article class="deep-comparison" id="essay-'+number+'"><a class="back-index" href="#compare">← 返回比較專題索引</a><div class="compare-article-header"><span class="period-years">'+a.category+' · '+a.ids.length+' 件本展作品</span><h3>'+a.title+'</h3><p class="comparison-deck">'+a.deck+'</p><p class="source-note">'+crosslinks+'</p></div><div class="essay-reading-layout"><aside class="reading-aside"><p>本文目錄</p>'+toc+'</aside><div class="comparison-reader-body">'+sections+sources+'<div class="reader-nav">'+(i>0?'<a href="#essay-'+i+'">← 上一專題</a>':'<span></span>')+'<a href="#compare">返回比較索引</a>'+(i+1<deepComparisons.length?'<a href="#essay-'+(i+2)+'">下一專題 →</a>':'<span></span>')+'</div></div></div></article>';
}
function renderComparisonIndex(){
 const index=document.querySelector("#essayIndex"),filters=document.querySelector("#compareFilters"),summary=document.querySelector("#compareSummary");if(!index||!filters||!summary)return;
 const list=deepComparisons.map((a,i)=>({a,i})).filter(({a})=>!compareCategory||a.category===compareCategory);
 summary.textContent=list.length+" / "+deepComparisons.length+" 篇研究專題";
 filters.innerHTML=["",...comparisonCategories].map(cat=>'<button type="button" data-compare-category="'+cat+'" aria-pressed="'+String(compareCategory===cat)+'">'+(cat||"全部主題")+' <small>'+deepComparisons.filter(a=>!cat||a.category===cat).length+'</small></button>').join("");
 index.innerHTML=comparisonCategories.filter(cat=>list.some(({a})=>a.category===cat)).map(cat=>'<section class="compare-index-group"><h3>'+cat+'</h3><div class="compare-card-grid">'+list.filter(({a})=>a.category===cat).map(({a,i})=>'<a class="essay-card" href="#essay-'+(i+1)+'"><div class="essay-cover">'+(i===0?'<img loading="lazy" src="'+baconPrototype.img+'" alt="委拉斯奎茲原畫">':'')+a.ids.slice(0,3).map(id=>picture(id)).join("")+'</div><div class="essay-card-content"><span class="period-years">'+a.ids.length+' 件本展作品 · '+a.sections.length+' 個小節</span><h4>'+a.title+'</h4><p>'+a.deck+'</p><span class="essay-read">閱讀專題 →</span></div></a>').join("")+'</div></section>').join("");
}
function initReferenceStudies(){
 renderComparisonIndex();
 document.querySelector("#compareFilters")?.addEventListener("click",e=>{const b=e.target.closest("[data-compare-category]");if(!b)return;compareCategory=b.dataset.compareCategory;renderComparisonIndex();});
}

document.addEventListener("error",e=>{const el=e.target;if(el instanceof HTMLImageElement && el.closest(".reference-pair,.prototype-figure,.compare-reference")){const a=el.closest("a");if(a&&a.href.startsWith("https://")){a.className="museum-reference";a.textContent="查看館藏原圖 ↗";}}},true);

function additionalPrototypeHTML(id){
 const x=additionalReferences.find(a=>a.id===id&&a.role);if(!x)return "";
 return '<section class="prototype-study"><h5>原始圖像與本展作品</h5><div class="reference-pair"><figure><a href="#photo-'+id+'">'+picture(id)+'</a><figcaption>本展作品｜'+work(id).title+'</figcaption></figure><figure class="prototype-figure"><a href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="'+x.creator+' '+x.title+'"></a><figcaption><strong>'+x.role+' · 非本展展品</strong><br>'+x.creator+'｜'+x.title+' · '+x.year+'<br><a href="'+x.imageSource+'" target="_blank" rel="noopener">圖像來源 ↗</a></figcaption></figure></div><p>'+x.note+'</p><a href="'+x.url+'" target="_blank" rel="noopener">原作館藏資料 ↗</a></section>';
}

/* Scoped interactive studies; each control acts only on its own comparison. */
function workLabHTML(id){
 if(id===57)return '<section class="inline-lab" data-study-lab="rotate"><div class="lab-copy"><h5>倒置與題材辨識</h5><p>將展場照片旋轉180度，再比較獵犬、天空與地面的重心。巴塞利茲自1969年以倒置方式作畫；旋轉僅為觀察示範，不是另一原作。</p><button type="button" data-study-rotate aria-pressed="false">旋轉180°</button><p class="source-note" data-study-status aria-live="polite">原展出方向</p></div><figure class="lab-visual"><img loading="lazy" src="images/75.jpg" alt="伊戈兒方向比較"><figcaption>互動示意 · 原作在上方</figcaption></figure></section>';
 if(id===28)return '<section class="inline-lab" data-study-lab="blur"><div class="lab-copy"><h5>模糊與影像資訊</h5><p>改變照片的額外模糊程度，觀察眼睛、衣服與背景邊界如何逐漸失去細節。這是數位示意，不是里希特的實際油畫製程，也不改變原作。</p><label>額外模糊程度 <input type="range" min="0" max="12" step="1" value="0" data-study-range="blur"><output data-study-output>0 px</output></label></div><figure class="lab-visual"><img loading="lazy" src="images/28.jpg" alt="瑪麗安姨媽數位模糊示意"><figcaption>互動示意 · 原作在上方</figcaption></figure></section>';
 return "";
}
function colorLabHTML(){return '<section class="inline-lab essay-lab" data-study-lab="color"><div class="lab-copy"><h5>色彩與構圖的視覺重心</h5><p>調低飽和度後，蒙德里安的幾何區塊仍由黑線與明度分開，羅斯科則更依賴色域交界、明度和比例。此為照片示意，不能代替原畫色彩。</p><label>照片色彩飽和度 <input type="range" min="0" max="100" value="100" data-study-range="color"><output data-study-output>100%</output></label></div><div class="pair lab-visual">'+picture(10)+picture(5)+'</div></section>';}
document.addEventListener("input",e=>{const input=e.target.closest("[data-study-range]");if(!input)return;const lab=input.closest("[data-study-lab]");if(!lab)return;const amount=Number(input.value),kind=input.dataset.studyRange,out=lab.querySelector("[data-study-output]");for(const img of lab.querySelectorAll(".lab-visual img"))img.style.filter=kind==="blur"?"blur("+amount+"px)":"saturate("+amount+"%)";if(out)out.textContent=amount+(kind==="blur"?" px":"%");});
document.addEventListener("click",e=>{const b=e.target.closest("[data-study-rotate]");if(!b)return;const lab=b.closest("[data-study-lab]"),img=lab?.querySelector(".lab-visual img");if(!img)return;const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));img.style.transform=on?"rotate(180deg)":"";b.textContent=on?"恢復原方向":"旋轉180°";lab.querySelector("[data-study-status]").textContent=on?"旋轉比較方向":"原展出方向";});
document.addEventListener("error",e=>{const img=e.target;if(!(img instanceof HTMLImageElement))return;if(img.closest(".essay-cover")&&img.src.startsWith("https://"))img.remove();},true);
