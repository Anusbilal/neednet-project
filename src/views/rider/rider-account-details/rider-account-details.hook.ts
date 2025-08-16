import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import type { TSelectPlace } from "~/components/inputs/CustomPlacesAutocomplete";
import { auth } from "~/firebase";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { getRiderByID, updateRider } from "~/services/rider.service";
import type { TRider } from "~/types/rider.types";
import { updateRiderSchema } from "~/validation/rider.schema";

const useRiderAccountDetails = () => {
	const [riderData, setRiderData] = useState<Partial<TRider>>({});
	const { startLoading, stopLoading, startPageLoading, stopPageLoading } =
		useLoading();
	const [fieldErrors, setFieldErrors] = useState<Partial<TRider> | null>({});

	const navigate = useNavigate();

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setRiderData((prev) => ({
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
		queryKey: ["rider/account-details", auth.currentUser?.uid],
		queryFn: () => getRiderByID(auth.currentUser!.uid),
		enabled: !!auth.currentUser?.uid,
	});

	useEffect(() => {
		if (data) {
			setRiderData(data);
		}
	}, [data]);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			setFieldErrors(null);

			validateWithZod(updateRiderSchema, riderData);

			updateRiderMutation.mutate(riderData);
		} catch (validationErrors) {
			setFieldErrors(validationErrors as TRider);
		}
	};

	const updateRiderMutation = useMutation({
		mutationFn: updateRider,
		onMutate: startLoading,
		onSuccess: () => {
			setRiderData({});
			toast.success("Account updated successfully.");
			refetch();
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	const handleSelectPlace = (data: TSelectPlace) => {
		setRiderData((prev) => ({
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

	const isButtonDisabled = JSON.stringify(data) === JSON.stringify(riderData);

	return {
		handleSubmit,
		handleChange,
		riderData,
		fieldErrors,
		handleSelectPlace,
		navigate,
		isButtonDisabled,
	};
};
export default useRiderAccountDetails;
