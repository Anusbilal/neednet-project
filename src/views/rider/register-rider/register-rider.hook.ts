import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import type { TSelectPlace } from "~/components/inputs/CustomPlacesAutocomplete";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { addRider } from "~/services/rider.service";
import type { TRider } from "~/types/rider.types";
import { createRiderSchema } from "~/validation/rider.schema";

const useRiderRegistration = () => {
	const [showPassword, setShowPassword] = useState({
		password: false,
		confirmPassword: false,
	});
	const [riderData, setRiderData] = useState<Partial<TRider>>({});
	const { startLoading, stopLoading } = useLoading();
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

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			setFieldErrors(null);

			validateWithZod(createRiderSchema, riderData);

			createRiderMutation.mutate(riderData);
		} catch (validationErrors) {
			setFieldErrors(validationErrors as TRider);
		}
	};

	const createRiderMutation = useMutation({
		mutationFn: addRider,
		onMutate: startLoading,
		onSuccess: (data) => {
			if (data) {
				navigate("/login");
				setRiderData({});
				toast.success("Rider created successfully");
			}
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

	return {
		setShowPassword,
		showPassword,
		handleSubmit,
		handleChange,
		fieldErrors,
		handleSelectPlace,
		navigate,
		riderData,
	};
};
export default useRiderRegistration;
