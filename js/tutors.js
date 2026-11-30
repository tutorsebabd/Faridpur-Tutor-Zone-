import {db} from "./firebase.js";
import {collection,getDocs,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
["subject","level","area"].forEach(k=>{if(params.has(k))$(k).value=params.get(k);});
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function load(){
 const status=$("status"),results=$("results");status.textContent="Loading approved tutors…";results.innerHTML="";
 try{
  const q=query(collection(db,"users"),where("role","==","tutor"),where("status","==","approved"));
  const snap=await getDocs(q);let items=snap.docs.map(d=>d.data());
  const subject=$("subject").value.trim().toLowerCase(),level=$("level").value.trim().toLowerCase(),area=$("area").value;
  items=items.filter(p=>(!subject||String(p.subjects||"").toLowerCase().includes(subject))&&(!level||String(p.classes||"").toLowerCase().includes(level))&&(!area||p.upazila===area));
  if(!items.length){status.textContent="এখনো কোনো matching approved tutor পাওয়া যায়নি। পরে আবার দেখো।";return;}
  status.textContent=`${items.length} জন approved tutor পাওয়া গেছে।`;
  results.innerHTML=items.map(p=>`<article class="card tutor-card"><h3>${safe(p.name)}</h3><p><b>Subjects:</b> ${safe(p.subjects)}</p><p><b>Classes:</b> ${safe(p.classes)}</p><p><b>Area:</b> ${safe(p.upazila)}</p><p><b>Fee:</b> ৳${Number(p.fee||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p></article>`).join("");
 }catch(err){status.classList.add("error");status.textContent="Tutor load error: "+err.message+" (Firebase index/Rules check করো)।";}
}
$("searchBtn").addEventListener("click",load);load();