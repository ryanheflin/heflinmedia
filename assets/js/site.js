// Enhance the canonical static HTML without replacing page content or metadata.
const nav=document.querySelector(".site-header .nav");
const links=nav?.querySelector(".navlinks");
if(links){
  links.id="primary-navigation";
  const page=document.body.dataset.page||"index";
  const current=page==="index"?"index.html":page+".html";
  links.querySelectorAll("a").forEach(a=>{if(a.getAttribute("href")===current)a.setAttribute("aria-current","page")});
  let menu=nav.querySelector(".menu-button");
  if(!menu){menu=document.createElement("button");menu.type="button";menu.className="menu-button";menu.textContent="Menu";nav.insertBefore(menu,links);}
  menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-controls",links.id);
  const close=()=>{links.classList.remove("is-open");menu.setAttribute("aria-expanded","false")};
  menu.addEventListener("click",()=>{const open=links.classList.toggle("is-open");menu.setAttribute("aria-expanded",String(open))});
  links.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&links.classList.contains("is-open")){close();menu.focus()}});
}
function initTestimonialRotation(){
 const root=document.querySelector("[data-testimonial-rotator]");
 if(!root)return;
 let quotes;try{quotes=JSON.parse(root.querySelector(".testimonial-data").textContent)}catch{return}
 if(!quotes.length)return;
 let i=0, timer=null;
 const q=root.querySelector("[data-testimonial-quote]"),c=root.querySelector("[data-testimonial-credit]"),count=root.querySelector("[data-testimonial-count]");
 function show(next){i=(next+quotes.length)%quotes.length;const t=quotes[i];q.textContent="“"+t.quote+"”";c.textContent=t.name+" · "+t.role;count.textContent=(i+1)+" / "+quotes.length}
 function stop(){if(timer){clearInterval(timer);timer=null}}
 root.querySelector("[data-testimonial-prev]").addEventListener("click",()=>{stop();show(i-1)});
 root.querySelector("[data-testimonial-next]").addEventListener("click",()=>{stop();show(i+1)});
 const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 if(!reduced)timer=setInterval(()=>{if(!document.hidden)show(i+1)},10000);
 document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()},{once:true});
}
initTestimonialRotation();
