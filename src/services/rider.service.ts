import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "~/firebase";
import type { TRider } from "~/types/rider.types";

export const createRider = async (data: Partial<TRider>) => {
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
