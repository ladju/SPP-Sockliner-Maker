# Team sync setup (Firebase)

Team sync shares **saved logos** (Logo Library) and **Model Rules** with everyone who opens the app.
Sheets, drafts and autosave stay in each person's own browser.

Until the steps below are done, the app works exactly as before (everything stays local) and no
"Team sync" pill is shown.

It takes about 10 minutes and uses the free Firebase plan (Spark). No credit card is needed.

## 1. Create the Firebase project

1. Go to https://console.firebase.google.com and sign in with a Google account
   (a shared team account is best, so the project doesn't belong to one person).
2. Click **Create a project** (or **Add project**), give it a name such as `spp-sockliner`, and finish.
   Google Analytics is not needed: you can turn it off.

## 2. Create the database

1. In the left menu open **Build > Firestore Database** and click **Create database**.
2. Pick a location close to the team (for example `asia-southeast2 (Jakarta)`), then **Next**.
3. Choose **Start in production mode** and click **Create**.

## 3. Set the security rules

1. In Firestore Database open the **Rules** tab.
2. Delete everything in the editor, paste the whole content of [`firestore.rules`](firestore.rules)
   from this repository, and click **Publish**.

These rules allow anyone with the app link to read and add logos and Model Rules, but only in the
app's own format and size, and nothing can be erased for good (a delete is stored as "deleted", so
a mistake can be recovered from the Firebase console).

## 4. Get the project ID and API key

1. Click the gear icon next to **Project Overview > Project settings**.
2. Under **Your apps** click the **Web** icon (`</>`), give it a nickname (e.g. `sockliner-web`),
   leave Hosting unticked, and click **Register app**.
3. The screen shows a `firebaseConfig` block. You only need two values:
   - `projectId` (e.g. `spp-sockliner`)
   - `apiKey` (starts with `AIza...`)

The API key is not a password: it only identifies the project and is visible to anyone who opens
the site. Access is controlled by the rules from step 3.

## 5. Put them in the app

Edit [`cloud-config.js`](cloud-config.js):

```js
window.PWI_CLOUD_CONFIG = {
  projectId: 'spp-sockliner',
  apiKey: 'AIza...'
};
```

Commit it to `main`. GitHub Pages updates the live site within a few minutes.
(Or send the two values to whoever maintains the repository.)

After that, the top bar shows **Team sync on**. The app pulls changes when it opens, every
3 minutes while it is open, and when you come back to the tab; your own changes are sent within
a second.

## Offline file

The offline HTML (`Parkland_SPP_Sockliner_Maker_OFFLINE.html`) carries the settings from
`cloud-config.js` at the time it was exported, so export it again after step 5. It syncs whenever
the computer is online; without internet it shows **Team sync offline** and keeps working locally.

## How conflicts are handled

- The newest change wins, per logo and per Model Rule (rules are matched by model name).
- A Model Rule is not overwritten while you have the Model Rules window open; it updates after.
- A logo deleted by anyone disappears for everyone and is not learned again automatically.

## Optional: limit the API key

In Google Cloud console > APIs & Services > Credentials you can restrict the key to the
**Cloud Firestore API**. Don't add a website (HTTP referrer) restriction if the team uses the
offline file: a file opened from disk sends no website address and would be refused.
