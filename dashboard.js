import {auth,db,configured} from './firebase.js';
import {onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {doc,getDoc} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
document.getElementById('logout').onclick=async()=>{await signOut(auth);location.href='login.html';};
onAuthStateChanged(auth,async u=>{if(!u){location.href='login.html';return;}if(!configured)return;const s=await getDoc(doc(db,'users',u.uid));if(!s.exists())return;const p=s.data();document.getElementById('welcome').textContent='Welcome, '+p.name;document.getElementById('details').textContent=p.role==='tutor'?'Tutor profile status: '+p.status+'. Admin approval is required before your profile is public.':'Student account ready. Tutor search will be added in the next phase.';});
