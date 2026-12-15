/* Connexion Google et sauvegarde en ligne (Firebase).
   Ce fichier est assemblé dans vendor/nuage.js par « npm run build ».
   La configuration ci-dessous est publique par nature : ce sont les règles de firestore.rules qui protègent les parties. */
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, deleteUser, reauthenticateWithPopup } from 'firebase/auth';
import { getFirestore, doc, runTransaction, deleteDoc, serverTimestamp } from 'firebase/firestore/lite';

const app = initializeApp({
  apiKey: 'AIzaSyCBRmqKrRAabccFWhgWWqIFyTkr0SKnaMI',
  authDomain: 'mon-ascension.firebaseapp.com',
  projectId: 'mon-ascension',
  appId: '1:357643831713:web:351ca9635e6cf0bb55a3e0'
});
const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver });
auth.languageCode = 'fr';
const google = new GoogleAuthProvider();
google.setCustomParameters({ prompt: 'select_account' });
const base = getFirestore(app), partie = uid => doc(base, 'parties', uid);

export const suivre = rappel => onAuthStateChanged(auth, u => rappel(u && { uid: u.uid, mail: u.email || '' }));
export const connecter = () => signInWithPopup(auth, google);
export const deconnecter = () => signOut(auth);

/* Lit la partie en ligne, la passe à « decider » (texte ou null) et enregistre le texte qu'elle renvoie.
   La transaction est rejouée si un autre appareil écrit au même moment. */
export const echanger = (uid, decider) => runTransaction(base, async t => {
  const lu = await t.get(partie(uid)), s = decider(lu.exists() ? lu.data().s : null);
  if (s !== null) t.set(partie(uid), { v: 1, s, maj: serverTimestamp() });
});

/* Google exige une connexion récente pour supprimer un compte : la fenêtre s'ouvre donc avant d'effacer quoi que ce soit. */
export async function supprimer() {
  const u = auth.currentUser;
  if (Date.now() - Date.parse(u.metadata.lastSignInTime) > 240000) await reauthenticateWithPopup(u, google);
  await deleteDoc(partie(u.uid));
  await deleteUser(u);
}
