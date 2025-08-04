import {
	EmailAuthProvider,
	reauthenticateWithCredential,
	signInWithEmailAndPassword,
	updatePassword,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "~/firebase";
import type { TChangePassword, TUser } from "~/types/auth.types";

export const signIn = async ({ user_name, password }: Partial<TUser>) => {
	const userCredential = await signInWithEmailAndPassword(
		auth,
		user_name!,
		password!,
	);

	const uid = userCredential.user.uid;

	const data = await getUserRole(uid);

	return { ...data, uid };
};

export const getUserRole = async (userId: string) => {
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

export const changePassword = async ({
	new_password,
	password,
}: Partial<TChangePassword>) => {
	const user = auth.currentUser;

	if (!user || !user.email) {
		throw new Error("User not authenticated");
	}

	const credential = EmailAuthProvider.credential(user.email, password!);

	await reauthenticateWithCredential(user, credential);

	await updatePassword(user, new_password!);
};
