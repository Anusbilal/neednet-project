import { useState } from "react";
import { useNavigate } from "react-router";
import type { TRestaurant } from "~/types/restaurant.types";

const useRestaurantRegistration = () => {
	const [showPassword, setShowPassword] = useState({
		password: false,
		confirmPassword: false,
	});
	const [restaurantData, setRestaurantData] = useState<Partial<TRestaurant>>(
		{},
	);
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);

	const handleChange =
		(setter: React.Dispatch<React.SetStateAction<Partial<TRestaurant>>>) =>
		(event: React.ChangeEvent<HTMLInputElement>) => {
			setter((prev) => ({
				...prev,
				[event.target.name]: event.target.value,
			}));
		};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			setRestaurantData({});
			navigate("/login");
		}, 4000);

		console.log({ restaurantData });
	};

	return {
		setShowPassword,
		showPassword,
		handleSubmit,
		handleChange,
		restaurantData,
		setRestaurantData,
		loading,
		navigate,
	};
};
export default useRestaurantRegistration;
