import {db} from "./firebase.js";
import {collection,getDocs,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
["subject","level","area"].forEach(k=>{if(params.has(k))$(k).value=params.get(k);});
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function load(){
 const status=$("status"),results=$("results");status.className="message";status.textContent="Loading approved student ads…";results.innerHTML="";
 try{
  const snap=await getDocs(query(collection(db,"studentAds"),where("status","==","approved")));
  let items=snap.docs.map(d=>d.data()).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
  const subject=$("subject").value.trim().toLowerCase(),level=$("level").value.trim().toLowerCase(),area=$("area").value;
  items=items.filter(p=>(!subject||String(p.subject||"").toLowerCase().includes(subject))&&(!level||String(p.classes||"").toLowerCase().includes(level))&&(!area||p.upazila===area));
  if(!items.length){status.textContent="No approved student ads found right now.";return;}
  status.textContent=`${items.length} available student ad(s).`;
  results.innerHTML=items.map(p=>`<article class="card tutor-card"><h3>${safe(p.studentName)}</h3><p><b>Subject:</b> ${safe(p.subject)}</p><p><b>Class:</b> ${safe(p.classes)}</p><p><b>Area:</b> ${safe(p.upazila)}</p><p><b>Budget:</b> ৳${Number(p.budget||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p>${p.details?`<p>${safe(p.details)}</p>`:""}<p><b>Contact:</b> ${safe(p.contact)}</p></article>`).join("");
 }catch(err){status.classList.add("error");status.textContent="Load error: "+err.message;}
}
$("searchBtn").addEventListener("click",load);load();
