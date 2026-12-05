import {mountEntry,mountMulti,mountEducation,eduLines,classLabel} from "./catalog.js";
import {auth,db} from "./firebase.js";
import {onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc,setDoc,updateDoc,collection,addDoc,deleteDoc,query,where,getDocs,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=id=>document.getElementById(id);
$("logoutBtn").addEventListener("click",async()=>{await signOut(auth);location.href="index.html";});
onAuthStateChanged(auth,async user=>{
 if(!user){location.href="login.html";return;}
 try{
  const snap=await getDoc(doc(db,"users",user.uid));
  if(!snap.exists()){$("profile").textContent="Profile পাওয়া যায়নি। আবার signup করো অথবা support-এর সঙ্গে যোগাযোগ করো।";return;}
  const p=snap.data();$("welcome").textContent=`Welcome, ${p.name}`;
  $("roleText").textContent=p.role==="tutor"?"Tutor dashboard":"Student dashboard";
  if(p.role==="tutor"){
   renderTutor(user,p);
  }else{$("profile").innerHTML=`<h2>Student account</h2><p><b>Name:</b> ${safe(p.name)}</p><p><b>Email:</b> ${safe(user.email)}</p><p>Use Find Tutors to browse approved tutors.</p><form id="swaForm"><label>WhatsApp number (শুধু admin ও approved tutor দেখবে)<input id="swaInput" type="tel" inputmode="numeric" placeholder="01XXXXXXXXX"></label><button class="btn small">Save WhatsApp</button><p id="swaMsg" class="message"></p></form>`;initAds(user,p);initStudentWa(user);}
 }catch(err){$("profile").textContent="Profile load error: "+err.message;}
});
function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function initAds(user,p){
 $("adsSection").hidden=false;
 const list=$("myAds");
 const adPicker=mountEntry($("adPick"));
 async function loadAds(){
  try{
   const snap=await getDocs(query(collection(db,"studentAds"),where("studentUid","==",user.uid)));
   const ads=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
   list.innerHTML=ads.length?"":'<article class="card"><p>No ads yet.</p></article>';
   for(const a of ads){
    const c=document.createElement("article");c.className="card";
    c.innerHTML=`<h3>${safe(a.subject)} — ${safe(a.classes)}</h3><p><b>Status:</b> <span class="status">${safe(a.status)}</span></p><p><b>Area:</b> ${safe(a.upazila)}</p><p><b>Budget:</b> ৳${Number(a.budget||0).toLocaleString("en-BD")}</p><button class="btn secondary small">Delete</button>`;
    c.querySelector("button").addEventListener("click",async()=>{if(!confirm("Delete this ad?"))return;try{await deleteDoc(doc(db,"studentAds",a.id));loadAds();}catch(e){alert(e.message);}});
    list.append(c);
   }
  }catch(e){list.innerHTML="";const m=document.createElement("p");m.className="message error";m.textContent="Could not load ads: "+e.message;list.append(m);}
 }
 $("adForm").addEventListener("submit",async e=>{
  e.preventDefault();const msg=$("adMsg"),btn=$("adBtn");msg.className="message";msg.textContent="";btn.disabled=true;
  try{
   if(!adPicker.valid()){msg.classList.add("error");msg.textContent="Class (group থাকলে group সহ) ও কমপক্ষে একটি subject select করো।";return;}
   const v=adPicker.getValue();
   await addDoc(collection(db,"studentAds"),{studentUid:user.uid,studentName:p.name||"",subject:v.subjects.join(", "),classes:classLabel(v),cls:v.cls,group:v.group||"",subjectList:v.subjects,upazila:$("adUpazila").value,budget:Number($("adBudget").value||0),mode:$("adMode").value,details:$("adDetails").value.trim(),status:"pending",createdAt:serverTimestamp()});
   $("adForm").reset();adPicker.reset();msg.classList.add("success");msg.textContent="Ad submitted. Admin approve korle public e dekhabe.";loadAds();
  }catch(err){msg.classList.add("error");msg.textContent=err.message;}
  finally{btn.disabled=false;}
 });
 loadAds();
}

function waNumber(v){let d=String(v||"").replace(/\D/g,"");if(d.startsWith("0"))d="88"+d;return /^8801[3-9]\d{8}$/.test(d)?d:"";}
function initWa(user){
 $("waForm").addEventListener("submit",async e=>{
  e.preventDefault();const m=$("waMsg");m.className="message";const n=waNumber($("waInput").value);
  if(!n){m.classList.add("error");m.textContent="সঠিক নম্বর দাও (01XXXXXXXXX)।";return;}
  try{await updateDoc(doc(db,"users",user.uid),{whatsapp:n});m.classList.add("success");m.textContent="Saved.";}
  catch(err){m.classList.add("error");m.textContent=err.message;}
 });
}

async function initStudentWa(user){
 try{const c=await getDoc(doc(db,"studentContacts",user.uid));if(c.exists())$("swaInput").value=c.data().whatsapp.slice(2);}catch(_){}
 $("swaForm").addEventListener("submit",async e=>{
  e.preventDefault();const m=$("swaMsg");m.className="message";const n=waNumber($("swaInput").value);
  if(!n){m.classList.add("error");m.textContent="সঠিক নম্বর দাও (01XXXXXXXXX)।";return;}
  try{await setDoc(doc(db,"studentContacts",user.uid),{uid:user.uid,whatsapp:n});m.classList.add("success");m.textContent="Saved.";}
  catch(err){m.classList.add("error");m.textContent=err.message;}
 });
}

const UPAZILAS=["Faridpur Sadar","Boalmari","Alfadanga","Madhukhali","Bhanga","Nagarkanda","Sadarpur","Charbhadrasan","Saltha"];
const MODES=["In-person","Online","Both"];
const optHtml=(list,sel)=>list.map(x=>`<option${x===sel?" selected":""}>${safe(x)}</option>`).join("");
function renderTutor(user,p,saved){
 const root=$("profile");
 $("welcome").textContent=`Welcome, ${p.name}`;
 const lines=Array.isArray(p.teaching)&&p.teaching.length?p.teaching.map(e=>`<p><b>${safe(classLabel(e))}:</b> ${safe((e.subjects||[]).join(", "))}</p>`).join(""):`<p><b>Subjects:</b> ${safe(p.subjects)}</p><p><b>Classes:</b> ${safe(p.classes)}</p>`;
 const edu=eduLines(p.education).map(([k,v])=>`<p><b>${k}:</b> ${safe(v)}</p>`).join("")||'<p class="muted">Education info দেওয়া হয়নি — Edit করে যোগ করো।</p>';
 root.innerHTML=`<h2>Your tutor profile</h2>${saved?'<p class="message success">✔ Profile updated.</p>':""}<p><b>Status:</b> <span class="status">${safe(p.status)}</span></p>${lines}<p><b>Upazila:</b> ${safe(p.upazila)}</p><p><b>Fee:</b> ৳${Number(p.fee||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p><p><b>WhatsApp:</b> ${safe(p.whatsapp?p.whatsapp.slice(2):"not set")}</p>${edu}${p.status==="approved"?`<p><a href="tutor.html?id=${encodeURIComponent(user.uid)}">আমার public profile দেখুন →</a></p>`:"<p>Your profile will appear after admin approval.</p>"}
<details style="margin-top:16px"><summary class="btn secondary small" style="display:inline-block;cursor:pointer">Edit profile</summary>
<form id="editForm"><label>Name<input id="eName" required maxlength="80" value="${safe(p.name)}"></label><div id="editTeach"></div>
<label>Upazila<select id="eUpazila">${optHtml(UPAZILAS,p.upazila)}</select></label>
<label>WhatsApp number (public)<input id="eWa" type="tel" inputmode="numeric" placeholder="01XXXXXXXXX" value="${safe(p.whatsapp?p.whatsapp.slice(2):"")}"></label>
<label>Monthly fee (BDT)<input id="eFee" type="number" min="0" value="${Number(p.fee||0)}"></label>
<label>Teaching mode<select id="eMode">${optHtml(MODES,p.mode)}</select></label><div id="editEdu"></div>
<button class="btn" id="eSave">Save changes</button><p id="eMsg" class="message"></p></form></details>
<div id="payBox" style="margin-top:22px"></div>
<div id="delBox" style="margin-top:22px"></div>`;
 const teachPicker=mountMulti($("editTeach"),Array.isArray(p.teaching)?p.teaching:[]);
 const eduPicker=mountEducation($("editEdu"),p.education||{});
 $("editForm").addEventListener("submit",async e=>{
  e.preventDefault();const m=$("eMsg"),btn=$("eSave");m.className="message";m.textContent="";
  const teaching=teachPicker.getValue(),name=$("eName").value.trim(),wa=waNumber($("eWa").value),eduErr=eduPicker.validate();
  const fail=t=>{m.classList.add("error");m.textContent=t;};
  if(!name)return fail("Name দাও।");
  if(!teaching.length)return fail("কমপক্ষে একটি class (group থাকলে group সহ) ও subject select করো।");
  if(!wa)return fail("সঠিক WhatsApp নম্বর দাও (01XXXXXXXXX)।");
  if(eduErr)return fail(eduErr);
  const data={name,teaching,subjects:[...new Set(teaching.flatMap(x=>x.subjects))].join(", "),classes:teaching.map(classLabel).join(", "),upazila:$("eUpazila").value,fee:Number($("eFee").value||0),mode:$("eMode").value,whatsapp:wa,education:eduPicker.getValue()};
  btn.disabled=true;
  try{await updateDoc(doc(db,"users",user.uid),data);Object.assign(p,data);renderTutor(user,p,true);}
  catch(err){fail(err.message);btn.disabled=false;}
 });
 initPay(user,p);
 initDelete(user,p);
}
async function initDelete(user,p){
 const box=$("delBox");let req=null;
 try{const s=await getDoc(doc(db,"deleteRequests",user.uid));if(s.exists())req=s.data();}catch(_){}
 box.innerHTML=req?'<p><b>Deletion request pending.</b> Admin approve korle apnar profile remove hobe.</p><button class="btn secondary small" id="cancelDel">Cancel request</button>':'<button class="btn secondary small" id="reqDel">Request profile deletion</button><p class="muted">Admin approve korle profile tutor list theke remove hoye jabe.</p>';
 const b=$(req?"cancelDel":"reqDel");
 b.addEventListener("click",async()=>{
  try{
   if(req){await deleteDoc(doc(db,"deleteRequests",user.uid));}
   else{if(!confirm("Profile delete করার request admin এর কাছে পাঠাবে। নিশ্চিত?"))return;await setDoc(doc(db,"deleteRequests",user.uid),{uid:user.uid,name:p.name||"",status:"pending",createdAt:serverTimestamp()});}
   initDelete(user,p);
  }catch(err){alert(err.message);}
 });
}

function shrink(file){return new Promise((res,rej)=>{
 const img=new Image(),url=URL.createObjectURL(file);
 img.onerror=()=>rej(new Error("Image porte parlam na."));
 img.onload=()=>{URL.revokeObjectURL(url);let max=900,q=0.6;
  for(let i=0;i<4;i++){const sc=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement("canvas");c.width=Math.max(1,Math.round(img.width*sc));c.height=Math.max(1,Math.round(img.height*sc));c.getContext("2d").drawImage(img,0,0,c.width,c.height);
   const d=c.toDataURL("image/jpeg",q);if(d.length<600000)return res(d);max-=150;q-=0.1;}
  rej(new Error("Screenshot ta onek boro, ekta choto/crop kora screenshot din."));};
 img.src=url;});}
async function initPay(user,p){
 const box=$("payBox");if(!box||p.status==="approved"){if(box)box.innerHTML="";return;}
 let cfg=null,pay=null;
 try{const s=await getDoc(doc(db,"settings","payment"));if(s.exists())cfg=s.data();}catch(_){}
 try{const s=await getDoc(doc(db,"payments",user.uid));if(s.exists())pay=s.data();}catch(_){}
 const money=n=>"৳"+Number(n||0).toLocaleString("en-BD");
 if(pay&&pay.status==="pending"){box.innerHTML=`<div class="card"><h3>Verification payment</h3><p>✔ Payment submit hoyeche (${safe(pay.method)} · TrxID ${safe(pay.trxId)} · ${money(pay.amount)}). Admin check kore approve korle apnar profile live hobe.</p></div>`;return;}
 if(!cfg||!cfg.amount){box.innerHTML='<div class="card"><h3>Verification payment</h3><p class="muted">Admin ekhono payment info set kore ni. Kichukkhon pore abar dekhun.</p></div>';return;}
 const rejected=pay&&pay.status==="rejected";
 box.innerHTML=`<div class="card"><h3>Profile verification payment</h3>${rejected?`<p class="message error">Payment reject hoyeche: ${safe(pay.adminNote||"info thik chilo na")}. Abar submit korun.</p>`:""}<p>Verification fee: <b>${money(cfg.amount)}</b></p>${cfg.bkash?`<p>bKash number: <b>${safe(cfg.bkash)}</b></p>`:""}${cfg.nagad?`<p>Nagad number: <b>${safe(cfg.nagad)}</b></p>`:""}${cfg.note?`<p class="muted">${safe(cfg.note)}</p>`:""}
<p class="muted">Taka pathiye niche TrxID ar screenshot din. Admin check kore approve korle profile Find Tutors e dekhabe.</p>
<form id="payForm"><label>Payment method<select id="pMethod"><option>bKash</option><option>Nagad</option></select></label><label>Je number theke taka pathiyechen<input id="pSender" type="tel" inputmode="numeric" placeholder="01XXXXXXXXX"></label><label>Transaction ID (TrxID)<input id="pTrx" maxlength="20" placeholder="e.g. 9A7B3C2D1E"></label><label>Payment screenshot<input id="pShot" type="file" accept="image/*"></label><button class="btn" id="pBtn">Submit payment</button><p id="pMsg" class="message"></p></form></div>`;
 $("payForm").addEventListener("submit",async e=>{
  e.preventDefault();const m=$("pMsg"),btn=$("pBtn");m.className="message";m.textContent="";
  const fail=t=>{m.classList.add("error");m.textContent=t;};
  const sender=waNumber($("pSender").value),trx=$("pTrx").value.trim().toUpperCase(),file=$("pShot").files[0];
  if(!sender)return fail("সঠিক sender নম্বর দাও (01XXXXXXXXX)।");
  if(!/^[A-Z0-9]{6,20}$/.test(trx))return fail("সঠিক TrxID দাও (6–20 অক্ষর/সংখ্যা)।");
  if(!file||!file.type.startsWith("image/"))return fail("Payment screenshot (image) select করো।");
  btn.disabled=true;
  try{
   const image=await shrink(file);
   await setDoc(doc(db,"payments",user.uid),{uid:user.uid,name:p.name||"",method:$("pMethod").value,senderNumber:sender,trxId:trx,amount:Number(cfg.amount),image,status:"pending",adminNote:"",createdAt:serverTimestamp()});
   initPay(user,p);
  }catch(err){fail(err.message);btn.disabled=false;}
 });
}
