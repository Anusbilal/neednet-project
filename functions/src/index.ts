import * as admin from "firebase-admin";
import { changeTaskStatus } from "./changeTaskStatus";

const firebaseConfig = {
	apiKey: "AIzaSyDOomdqqRp4dotRV4Ty1IfGLf_sjCRRc9Y",
	authDomain: "neednet-4b9b4.firebaseapp.com",
	projectId: "neednet-4b9b4",
	storageBucket: "neednet-4b9b4.firebasestorage.app",
	messagingSenderId: "809609491652",
	appId: "1:809609491652:web:569db45774f3f5605f8591",
};

const firebaseApp = admin.initializeApp(firebaseConfig);
export const db = admin.firestore(firebaseApp);

export const ChangeTaskStatus = changeTaskStatus;
