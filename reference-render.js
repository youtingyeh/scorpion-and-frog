/* v6 renderer; loaded before guide.js, called after its initialization. */
function externalHTML(en){
 const items=externalWorks.filter(x=>x.artist===en && x!==baconPrototype && !x.role);
 if(!items.length)return "";
 return '<section class="external-block"><h4>展外代表作品與本展對照</h4><p class="source-note">以下為延伸研究，非本次展品。僅嵌入已確認公開授權的圖像。</p>'+items.map(x=>'<article class="external-study"><div class="reference-pair"><figure><a href="#photo-'+x.id+'">'+picture(x.id)+'</a><figcaption>本展｜'+work(x.id).title+'</figcaption></figure><figure>'+(x.img?'<a href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="'+x.en+'"></a>':'<a class="museum-reference" href="'+x.url+'" target="_blank" rel="noopener"><span>館藏原圖</span><strong>'+x.museum+' ↗</strong><small>請至館藏頁觀看原圖</small></a>')+'<figcaption>展外｜'+x.title+' · '+x.year+'</figcaption></figure></div><div class="reference-analysis"><h5>'+x.title+'</h5><p class="source-note">'+x.en+' · '+x.year+' · '+x.museum+'</p><p>'+x.note+'</p><a href="'+x.url+'" target="_blank" rel="noopener">館藏原始資料 ↗</a>'+(x.imageSource?'<p class="source-note"><a href="'+x.imageSource+'" target="_blank" rel="noopener">圖像來源 ↗</a></p>':'')+'</div></article>').join("")+'</section>';
}

