import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "~/firebase";
import type { TRestaurant } from "~/types/restaurant.types";

export const createRestaurant = async (data: Partial<TRestaurant>) => {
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
