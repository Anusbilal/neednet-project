import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import type { TSelectPlace } from "~/components/inputs/CustomPlacesAutocomplete";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { addRestaurant } from "~/services/restaurant.service";
import type { TRestaurant } from "~/types/restaurant.types";
import { createRestaurantSchema } from "~/validation/restaurant.schema";

const useRestaurantRegistration = () => {
	const [showPassword, setShowPassword] = useState({
		password: false,
		confirmPassword: false,
	});
	const [restaurantData, setRestaurantData] = useState<Partial<TRestaurant>>(
		{},
	);
	const { startLoading, stopLoading } = useLoading();
	const [fieldErrors, setFieldErrors] = useState<Partial<TRestaurant> | null>(
		{},
	);

	const navigate = useNavigate();

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setRestaurantData((prev) => ({
			...prev,
			[event.target.name]: event.target.value,
		}));

		setFieldErrors((prevErrors) => {
			if (!prevErrors) return null;
			return {
				...prevErrors,
				[event.target.name]: undefined,
			};
		});
	};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			setFieldErrors(null);

			validateWithZod(createRestaurantSchema, restaurantData);

			createRestaurantMutation.mutate(restaurantData);
		} catch (validationErrors) {
			setFieldErrors(validationErrors as TRestaurant);
		}
	};

	const createRestaurantMutation = useMutation({
		mutationFn: addRestaurant,
		onMutate: startLoading,
		onSuccess: (data) => {
			if (data) {
				navigate("/login");
				setRestaurantData({});
				toast.success("Restaurant created successfully");
			}
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	const handleSelectPlace = (data: TSelectPlace) => {
		setRestaurantData((prev) => ({
			...prev,
			location: {
				lat: data.lat,
				lng: data.lng,
				place_id: data.place_id,
			},
			address: data.address,
		}));
	};

	return {
		setShowPassword,
		showPassword,
		handleSubmit,
		handleChange,
		restaurantData,
		navigate,
		fieldErrors,
		handleSelectPlace,
	};
};
export default useRestaurantRegistration;
