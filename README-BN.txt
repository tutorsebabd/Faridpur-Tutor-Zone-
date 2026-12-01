FARIDPUR TUTOR ZONE — ADMIN PANEL SETUP (বাংলা)

এই source bundle-এ public site, sign up/login, tutor search, dashboard, এবং admin.html অন্তর্ভুক্ত। Admin panel tutor approve/reject/edit/delete profile manage করে। Student request-management module নেই।

গুরুত্বপূর্ণ: Firebase project-এর Web App config আপনার কাছ থেকে না পাওয়ায় js/firebase.js-এ placeholder রয়ে গেছে। তাই deploy করার আগে config বসানো বাধ্যতামূলক। কোনো Firebase credential/API secret এখানে দেওয়া হয়নি।

A) Firebase Web config বসান
1) Firebase Console > Project settings > General > Your apps > Web app খুলুন (না থাকলে web app register করুন)।
2) SDK config copy করুন।
3) js/firebase.js-এ firebaseConfig-এর PASTE_ placeholder-গুলো বদলে আসল config বসান।
4) firebase.js-এর configured flag স্বয়ংক্রিয়ভাবে placeholder থাকলে false হবে।

B) Authentication
1) Authentication > Sign-in method > Email/Password enable করুন।
2) Authentication > Users-এ admin user তৈরি/আছে নিশ্চিত করুন: tutorseba.bd@gmail.com
3) Admin account-এর password কেবল নিজে সেট করুন।
4) Admin email verification: website login page-এ admin email/password দিয়ে login করলে account unverified হলে verification email পাঠানোর চেষ্টা করবে, sign out করবে। Email link verify করে আবার login করুন।
5) Authentication > Settings > Authorized domains-এ faridpurtutorzone.vercel.app (এবং প্রয়োজনীয় preview domain) যোগ করুন।

C) Firestore Rules
1) Firestore Database > Rules-এ firestore.rules-এর সম্পূর্ণ content বসান, তারপর Publish করুন।
2) Rules email allowlist-এ tutorseba.bd@gmail.com এবং verified email বাধ্যতামূলক করে।
3) Rules public-কে শুধু approved tutor profile read করতে দেয়; admin verified email account tutor profiles manage করতে পারে। Owner নিজের profile fields edit করতে পারে কিন্তু role/status বদলাতে পারে না।
4) Rules publish-এর আগে বর্তমান database collection/schema backup/পর্যালোচনা করুন। এটি এই project-এর users collection/field schema ধরে তৈরি।

D) GitHub/Vercel
1) এই bundle-এর files repository root-এ upload/replace করুন; folder structure অক্ষুণ্ণ রাখুন।
2) Commit করুন, Vercel deployment complete হওয়ার অপেক্ষা করুন।
3) Public site: https://faridpurtutorzone.vercel.app/
4) Admin page: https://faridpurtutorzone.vercel.app/admin.html

E) Admin ব্যবহার
1) Login page-এ tutorseba.bd@gmail.com দিয়ে sign in করুন। Unverified হলে verification email আসবে; verify করে পুনরায় sign in করুন।
2) Verified admin হলে login আপনাকে admin.html-এ পাঠাবে।
3) Admin panel tutor list load করে status filter, Approve, Reject, Edit, Delete দেয়। Delete করলে Firestore profile document মুছে যায়; Firebase Auth account মুছে যায় না।

পরীক্ষা checklist
- Firebase config ঠিক আছে
- Email/Password provider enabled
- Admin account exists and verified
- Authorized domain added
- Rules published
- Vercel deployment successful
- Admin login redirects to admin.html
- Tutor status approve/reject updates public search results

সীমাবদ্ধতা/সতর্কতা
- এই project ZIP-এ Firebase config placeholder; config বসানো না হলে website database/auth কাজ করবে না।
- Admin allowlist email Rules-এ স্থিরভাবে আছে। Email বদলালে JS এবং Rules দুই জায়গায় বদলাতে হবে।
- Student requests module নেই।
- Browser/client-side code-এ Firebase web config থাকা স্বাভাবিক; service-account key/private secrets কখনো GitHub-এ দেবেন না।
- Live Firebase/Vercel integration credentials ছাড়া এখানে end-to-end test করা সম্ভব হয়নি।
