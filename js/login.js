import {auth,configured} from "./firebase.js";
import {signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const $=id=>document.getElementById(id);
$("loginForm").addEventListener("submit",async e=>{
 e.preventDefault();const msg=$("message"),btn=$("submitBtn");msg.className="message";msg.textContent="";
 if(!configured){msg.classList.add("error");msg.textContent="Firebase config বসানো হয়নি। js/firebase.js সম্পাদনা করো।";return;}
 btn.disabled=true;btn.textContent="Logging in…";
 try{await signInWithEmailAndPassword(auth,$("email").value.trim(),$("password").value);location.href="dashboard.html";}
 catch(err){msg.classList.add("error");msg.textContent=err.code==="auth/invalid-credential"?"Email অথবা password সঠিক নয়।":err.message;}
 finally{btn.disabled=false;btn.textContent="Log in";}
});