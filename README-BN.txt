SETUP - Faridpur Tutor Zone

1. Firebase Console-এ project খুলে Authentication > Sign-in method থেকে Email/Password Enable করো।
2. Firestore Database তৈরি করো।
3. Project settings > General > Your apps থেকে Web App config কপি করো।
4. js/firebase.js-এ PASTE_ placeholder-গুলোর জায়গায় নিজের config বসাও।
5. Firestore Rules-এ firestore.rules-এর নিয়ম Publish করো।
6. সব ফাইল GitHub repository-র root-এ upload/replace করো। Vercel redeploy হবে।

Tutor signup করলে status=pending হবে। Public tutor profile দেখানোর আগে admin approval লাগবে।
Admin claim browser-এ নিজে থেকে দেওয়া যাবে না; trusted server/Admin SDK দিয়ে দিতে হবে।
এটি প্রাথমিক starter; tutor search, requests, messaging ও profile photo পরের ধাপে যুক্ত হবে।
