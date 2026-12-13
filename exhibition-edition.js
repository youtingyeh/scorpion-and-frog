/* Exhibition edition: cover image selection only. No research data changes. */
(()=>{
 const ids=[42,10,27],image=document.getElementById("coverImage"),caption=document.getElementById("coverCaption"),number=document.getElementById("coverNumber");
 let position=0;
 function show(){const id=ids[position],item=work(id);image.src="artwork-unavailable.svg";caption.href="#art-"+id;caption.textContent=item.artist+"｜"+item.title+" · 作品導覽";number.textContent=String(position+1).padStart(2,"0")+" / "+String(ids.length).padStart(2,"0");}
 function step(delta){position=(position+delta+ids.length)%ids.length;show();}
 document.getElementById("coverPrev").addEventListener("click",()=>step(-1));document.getElementById("coverNext").addEventListener("click",()=>step(1));show();
})();
/* Present the existing chronological artist groupings as compact shortcuts. */
(()=>{
 const shortcuts=document.getElementById("eraShortcuts"),grid=document.getElementById("grid");
 if(!shortcuts||!grid)return;
 const ranges=["15–18世紀","19世紀","1900–1929","1930–1949","1950年以後"];
 function sync(){
  const groups=Array.from(grid.querySelectorAll(".artist-index-group")).filter(group=>ranges.some(range=>group.querySelector("h3")?.textContent.trim().startsWith(range)));
  shortcuts.replaceChildren();
  shortcuts.hidden=!groups.length;
  groups.forEach(group=>{
   const title=group.querySelector("h3").textContent.trim(),index=ranges.findIndex(range=>title.startsWith(range));
   const [period,context=""]=title.split(" · ")[0].split("｜"),count=title.split(" · ").pop();
   const button=document.createElement("button"),num=document.createElement("em"),name=document.createElement("strong"),detail=document.createElement("small");
   button.type="button";button.dataset.era=String(index);button.setAttribute("aria-label",title+"，跳至此組");
   num.textContent=String(index+1).padStart(2,"0");name.textContent=period;detail.textContent=[context,count].filter(Boolean).join(" · ");
   button.append(num,name,detail);button.addEventListener("click",()=>group.scrollIntoView({block:"start"}));shortcuts.append(button);
  });
 }
 sync();if(typeof MutationObserver!=="undefined")new MutationObserver(sync).observe(grid,{childList:true});
 window.addEventListener("hashchange",()=>{if(location.hash==="#top")document.getElementById("top")?.scrollIntoView({block:"start"});});
})();
