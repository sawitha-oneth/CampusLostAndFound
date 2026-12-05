# Campus Lost & Found 📱 (PE/2022/051)

A React Native mobile application built with **Expo**, **Firebase Cloud Firestore**, and **Expo Router**. This project was developed as part of the Mobile Application Practical 09 (Cloud Databases & Real-Time Synchronization).

## 📌 Features
- **Cloud Database:** Uses Firebase Cloud Firestore to store data on remote servers (NoSQL database).
- **Real-Time Sync:** Uses `onSnapshot` to instantly push updates to the app whenever data changes in the cloud (even from another device or the Firebase Console).
- **Full CRUD Operations:** Create, Read, Update, and Delete lost/found notices.
- **Quick Status Toggle:** Tap the status badge on any card to instantly switch between "Lost" and "Found".
- **Live Filtering:** Filter items by "All", "Lost", or "Found" tabs.
- **HCI Principles Applied:** Features a slide-up modal for data entry, loading indicators for asynchronous actions, and clear validation alerts. 

## 📂 Folder Structure
```text
CampusLostAndFound/
├── app/
│   ├── _layout.tsx          # Root navigation layout (Expo Router)
│   └── index.tsx            # Main screen UI (List, Filters, Add/Edit Modal)
├── config/
│   └── firebaseConfig.ts    # Firebase initialization & Firestore export
├── services/
│   └── itemService.ts       # All Firestore CRUD functions
├── Output_Screens/          # Application screenshots
└── README.md
