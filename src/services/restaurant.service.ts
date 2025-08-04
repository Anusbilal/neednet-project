import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "~/firebase";
import type { TRestaurant } from "~/types/restaurant.types";

export const addRestaurant = async (data: Partial<TRestaurant>) => {
	const userCredential = await createUserWithEmailAndPassword(
		auth,
		data.email!,
		data.password!,
	);

	const uid = userCredential.user.uid;

	await setDoc(doc(db, "restaurants", uid), {
		...data,
		_id: uid,
	});

	return uid;
};

export const getRestaurantByID = async (id: string) => {
	if (!id) {
		throw new Error("ID is required");
	}

	const docRef = doc(db, "restaurants", id!);
	const snapshot = await getDoc(docRef);

	if (snapshot.exists()) {
		return snapshot.data() as TRestaurant;
	}

	throw new Error("Restaurant not found");
};

export const updateRestaurant = async (data: Partial<TRestaurant>) => {
	const uid = auth?.currentUser?.uid;

	if (!uid) {
		throw new Error("User not logged in");
	}

	const docRef = doc(db, "restaurants", uid);
	await updateDoc(docRef, data);
};
