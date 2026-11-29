import {auth,db} from "./firebase.js";
import {onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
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
   $("profile").innerHTML=`<h2>Your tutor profile</h2><p><b>Status:</b> <span class="status">${p.status}</span></p><p><b>Subjects:</b> ${safe(p.subjects)}</p><p><b>Classes:</b> ${safe(p.classes)}</p><p><b>Upazila:</b> ${safe(p.upazila)}</p><p><b>Fee:</b> ৳${Number(p.fee||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p>${p.status==="pending"?"<p>Your profile will appear after admin approval.</p>":"<p>Your profile is approved and visible in tutor search.</p>"}`;
  }else{$("profile").innerHTML=`<h2>Student account</h2><p><b>Name:</b> ${safe(p.name)}</p><p><b>Email:</b> ${safe(user.email)}</p><p>Use Find Tutors to browse approved tutors.</p>`;}
 }catch(err){$("profile").textContent="Profile load error: "+err.message;}
});
function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}