import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "~/firebase";
import type { TUser } from "~/types/auth.types";

export const onSignIn = async ({ user_name, password }: Partial<TUser>) => {
	const userCredential = await signInWithEmailAndPassword(
		auth,
		user_name!,
		password!,
	);

	const uid = userCredential.user.uid;

	const data = await fetchAssignUserRole(uid);

	return { ...data, uid };
};

export const fetchAssignUserRole = async (userId: string) => {
	const [riderDoc, restaurantDoc] = await Promise.all([
		getDoc(doc(db, "riders", userId)),
		getDoc(doc(db, "restaurants", userId)),
	]);

	if (riderDoc.exists()) {
		return { role: "rider" };
	}

	if (restaurantDoc.exists()) {
		return { role: "restaurant" };
	}

	return null;
};
