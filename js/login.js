import {auth,configured} from "./firebase.js";
import {signInWithEmailAndPassword,sendEmailVerification,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const $=id=>document.getElementById(id);
const ADMIN_EMAIL="tutorseba.bd@gmail.com";
$("loginForm").addEventListener("submit",async e=>{
 e.preventDefault();const msg=$("message"),btn=$("submitBtn");msg.className="message";msg.textContent="";
 if(!configured){msg.classList.add("error");msg.textContent="Firebase config not set. Configure js/firebase.js first." ;return;}
 btn.disabled=true;btn.textContent="Logging in…";
 try{
  const cred=await signInWithEmailAndPassword(auth,$("email").value.trim(),$("password").value);
  if(cred.user.email?.toLowerCase()===ADMIN_EMAIL){
   if(!cred.user.emailVerified){await sendEmailVerification(cred.user);await signOut(auth);msg.classList.add("success");msg.textContent="Admin email is not verified. Verification email sent; open it, verify, then log in again.";return;}
   location.href="admin.html";return;
  }
  location.href="dashboard.html";
 }catch(err){msg.classList.add("error");msg.textContent=err.code==="auth/invalid-credential"?"Email or password is incorrect.":err.message;}
 finally{btn.disabled=false;btn.textContent="Log in";}
});
