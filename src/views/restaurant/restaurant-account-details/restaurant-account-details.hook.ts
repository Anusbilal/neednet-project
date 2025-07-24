import { useState } from "react";
import { useNavigate } from "react-router";
import type { TRestaurant } from "~/types/restaurant.types";

const useRestaurantAccountDetails = () => {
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
			navigate("/restaurant/account-details");
		}, 4000);

		console.log({ restaurantData });
	};

	return {
		handleSubmit,
		handleChange,
		restaurantData,
		setRestaurantData,
		loading,
		navigate,
	};
};
export default useRestaurantAccountDetails;
