import { useQueryClient } from "@tanstack/react-query";
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "~/hooks/useAuth";

const PublicRoutes = () => {
	const queryClient = useQueryClient();
	const { isAuthChecked } = useAuth();
	const userData = queryClient.getQueryData<{ role: string; uid: string }>([
		"user",
	]);

	const isAuthenticated = !!userData?.uid;

	if (!isAuthChecked) return null;

	if (isAuthenticated) {
		if (userData.role === "restaurant")
			return <Navigate to='/restaurant/home' replace />;
		if (userData.role === "rider") return <Navigate to='/rider/home' replace />;
	}

	return <Outlet />;
};

export default PublicRoutes;
