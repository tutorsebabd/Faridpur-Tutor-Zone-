import {auth,db,configured} from "./firebase.js";
import {mountMulti,mountEducation,classLabel} from "./catalog.js";
import {createUserWithEmailAndPassword,updateProfile} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
function waNumber(v){let d=String(v||"").replace(/\D/g,"");if(d.startsWith("0"))d="88"+d;return /^8801[3-9]\d{8}$/.test(d)?d:"";}
const $=id=>document.getElementById(id), form=$("signupForm"), role=$("role"), msg=$("message");
const teachPicker=mountMulti($("teachPicker"));
const eduPicker=mountEducation($("eduPicker"));
const requestedRole=new URLSearchParams(location.search).get("role");
if(["student","tutor"].includes(requestedRole)) role.value=requestedRole;
function toggle(){ $("tutorFields").hidden=role.value!=="tutor"; $("studentFields").hidden=role.value!=="student"; }
role.addEventListener("change",toggle); toggle();
form.addEventListener("submit",async e=>{
 e.preventDefault(); msg.className="message"; msg.textContent="";
 if(!configured){msg.classList.add("error");msg.textContent="Firebase config বসানো হয়নি। js/firebase.js ফাইল সম্পাদনা করো।";return;}
 const name=$("name").value.trim(),email=$("email").value.trim(),password=$("password").value,r=role.value;
 if(r==="student" && !waNumber($("swhatsapp").value)){msg.classList.add("error");msg.textContent="সঠিক WhatsApp নম্বর দাও (যেমন 01712345678)।";return;}
 if(r==="tutor" && !waNumber($("whatsapp").value)){msg.classList.add("error");msg.textContent="সঠিক WhatsApp নম্বর দাও (যেমন 01712345678)।";return;}
 const teaching=r==="tutor"?teachPicker.getValue():[];
 if(r==="tutor" && (!teaching.length||!$("upazila").value)){msg.classList.add("error");msg.textContent="Tutor হলে কমপক্ষে একটি class (group থাকলে group সহ) ও subject select করো এবং upazila দাও।";return;}
 const eduErr=r==="tutor"?eduPicker.validate():"";
 if(eduErr){msg.classList.add("error");msg.textContent=eduErr;return;}
 const btn=$("submitBtn");btn.disabled=true;btn.textContent="Creating account…";
 try{
  const cred=await createUserWithEmailAndPassword(auth,email,password);
  await updateProfile(cred.user,{displayName:name});
  const profile={uid:cred.user.uid,name,role:r,status:r==="tutor"?"pending":"active",createdAt:serverTimestamp()};
  if(r==="tutor") Object.assign(profile,{education:eduPicker.getValue(),subjects:[...new Set(teaching.flatMap(e=>e.subjects))].join(", "),classes:teaching.map(classLabel).join(", "),teaching,upazila:$("upazila").value,fee:Number($("fee").value||0),mode:$("mode").value,whatsapp:waNumber($("whatsapp").value)});
  await setDoc(doc(db,"users",cred.user.uid),profile);
  if(r==="student"){try{await setDoc(doc(db,"studentContacts",cred.user.uid),{uid:cred.user.uid,whatsapp:waNumber($("swhatsapp").value)});}catch(_){}}
  try{await setDoc(doc(db,"userPrivate",cred.user.uid),{uid:cred.user.uid,email});}catch(_){}
  location.href="dashboard.html";
 }catch(err){msg.classList.add("error");msg.textContent=err.code==="auth/email-already-in-use"?"এই Email দিয়ে আগে account খোলা হয়েছে। Login করো।":err.message;}
 finally{btn.disabled=false;btn.textContent="Create account";}
});