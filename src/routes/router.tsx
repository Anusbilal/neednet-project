import { createBrowserRouter, Navigate } from "react-router";
import { LandingPage, Login, RegisterRestaurant, RegisterRider } from "~/views";

export const router = createBrowserRouter([
	{
		path: "/landing-page",
		element: <LandingPage />,
	},
	{
		path: "/login",
		element: <Login />,
	},
	{
		path: "/register-restaurant",
		element: <RegisterRestaurant />,
	},
	{
		path: "/register-rider",
		element: <RegisterRider />,
	},
	{
		path: "*",
		element: <Navigate to='/landing-page' replace />,
	},
]);
