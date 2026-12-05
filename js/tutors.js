import {db} from "./firebase.js";
import {mountFilter,matchTutor,classLabel} from "./catalog.js";
import {collection,getDocs,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
const picker=mountFilter($("pickRoot"));
picker.setValue({cls:params.get("cls"),group:params.get("group"),subject:params.get("subject")});
if(params.has("area"))$("area").value=params.get("area");
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const teachHtml=p=>Array.isArray(p.teaching)&&p.teaching.length?p.teaching.map(e=>`<p><b>${safe(classLabel(e))}:</b> ${safe((e.subjects||[]).join(", "))}</p>`).join(""):`<p><b>Subjects:</b> ${safe(p.subjects)}</p><p><b>Classes:</b> ${safe(p.classes)}</p>`;
async function load(){
 const status=$("status"),results=$("results");status.textContent="Loading approved tutors…";results.innerHTML="";
 try{
  const q=query(collection(db,"users"),where("role","==","tutor"),where("status","==","approved"));
  const snap=await getDocs(q);let items=snap.docs.map(d=>d.data());
  const f=picker.getValue(),area=$("area").value;
  items=items.filter(p=>matchTutor(p,f)&&(!area||p.upazila===area));
  if(!items.length){status.textContent="এখনো কোনো matching approved tutor পাওয়া যায়নি। পরে আবার দেখো।";return;}
  status.textContent=`${items.length} জন approved tutor পাওয়া গেছে।`;
  results.innerHTML=items.map(p=>`<article class="card tutor-card"><h3>${safe(p.name)}</h3>${teachHtml(p)}<p><b>Area:</b> ${safe(p.upazila)}</p><p><b>Fee:</b> ৳${Number(p.fee||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p><a class="btn small" href="tutor.html?id=${encodeURIComponent(p.uid||"")}">প্রোফাইল দেখুন →</a></article>`).join("");
 }catch(err){status.classList.add("error");status.textContent="Tutor load error: "+err.message+" (Firebase index/Rules check করো)।";}
}
$("searchBtn").addEventListener("click",load);load();