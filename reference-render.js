/* v6 renderer; loaded before guide.js, called after its initialization. */
function externalHTML(en){
 const items=externalWorks.filter(x=>x.artist===en);
 if(!items.length)return "";
 return '<section class="external-block"><h4>展外代表作品與本展對照</h4><p class="source-note">以下為延伸研究，非本次展品。僅嵌入已確認公開授權的圖像。</p>'+items.map(x=>'<article class="external-study"><div class="reference-pair"><figure><a href="#photo-'+x.id+'">'+picture(x.id)+'</a><figcaption>本展｜'+work(x.id).title+'</figcaption></figure><figure>'+(x.img?'<a href="'+x.url+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+x.img+'" alt="'+x.en+'"></a>':'<a class="museum-reference" href="'+x.url+'" target="_blank" rel="noopener"><span>館藏原圖</span><strong>'+x.museum+' ↗</strong><small>請至館藏頁觀看原圖</small></a>')+'<figcaption>展外｜'+x.title+' · '+x.year+'</figcaption></figure></div><div class="reference-analysis"><h5>'+x.title+'</h5><p class="source-note">'+x.en+' · '+x.year+' · '+x.museum+'</p><p>'+x.note+'</p><a href="'+x.url+'" target="_blank" rel="noopener">館藏原始資料 ↗</a></div></article>').join("")+'</section>';
}
function initReferenceStudies(){
 const panel=document.querySelector("#deepComparisons");
 if(!panel)return;
 panel.innerHTML=deepComparisons.map((a,i)=>'<article class="deep-comparison" id="essay-'+(i+1)+'"><span class="period-years">專題 '+String(i+1).padStart(2,"0")+'</span><h3>'+a.title+'</h3><div class="deep-layout"><div class="deep-visual">'+a.ids.map(id=>'<figure><a href="#photo-'+id+'">'+picture(id)+'</a><figcaption>'+work(id).artist+'｜'+work(id).title+'</figcaption></figure>').join("")+'</div><div class="deep-text">'+a.sections.map(([title,body])=>'<section><h4>'+title+'</h4><p>'+body+'</p></section>').join("")+'</div></div></article>').join("");
 document.querySelector("#essayIndex").innerHTML=deepComparisons.map((a,i)=>'<a href="#essay-'+(i+1)+'">'+String(i+1).padStart(2,"0")+' '+a.title+'</a>').join("");
 const b=document.querySelector("#rotateWork");
 b.addEventListener("click",()=>{const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));document.querySelector("#rotationPhoto").style.transform=on?"rotate(180deg)":"";b.textContent=on?"恢復照片方向":"旋轉180°";document.querySelector("#rotationState").textContent=on?"比較方向（非原作展出方向）":"原照片方向";});
 const slider=document.querySelector("#blurLevel");
 slider.addEventListener("input",()=>{const v=Number(slider.value);document.querySelector("#blurPhoto").style.filter="blur("+v+"px)";document.querySelector("#blurValue").textContent=v+" px";});
}
document.addEventListener("error",e=>{const el=e.target;if(el instanceof HTMLImageElement && el.closest(".reference-pair")){const a=el.closest("a");if(a&&a.href.startsWith("https://")){a.className="museum-reference";a.textContent="圖像暫無法載入，前往館藏原圖 ↗";}}},true);
