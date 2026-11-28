import {auth,db,configured} from './firebase.js';
import {createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {doc,setDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
const msg=document.getElementById('msg'), say=t=>msg.textContent=t;
const role=document.getElementById('role'), tf=document.getElementById('tutorFields');
if(role) role.addEventListener('change',()=>tf.hidden=role.value!=='tutor');
if(role && new URLSearchParams(location.search).get('role')==='tutor'){role.value='tutor';tf.hidden=false;}
const lf=document.getElementById('loginForm');
if(lf) lf.addEventListener('submit',async e=>{e.preventDefault();if(!configured)return say('Firebase config js/firebase.js-এ বসাও।');try{await signInWithEmailAndPassword(auth,email.value.trim(),password.value);location.href='dashboard.html';}catch(err){say(err.message);}});
const sf=document.getElementById('signupForm');
if(sf) sf.addEventListener('submit',async e=>{e.preventDefault();if(!configured)return say('Firebase config js/firebase.js-এ বসাও।');try{
const r=role.value,n=document.getElementById('name').value.trim(),em=document.getElementById('email').value.trim();
const c=await createUserWithEmailAndPassword(auth,em,document.getElementById('password').value);await updateProfile(c.user,{displayName:n});
const profile={uid:c.user.uid,name:n,email:em,phone:document.getElementById('phone').value,role:r,status:r==='tutor'?'pending':'active',createdAt:serverTimestamp()};
if(r==='tutor')Object.assign(profile,{qualification:qualification.value,subject:subject.value,classLevel:classLevel.value,upazila:upazila.value,fee:Number(fee.value||0),mode:mode.value});
await setDoc(doc(db,'users',c.user.uid),profile);location.href='dashboard.html';
}catch(err){say(err.message);}});
