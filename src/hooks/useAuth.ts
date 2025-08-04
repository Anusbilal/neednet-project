import { useQueryClient } from "@tanstack/react-query";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "~/firebase";
import { getUserRole } from "~/services/auth.service";
import useLoading from "./useLoading";

const useAuth = () => {
	const queryClient = useQueryClient();
	const [isAuthChecked, setIsAuthChecked] = useState(false);
	const { startPageLoading, stopPageLoading } = useLoading();

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
			startPageLoading();
			if (firebaseUser) {
				const uid = firebaseUser.uid;
				const fetchData = await getUserRole(uid);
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
			stopPageLoading();
		});

		return () => unsubscribe();
	}, [queryClient, startPageLoading, stopPageLoading]);

	return {
		isAuthChecked,
	};
};
export default useAuth;
