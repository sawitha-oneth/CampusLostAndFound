# CampusLostAndFound

Mobile Application Development — Practical Tutorial 09 (Cloud Databases in React Native).

## Overview
`CampusLostAndFound` is an Expo React Native application connected to **Firebase Cloud Firestore** using the Firebase Modular JS SDK. It allows users to post lost or found campus items, filter notices (`All`, `Lost`, `Found`), view live summary counts, toggle item status (`Lost` / `Found`), edit or delete notices with confirmation, and synchronize updates in real time using `onSnapshot`.

## Project Structure
- `config/firebaseConfig.ts` — Initializes Firebase and exports the Firestore instance.
- `services/itemService.ts` — Implements Firestore CRUD operations (`addItem`, `subscribeToItems`, `updateItem`, `toggleItemStatus`, `deleteItem`).
- `app/_layout.tsx` — Root Expo Router stack configuration.
- `app/index.tsx` — Main screen UI, filters, real-time list, and create/edit modal.
- `Output_Screens/` — App and Firestore database screenshots.