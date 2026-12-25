document.getElementById("year").textContent=new Date().getFullYear();
const toggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
(async function loadGallery(){
 const ready=window.SUPABASE_URL&&!window.SUPABASE_URL.includes("PASTE_")&&window.SUPABASE_ANON_KEY&&!window.SUPABASE_ANON_KEY.includes("PASTE_")&&window.supabase;
 if(!ready)return;
 try{
  const client=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);
  const {data,error}=await client.from("gallery_items").select("id,title,description,media_url,media_type,created_at").eq("published",true).order("created_at",{ascending:false});
  if(error)throw error;
  const grid=document.getElementById("galleryGrid");
  if(!data||!data.length)return;
  grid.innerHTML="";
  data.forEach(item=>{
   const card=document.createElement("article");card.className="gallery-card";
   let media;
   if(item.media_type==="video"){media=document.createElement("video");media.controls=true;media.preload="metadata";}
   else{media=document.createElement("img");media.alt=item.title||"Company project";media.loading="lazy";}
   media.src=item.media_url;
   const copy=document.createElement("div");copy.className="gallery-copy";
   const title=document.createElement("h3");title.textContent=item.title||"Company update";
   const desc=document.createElement("p");desc.textContent=item.description||"";
   copy.append(title,desc);card.append(media,copy);grid.append(card);
  });
 }catch(e){console.warn("Gallery could not be loaded:",e.message);}
})();