import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import type { TSelectPlace } from "~/components/inputs/CustomPlacesAutocomplete";
import { auth } from "~/firebase";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import {
	getRestaurantByID,
	updateRestaurant,
} from "~/services/restaurant.service";
import type { TRestaurant } from "~/types/restaurant.types";
import { updateRestaurantSchema } from "~/validation/restaurant.schema";

const useRestaurantAccountDetails = () => {
	const [restaurantData, setRestaurantData] = useState<Partial<TRestaurant>>(
		{},
	);
	const navigate = useNavigate();
	const { startLoading, stopLoading, startPageLoading, stopPageLoading } =
		useLoading();

	const [fieldErrors, setFieldErrors] = useState<Partial<TRestaurant> | null>(
		{},
	);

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

	const { data, refetch, isLoading } = useQuery({
		queryKey: ["restaurant/account-details", auth.currentUser?.uid],
		queryFn: () => getRestaurantByID(auth.currentUser?.uid ?? ""),
		enabled: !!auth.currentUser?.uid,
	});

	useEffect(() => {
		if (data) {
			setRestaurantData(data);
		}
	}, [data]);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			setFieldErrors(null);

			validateWithZod(updateRestaurantSchema, restaurantData);

			UpdateAccountMutation.mutate(restaurantData);
		} catch (validationErrors) {
			setFieldErrors(validationErrors as TRestaurant);
		}
	};

	const UpdateAccountMutation = useMutation({
		mutationFn: updateRestaurant,
		onMutate: startLoading,
		onSuccess: () => {
			setRestaurantData({});
			toast.success("Account updated successfully.");
			refetch();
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

	if (isLoading) {
		startPageLoading();
	} else {
		stopPageLoading();
	}

	const isButtonDisabled =
		JSON.stringify(data) === JSON.stringify(restaurantData);

	return {
		handleSubmit,
		handleChange,
		restaurantData,
		handleSelectPlace,
		fieldErrors,
		navigate,
		isButtonDisabled,
	};
};
export default useRestaurantAccountDetails;
