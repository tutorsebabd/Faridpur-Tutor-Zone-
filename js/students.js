import {auth,db} from "./firebase.js";
import {onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {mountFilter,matchAd} from "./catalog.js";
import {collection,getDocs,getDoc,doc,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
const picker=mountFilter($("pickRoot"));
picker.setValue({cls:params.get("cls"),group:params.get("group"),subject:params.get("subject")});
if(params.has("area"))$("area").value=params.get("area");
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let canSee=false,contacts={};
const ready=new Promise(resolve=>{
 try{onAuthStateChanged(auth,async u=>{
  canSee=false;contacts={};
  if(u){try{
   const me=await getDoc(doc(db,"users",u.uid));
   if(me.exists()&&me.data().role==="tutor"&&me.data().status==="approved"){
    canSee=true;const sn=await getDocs(collection(db,"studentContacts"));sn.docs.forEach(d=>contacts[d.id]=d.data().whatsapp);
   }
  }catch(_){}}
  resolve();
 });}catch(_){resolve();}
});
function contactHtml(p){
 if(!canSee)return '<p class="muted">WhatsApp number দেখতে approved tutor হিসেবে <a href="login.html">login</a> করুন।</p>';
 const n=contacts[p.studentUid];
 if(!/^8801[3-9]\d{8}$/.test(n||""))return '<p class="muted">Student এর WhatsApp number দেওয়া হয়নি।</p>';
 return `<a class="btn small" target="_blank" rel="noopener" href="https://wa.me/${n}?text=${encodeURIComponent("আসসালামু আলাইকুম, Faridpur Tutor Zone এ আপনার tutor request দেখে যোগাযোগ করছি।")}">💬 WhatsApp এ যোগাযোগ করুন</a>`;
}
async function load(){
 const status=$("status"),results=$("results");status.className="message";status.textContent="Loading approved student ads…";results.innerHTML="";
 try{
  await ready;
  const snap=await getDocs(query(collection(db,"studentAds"),where("status","==","approved")));
  let items=snap.docs.map(d=>d.data()).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
  const f=picker.getValue(),area=$("area").value;
  items=items.filter(p=>matchAd(p,f)&&(!area||p.upazila===area));
  if(!items.length){status.textContent="No approved student ads found right now.";return;}
  status.textContent=`${items.length} available student ad(s).`;
  results.innerHTML=items.map(p=>`<article class="card tutor-card"><h3>${safe(p.studentName)}</h3><p><b>Subject:</b> ${safe(p.subject)}</p><p><b>Class:</b> ${safe(p.classes)}</p><p><b>Area:</b> ${safe(p.upazila)}</p><p><b>Budget:</b> ৳${Number(p.budget||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p>${p.details?`<p>${safe(p.details)}</p>`:""}${contactHtml(p)}</article>`).join("");
 }catch(err){status.classList.add("error");status.textContent="Load error: "+err.message;}
}
$("searchBtn").addEventListener("click",load);load();
