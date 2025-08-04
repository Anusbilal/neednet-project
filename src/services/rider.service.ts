import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "~/firebase";
import type { TRider } from "~/types/rider.types";

export const addRider = async (data: Partial<TRider>) => {
	const userCredential = await createUserWithEmailAndPassword(
		auth,
		data.email!,
		data.password!,
	);

	const uid = userCredential.user.uid;

	await setDoc(doc(db, "riders", uid), {
		...data,
		_id: uid,
	});

	return uid;
};

export const getRiderByID = async (id: string) => {
	if (!id) {
		throw new Error("ID is required.");
	}

	const docRef = doc(db, "riders", id!);
	const snapshot = await getDoc(docRef);

	if (snapshot.exists()) {
		return snapshot.data() as TRider;
	}

	throw new Error("Rider not found");
};

export const updateRider = async (data: Partial<TRider>) => {
	const uid = auth?.currentUser?.uid;

	if (!uid) {
		throw new Error("User not logged in");
	}

	const docRef = doc(db, "riders", uid);
	await updateDoc(docRef, data);
};
