/* Exhibition edition: cover image selection only. No research data changes. */
(()=>{
 const ids=[42,10,27],image=document.getElementById("coverImage"),caption=document.getElementById("coverCaption"),number=document.getElementById("coverNumber");
 let position=0;
 function show(){const id=ids[position],item=work(id);image.src="images/"+id+".jpg";caption.href="#art-"+id;caption.textContent=item.artist+"｜"+item.title+" · 封面局部";number.textContent=String(position+1).padStart(2,"0")+" / "+String(ids.length).padStart(2,"0");}
 function step(delta){position=(position+delta+ids.length)%ids.length;show();}
 document.getElementById("coverPrev").addEventListener("click",()=>step(-1));document.getElementById("coverNext").addEventListener("click",()=>step(1));show();
})();