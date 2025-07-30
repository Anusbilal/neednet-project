import { createBrowserRouter, Navigate } from "react-router";
import { FormLayout } from "~/components";
import {
	ChangePassword,
	LandingPage,
	Login,
	RegisterRestaurant,
	RegisterRider,
	ResetPassword,
	RestaurantAccountDetails,
	RestaurantCustomer,
	RestaurantHome,
	RiderAccountDetails,
	SetPassword,
	RestaurantTask,
	RestaurantHistory,
	RiderHome,
	RiderMyTask,
	RiderTaskDetails,
} from "~/views";
import ProtectedRoutes from "./ProtectedRoutes";
import PublicRoutes from "./PublicRoutes";

export const router = createBrowserRouter([
	{
		path: "/restaurant",
		children: [
			{
				element: <PublicRoutes />,
				children: [
					{
						element: <FormLayout />,
						children: [
							{
								path: "register",
								element: <RegisterRestaurant />,
							},
						],
					},
				],
			},

			{
				element: <ProtectedRoutes role='restaurant' />,
				children: [
					{
						index: true,
						element: <Navigate to='/restaurant/home' replace />,
					},
					{
						path: "home",
						element: <RestaurantHome />,
					},
					{
						path: "customer",
						element: <RestaurantCustomer />,
					},
					{
						path: "history",
						element: <RestaurantHistory />,
					},
					{
						element: <FormLayout />,
						children: [
							{
								path: "account-details",
								element: <RestaurantAccountDetails />,
							},
							{
								path: "change-password",
								element: <ChangePassword />,
							},
							{
								path: "create-task",
								element: <RestaurantTask />,
							},
							{
								path: "update-task",
								element: <RestaurantTask />,
							},
						],
					},
				],
			},
		],
	},
	{
		path: "/rider",
		children: [
			{
				element: <PublicRoutes />,
				children: [
					{
						element: <FormLayout />,
						children: [
							{
								path: "register",
								element: <RegisterRider />,
							},
						],
					},
				],
			},

			{
				element: <ProtectedRoutes role='rider' />,
				children: [
					{
						index: true,
						element: <Navigate to='/rider/home' replace />,
					},
					{
						path: "home",
						element: <RiderHome />,
					},
					{
						path: "my-tasks",
						element: <RiderMyTask />,
					},
					{
						element: <FormLayout />,
						children: [
							{
								path: "task-details",
								element: <RiderTaskDetails />,
							},

							{
								path: "account-details",
								element: <RiderAccountDetails />,
							},
							{
								path: "change-password",
								element: <ChangePassword />,
							},
						],
					},
				],
			},
		],
	},

	{
		element: <PublicRoutes />,
		children: [
			{
				element: <FormLayout />,
				children: [
					{
						index: true,
						path: "/login",
						element: <Login />,
					},
					{
						path: "/set-password",
						element: <SetPassword />,
					},
					{
						path: "/reset-password",
						element: <ResetPassword />,
					},
				],
			},

			{
				path: "/",
				element: <LandingPage />,
			},

			{
				path: "*",
				element: <Navigate to='/' replace />,
			},
		],
	},
]);
