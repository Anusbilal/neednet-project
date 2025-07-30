import { useQueryClient } from "@tanstack/react-query";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "~/firebase";
import { fetchAssignUserRole } from "~/services/auth.service";

const useAuth = () => {
	const queryClient = useQueryClient();
	const [isAuthChecked, setIsAuthChecked] = useState(false);

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
			if (firebaseUser) {
				const uid = firebaseUser.uid;
				const fetchData = await fetchAssignUserRole(uid);
				if (fetchData) {
					queryClient.setQueryData(["user"], { ...fetchData, uid });
				} else {
					queryClient.setQueryData(["user"], {});
				}
			} else {
				queryClient.setQueryData(["user"], {});
				signOut(auth);
			}
			setIsAuthChecked(true);
		});

		return () => unsubscribe();
	}, [queryClient]);

	return {
		isAuthChecked,
	};
};
export default useAuth;
