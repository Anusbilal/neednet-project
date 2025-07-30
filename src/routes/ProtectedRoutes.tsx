import { useQueryClient } from "@tanstack/react-query";
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "~/hooks/useAuth";

type TProps = {
	role: "restaurant" | "rider";
};

const ProtectedRoutes = ({ role }: TProps) => {
	const queryClient = useQueryClient();
	const { isAuthChecked } = useAuth();
	const userData = queryClient.getQueryData<{ role: string; uid: string }>([
		"user",
	]);

	const isAuthenticated = !!userData?.uid;
	const isAuthorized = userData?.role === role;

	if (!isAuthChecked) return null;

	if (!isAuthenticated) {
		return <Navigate to='/login' replace />;
	}

	if (!isAuthorized) {
		return <Navigate to='/' replace />;
	}

	return <Outlet />;
};

export default ProtectedRoutes;
