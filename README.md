# BizList — Business Listing & Discovery

A React Native (Expo) app for Canadian small business owners to create and discover local business listings.

---

## How to Run

### Prerequisites
- Node.js v18+ → https://nodejs.org
- Expo Go app on your phone (App Store / Google Play)

### Steps
```bash
npm install
npx expo start
```
Scan the QR code with your phone camera (iPhone) or Expo Go app (Android).

---

## Decisions Made

- **Expo + React Native** — cross-platform iOS/Android, no Xcode or Android Studio needed
- **AsyncStorage** — simple local persistence so listings survive app restarts
- **Category chips instead of dropdown** — faster to tap on mobile, looks identical on iOS and Android
- **useFocusEffect** — automatically refreshes the list when navigating back from the create screen, no manual refresh needed

---

## Trade-offs Accepted

| Skipped | Reason |
|---|---|
| Edit / Delete listings | Out of scope for time limit |
| Advanced form validation | Kept code simple and readable |
| Unit tests | Focused on functionality first |

---

## V2 Priorities

1. **Edit & Delete** — swipe-to-delete on list items, edit form pre-filled with existing data
2. **Backend + Auth** — replace AsyncStorage with Supabase so listings are shared across devices and users