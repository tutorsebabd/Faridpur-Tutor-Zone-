import {mountEntry,classLabel} from "./catalog.js";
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
   $("profile").innerHTML=`<h2>Your tutor profile</h2><p><b>Status:</b> <span class="status">${p.status}</span></p><p><b>Subjects:</b> ${safe(p.subjects)}</p><p><b>Classes:</b> ${safe(p.classes)}</p><p><b>Upazila:</b> ${safe(p.upazila)}</p><p><b>Fee:</b> ৳${Number(p.fee||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p><p><b>WhatsApp:</b> ${safe(p.whatsapp||"not set")}</p><form id="waForm"><label>WhatsApp number (public)<input id="waInput" type="tel" inputmode="numeric" placeholder="01XXXXXXXXX" value="${safe(p.whatsapp?"0"+p.whatsapp.slice(2):"")}"></label><button class="btn small">Save WhatsApp</button><p id="waMsg" class="message"></p></form>${p.status==="pending"?"<p>Your profile will appear after admin approval.</p>":"<p>Your profile is approved and visible in tutor search.</p>"}`;initWa(user);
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
 try{const c=await getDoc(doc(db,"studentContacts",user.uid));if(c.exists())$("swaInput").value="0"+c.data().whatsapp.slice(2);}catch(_){}
 $("swaForm").addEventListener("submit",async e=>{
  e.preventDefault();const m=$("swaMsg");m.className="message";const n=waNumber($("swaInput").value);
  if(!n){m.classList.add("error");m.textContent="সঠিক নম্বর দাও (01XXXXXXXXX)।";return;}
  try{await setDoc(doc(db,"studentContacts",user.uid),{uid:user.uid,whatsapp:n});m.classList.add("success");m.textContent="Saved.";}
  catch(err){m.classList.add("error");m.textContent=err.message;}
 });
}
