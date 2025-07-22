import { Navigate, Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ProtectedRoutes = () => {
	const token = localStorage.getItem("token");

	type JwtPayload = { exp: number };
	let isAuthenticated = false;
	if (token) {
		try {
			const decoded = jwtDecode<JwtPayload>(token);
			if (decoded && decoded.exp && decoded.exp * 1000 > Date.now()) {
				isAuthenticated = true;
			}
		} catch {
			isAuthenticated = false;
		}
	}

	return isAuthenticated ? <Outlet /> : <Navigate to='/login' replace /> ;
};

export default ProtectedRoutes;
