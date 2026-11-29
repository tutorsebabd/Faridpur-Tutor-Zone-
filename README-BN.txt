FARIDPUR TUTOR ZONE — SETUP (বাংলা)

এই প্রজেক্টে আছে:
- index.html: Home page
- signup.html: Student/Tutor registration
- login.html: Login
- dashboard.html: Role-based dashboard
- tutors.html: Approved tutor search
- js/: Firebase ও page logic
- firestore.rules: Firestore security rules

ধাপ ১: Firebase Web Config বসাও
1. https://console.firebase.google.com/ খুলে Faridpur Tutor Zone project খোলো।
2. Project settings (⚙️) > General > Your apps > Web app (</>) নির্বাচন করো।
3. SDK setup section থেকে firebaseConfig object কপি করো।
4. এই প্রজেক্টের js/firebase.js ফাইলে firebaseConfig = { ... } অংশের জায়গায় তোমার আসল config বসাও।
5. Save করো। PASTE_ দিয়ে শুরু হওয়া placeholder যেন না থাকে।

ধাপ ২: Authentication চালু করো
Firebase Console > Authentication > Get started > Sign-in method > Email/Password Enable > Save.

ধাপ ৩: Firestore তৈরি করো
Firebase Console > Firestore Database > Create database. Region নির্বাচন করার সময় ভেবে নাও; database তৈরি হলে region বদলানো যায় না।

ধাপ ৪: Rules Publish
Firestore Database > Rules-এ firestore.rules ফাইলের সম্পূর্ণ content paste করে Publish করো।
সতর্কতা: এটি Firestore Rules, Realtime Database Rules নয়।

ধাপ ৫: Vercel-এ upload
ZIP extract করে সব ফাইল GitHub repository-এর root-এ upload করো। ফোল্ডার structure একই রাখবে:
index.html
login.html
signup.html
dashboard.html
tutors.html
css/style.css
js/firebase.js
js/home.js
js/signup.js
js/login.js
js/dashboard.js
js/tutors.js

তারপর Vercel deploy শেষ হলে site খোলো।

ধাপ ৬: Firebase Authorized domain
Authentication > Settings > Authorized domains-এ তোমার Vercel domain যোগ করো (যেমন: your-project.vercel.app; https:// বা path ছাড়া)।

ধাপ ৭: Tutor approval
নতুন tutor signup করলে users collection-এ তার document status = pending হবে।
Admin Firebase Console > Firestore Database > users > ওই tutor document খুলে status field-এর value approved করে Save করবে।
এটি trusted Firebase Console থেকে করবে; website-এর client code দিয়ে admin approval চালু করা হয়নি।

পরীক্ষা:
1. signup.html?role=student দিয়ে Student account তৈরি।
2. signup.html?role=tutor দিয়ে Tutor account তৈরি।
3. Tutor dashboard-এ pending status দেখবে।
4. Console-এ status approved করার পর tutors.html-এ tutor দেখা যাবে।

নিরাপত্তা:
- Firebase Web config সাধারণত website-এ ব্যবহারের জন্য; Firestore Rules অবশ্যই Publish করবে।
- Service account private key / Admin SDK secret কখনো website বা GitHub-এ দেবে না।
- Public tutor card-এ ফোন নম্বর দেখানো হচ্ছে। Tutor যেন সচেতনভাবে contact number দেয়।


অতিরিক্ত: Admin Panel সেটআপ
1. admin.html নতুন Admin page; login.html-এ admin account দিয়ে login করে admin.html খোলো।
2. Admin email আগে থেকেই সেট করা আছে: tutorseba.bd@gmail.com। এই email-টি Firebase Authentication-এ ব্যবহার করে account তৈরি ও email verify করো।
3. Firebase Authentication-এ সেই email account তৈরি করে email verify করো। Admin email সাধারণ email sign-up দিয়ে তৈরি হতে পারে; allowlist + verified email এবং Rules-ই admin permission দেয়।
4. firestore.rules Firebase Console > Firestore Database > Rules-এ paste করে Publish করো।
5. GitHub-এ পরিবর্তিত/new files commit করে push করলে Vercel redeploy করবে।
6. deploy হলে /admin.html খোলো। Admin actions tutor approve/reject, profile edit ও delete করে।

সীমাবদ্ধতা: Student request-management module এই source project-এ নেই, তাই এই Admin Panel-এ তা যোগ করা হয়নি।
