import {db} from "./firebase.js";
import {doc,getDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {classLabel,eduLines} from "./catalog.js";
const $=id=>document.getElementById(id);
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
(async()=>{
 const id=new URLSearchParams(location.search).get("id");
 const box=$("profile");
 if(!id){box.innerHTML="<p>Tutor পাওয়া যায়নি।</p>";return;}
 try{
  const snap=await getDoc(doc(db,"users",id));
  if(!snap.exists()||snap.data().role!=="tutor"||snap.data().status!=="approved"){box.innerHTML="<p>এই profile পাওয়া যায়নি বা এখনো approved হয়নি।</p>";return;}
  const p=snap.data();document.title=p.name+" | Faridpur Tutor Zone";
  const teach=Array.isArray(p.teaching)&&p.teaching.length?p.teaching.map(e=>`<p><b>${safe(classLabel(e))}:</b> ${safe((e.subjects||[]).join(", "))}</p>`).join(""):`<p><b>Subjects:</b> ${safe(p.subjects)}</p><p><b>Classes:</b> ${safe(p.classes)}</p>`;
  const edu=eduLines(p.education).map(([k,v])=>`<p><b>${k}:</b> ${safe(v)}</p>`).join("");
  const wa=/^8801[3-9]\d{8}$/.test(p.whatsapp||"")?`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${p.whatsapp}?text=${encodeURIComponent("আসসালামু আলাইকুম, Faridpur Tutor Zone থেকে আপনার প্রোফাইল দেখে যোগাযোগ করছি।")}">💬 WhatsApp এ যোগাযোগ করুন</a><p class="muted">নম্বর: ${safe(p.whatsapp.slice(2))}</p>`:'<p class="muted">Contact number দেওয়া হয়নি।</p>';
  box.innerHTML=`<h1>${safe(p.name)}</h1><h3>Teaching</h3>${teach}<p><b>Area:</b> ${safe(p.upazila)}</p><p><b>Fee:</b> ৳${Number(p.fee||0).toLocaleString("en-BD")}/month</p><p><b>Mode:</b> ${safe(p.mode)}</p>${edu?`<h3>Education</h3>${edu}`:""}<h3>Contact</h3>${wa}`;
 }catch(err){box.innerHTML="<p>Profile load করা যায়নি: "+safe(err.message)+"</p>";}
})();
