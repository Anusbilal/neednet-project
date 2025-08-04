import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
	apiKey: "AIzaSyDOomdqqRp4dotRV4Ty1IfGLf_sjCRRc9Y",
	authDomain: "neednet-4b9b4.firebaseapp.com",
	projectId: "neednet-4b9b4",
	storageBucket: "neednet-4b9b4.firebasestorage.app",
	messagingSenderId: "809609491652",
	appId: "1:809609491652:web:569db45774f3f5605f8591",
};

const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp) as Firestore;
export const auth = getAuth(firebaseApp);
export const storage = getStorage(firebaseApp);
