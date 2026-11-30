import {auth,db,configured} from "./firebase.js";
import {createUserWithEmailAndPassword,updateProfile} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=id=>document.getElementById(id), form=$("signupForm"), role=$("role"), msg=$("message");
const requestedRole=new URLSearchParams(location.search).get("role");
if(["student","tutor"].includes(requestedRole)) role.value=requestedRole;
function toggle(){ $("tutorFields").hidden=role.value!=="tutor"; }
role.addEventListener("change",toggle); toggle();
form.addEventListener("submit",async e=>{
 e.preventDefault(); msg.className="message"; msg.textContent="";
 if(!configured){msg.classList.add("error");msg.textContent="Firebase config বসানো হয়নি। js/firebase.js ফাইল সম্পাদনা করো।";return;}
 const name=$("name").value.trim(),email=$("email").value.trim(),password=$("password").value,r=role.value;
 if(r==="tutor" && (!$("subjects").value.trim()||!$("classes").value.trim()||!$("upazila").value)){msg.classList.add("error");msg.textContent="Tutor হলে subject, class এবং upazila পূরণ করো।";return;}
 const btn=$("submitBtn");btn.disabled=true;btn.textContent="Creating account…";
 try{
  const cred=await createUserWithEmailAndPassword(auth,email,password);
  await updateProfile(cred.user,{displayName:name});
  const profile={uid:cred.user.uid,name,email,role:r,status:r==="tutor"?"pending":"active",createdAt:serverTimestamp()};
  if(r==="tutor") Object.assign(profile,{subjects:$("subjects").value.trim(),classes:$("classes").value.trim(),upazila:$("upazila").value,fee:Number($("fee").value||0),mode:$("mode").value});
  await setDoc(doc(db,"users",cred.user.uid),profile);
  location.href="dashboard.html";
 }catch(err){msg.classList.add("error");msg.textContent=err.code==="auth/email-already-in-use"?"এই Email দিয়ে আগে account খোলা হয়েছে। Login করো।":err.message;}
 finally{btn.disabled=false;btn.textContent="Create account";}
});