function prototypeFigure(){
 const x=baconPrototype;
 return '<figure class="prototype-figure"><a href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="委拉斯奎茲《教宗英諾森十世肖像》"></a><figcaption><strong>藝術史原型 · 非本展展品</strong><span>'+x.creator+'</span><span>《'+x.title+'》 · '+x.year+'</span><a href="'+x.imageSource+'" target="_blank" rel="noopener">圖像來源・公共領域 ↗</a></figcaption></figure>';
}
function popeComparisonHTML(){
 return '<section class="prototype-study"><h5>藝術史原型與本展並置</h5><div class="pope-triptych">'+[41,40].map((id,i)=>'<figure><a href="#photo-'+id+'">'+picture(id)+'</a><figcaption><strong>'+(i===0?'本展策展並置':'本展作品・培根改寫')+'</strong><span>'+work(id).artist+'</span><span>《'+work(id).title+'》 · '+work(id).year+'</span></figcaption></figure>').join("")+prototypeFigure()+'</div><p>委拉斯奎茲的原畫是教宗系列的創作原型；丁托列托是館方另選的比較對象。兩種關係不可混為一談。</p><a href="#essay-1">閱讀三幅作品的完整比較 →</a></section>';
}
function showComparisonEssay(number){
 const i=number-1, a=deepComparisons[i],panel=document.querySelector("#deepComparisons"),index=document.querySelector("#essayIndex");
 if(!panel||!index)return;
 index.hidden=!!a;document.querySelector("#compareLanding").hidden=!!a;document.querySelector("#compareSupplement").hidden=!!a;panel.hidden=!a;
 if(!a){panel.innerHTML="";return;}
 const visual=i===0?'<div class="pope-triptych">'+prototypeFigure()+[40,41].map((id,k)=>'<figure><a href="#photo-'+id+'">'+picture(id)+'</a><figcaption><strong>'+(k===0?'本展作品・培根改寫':'本展策展並置')+'</strong><span>'+work(id).artist+'</span><span>《'+work(id).title+'》 · '+work(id).year+'</span></figcaption></figure>').join("")+'</div>':'<div class="deep-visual">'+a.ids.map(id=>'<figure><a href="#photo-'+id+'">'+picture(id)+'</a><figcaption>'+work(id).artist+'｜'+work(id).title+'</figcaption></figure>').join("")+'</div>';
 const toc=a.sections.map(([title],j)=>'<a href="#essay-'+number+'" data-scroll-id="essay-part-'+j+'">'+String(j+1).padStart(2,"0")+' '+title.replace(/^[一二三四五六七八九十]+、/,"")+'</a>').join("");
 const sources=a.sources?'<div class="article-sources"><h4>研究來源</h4>'+a.sources.map(([n,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+n+' ↗</a>').join("")+'</div>':"";
 panel.innerHTML='<article class="deep-comparison" id="essay-'+number+'"><a class="back-index" href="#compare">← 返回比較專題索引</a><div class="compare-article-header"><span class="period-years">COMPARATIVE STUDIES · 專題 '+String(number).padStart(2,"0")+'</span><h3>'+a.title+'</h3><p class="source-note">'+a.ids.map(id=>work(id).artist).filter((x,j,arr)=>arr.indexOf(x)===j).join("、")+(i===0?'、委拉斯奎茲':'')+'</p></div><div class="essay-reading-layout"><aside class="reading-aside"><p>本文目錄</p>'+toc+'</aside><div class="essay-body">'+visual+'<div class="deep-text">'+a.sections.map(([title,body],j)=>'<section id="essay-part-'+j+'"><h4>'+title+'</h4><p>'+body+'</p></section>').join("")+'</div>'+sources+'<div class="reader-nav">'+(i>0?'<a href="#essay-'+i+'">← 上一專題</a>':'<span></span>')+'<a href="#compare">返回比較索引</a>'+(i+1<deepComparisons.length?'<a href="#essay-'+(i+2)+'">下一專題 →</a>':'<span></span>')+'</div></div></div></article>';
}
function initReferenceStudies(){
 const index=document.querySelector("#essayIndex");if(!index)return;
 index.innerHTML=deepComparisons.map((a,i)=>'<a class="essay-card" href="#essay-'+(i+1)+'"><div class="essay-cover">'+(i===0?'<img loading="lazy" src="'+baconPrototype.img+'" alt="委拉斯奎茲原畫">':'')+a.ids.map(id=>picture(id)).join("")+'</div><div class="essay-card-content"><span class="period-years">專題 '+String(i+1).padStart(2,"0")+'</span><h3>'+a.title+'</h3><p>'+a.ids.map(id=>work(id).artist).filter((x,j,arr)=>arr.indexOf(x)===j).join("、")+'</p><span class="essay-read">閱讀完整研究 →</span></div></a>').join("");
 const b=document.querySelector("#rotateWork");b.addEventListener("click",()=>{const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));document.querySelector("#rotationPhoto").style.transform=on?"rotate(180deg)":"";b.textContent=on?"恢復照片方向":"旋轉180°";document.querySelector("#rotationState").textContent=on?"比較方向（非原作展出方向）":"原照片方向";});
 document.querySelector("#blurLevel").addEventListener("input",e=>{const v=Number(e.target.value);document.querySelector("#blurPhoto").style.filter="blur("+v+"px)";document.querySelector("#blurValue").textContent=v+" px";});
}
document.addEventListener("error",e=>{const el=e.target;if(el instanceof HTMLImageElement && el.closest(".reference-pair,.prototype-figure")){const a=el.closest("a");if(a&&a.href.startsWith("https://")){a.className="museum-reference";a.textContent="圖像暫無法載入，前往館藏原圖 ↗";}}},true);

function additionalPrototypeHTML(id){
 const x=additionalReferences.find(a=>a.id===id&&a.role);if(!x)return "";
 return '<section class="prototype-study"><h5>原始圖像與本展作品</h5><div class="reference-pair"><figure><a href="#photo-'+id+'">'+picture(id)+'</a><figcaption>本展作品｜'+work(id).title+'</figcaption></figure><figure class="prototype-figure"><a href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="'+x.creator+' '+x.title+'"></a><figcaption><strong>'+x.role+' · 非本展展品</strong><br>'+x.creator+'｜'+x.title+' · '+x.year+'<br><a href="'+x.imageSource+'" target="_blank" rel="noopener">圖像來源 ↗</a></figcaption></figure></div><p>'+x.note+'</p><a href="'+x.url+'" target="_blank" rel="noopener">原作館藏資料 ↗</a></section>';
}
